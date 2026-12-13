/**
 * ============================================================================
 * MIDDLEWARE DE BORDA, SEGURANÇA E RATE LIMITING (Edge Runtime)
 * ============================================================================
 * Executado antes que qualquer requisição atinja as páginas ou APIs.
 * Suas principais responsabilidades:
 *
 * 1. Detecção Confiável de IP:
 *    - Lê cabeçalhos oficiais da infraestrutura (Vercel, Cloudflare).
 *    - Se x-forwarded-for existir, avalia o último hop para impedir spoofing do cliente.
 *
 * 2. Rate Limiting Híbrido e Resiliente:
 *    - Suporta Upstash Redis REST (distribuído entre data centers mundiais).
 *    - Fallback imediato para memória local (zero dependência externa se Redis não estiver configurado).
 *
 * 3. Barreiras de Segurança Específicas:
 *    - Anti-Carding em pagamentos com cartão (bloqueia bots testadores de cartões clonados).
 *    - Anti-Brute Force em telas de login e recuperação de senha.
 *    - Anti-Spam em criação de pedidos Pix e votos no bolão.
 *    - Validação de JWT em tempo de borda (Edge-safe Web Crypto API) para área de Administração.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Estrutura de controle para a janela de rate limit em memória
interface RateLimitRecord {
  count: number;
  resetTime: number;
}

// Armazenamento em memória para Rate Limiting na borda (Edge / Node runtime) com teto anti-OOM
const MAX_RATE_LIMIT_ENTRIES = 10_000;
const rateLimits = new Map<string, RateLimitRecord>();

// Segredos/placeholders proibidos em produção no Edge Middleware (fail-closed)
const FORBIDDEN_EDGE_SECRETS = new Set([
  'super-secret-fralda-facil-jwt-token-change-in-production',
  'fralda-facil-secret-key-123456',
  'change-me',
  'secret',
  'fralda-facil-prod-fallback-secret-key-32chars!',
  'fralda-facil-dev-secret-key-must-be-changed-in-prod-32chars!',
  'gere_um_segredo_criptografico_forte_com_openssl_rand_hex_32',
  'gere_um_segredo_jwt_exclusivo_com_openssl_rand_hex_32',
  'gere_uma_chave_setup_exclusiva_com_openssl_rand_hex_32',
  'gere_uma_chave_aes_exclusiva_com_openssl_rand_hex_32',
]);

function getEdgeJwtSecret(): string | null {
  const secret = process.env.JWT_SECRET;
  if (process.env.NODE_ENV === 'production') {
    if (!secret || secret.length < 32 || FORBIDDEN_EDGE_SECRETS.has(secret)) {
      return null;
    }
    return secret;
  }
  return secret || 'fralda-facil-dev-secret-key-must-be-changed-in-prod-32chars!';
}

// Limpeza periódica de entradas antigas a cada 5 minutos para evitar vazamento de memória
setInterval(() => {
  const now = Date.now();
  rateLimits.forEach((record, key) => {
    if (now > record.resetTime) {
      rateLimits.delete(key);
    }
  });
}, 5 * 60 * 1000);

/**
 * Extrai o endereço IP real e autêntico do cliente que originou a requisição.
 * Prioriza req.ip e só confia em headers de borda (x-vercel-ip / cf-connecting-ip)
 * quando executando explicitamente atrás dessa infraestrutura.
 */
function getClientIp(req: NextRequest): string {
  // 1. IP nativo fornecido pelo runtime de borda (compatível com Next.js 14 e 15)
  const nativeIp = (req as NextRequest & { ip?: string }).ip;
  if (nativeIp && nativeIp.trim() !== '') {
    return nativeIp.trim();
  }

  // 2. Header autoritativo da Vercel apenas quando em ambiente Vercel
  if (process.env.VERCEL === '1') {
    const vercelIp = req.headers.get('x-vercel-ip');
    if (vercelIp && vercelIp.trim() !== '') {
      return vercelIp.trim();
    }
  }

  // 3. Header da Cloudflare apenas quando explicitamente habilitado atrás de CF
  if (process.env.TRUST_CLOUDFLARE_PROXY === 'true') {
    const cfIp = req.headers.get('cf-connecting-ip');
    if (cfIp && cfIp.trim() !== '') {
      return cfIp.trim();
    }
  }

  // 4. Header x-real-ip injetado pelo proxy reverso local (ex.: Nginx $remote_addr)
  const realIp = req.headers.get('x-real-ip');
  if (realIp && realIp.trim() !== '') {
    return realIp.trim();
  }

  // 5. x-forwarded-for: seleciona o ÚLTIMO IP da cadeia (anexado pelo proxy mais próximo)
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const hops = forwarded.split(',').map((h) => h.trim()).filter(Boolean);
    if (hops.length > 0) {
      return hops[hops.length - 1];
    }
  }

  return '127.0.0.1';
}

/**
 * Algoritmo clássico de Janela Fixa (Fixed Window) em memória RAM para limitação de taxa,
 * com evicção automática ao atingir MAX_RATE_LIMIT_ENTRIES para prevenir OOM.
 */
function checkInMemoryRateLimit(key: string, limit: number, windowSeconds: number): boolean {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  let record = rateLimits.get(key);

  if (!record) {
    if (rateLimits.size >= MAX_RATE_LIMIT_ENTRIES) {
      // Remove primeiro entradas expiradas
      rateLimits.forEach((entry, entryKey) => {
        if (now > entry.resetTime) {
          rateLimits.delete(entryKey);
        }
      });
      // Se ainda estiver no teto, remove a entrada mais antiga (FIFO)
      if (rateLimits.size >= MAX_RATE_LIMIT_ENTRIES) {
        const oldestKey = rateLimits.keys().next().value;
        if (oldestKey !== undefined) {
          rateLimits.delete(oldestKey);
        }
      }
    }
    record = { count: 0, resetTime: now + windowMs };
  }

  // Se a janela de tempo anterior expirou, reseta o contador
  if (now > record.resetTime) {
    record.count = 0;
    record.resetTime = now + windowMs;
  }

  record.count++;
  rateLimits.set(key, record);

  return record.count <= limit;
}

/**
 * Rate Limiting Híbrido e Resiliente (Distribuído via Upstash Redis REST ou Memória Local).
 * Se as variáveis UPSTASH_REDIS_REST_URL e UPSTASH_REDIS_REST_TOKEN estiverem presentes,
 * realiza controle atômico e sincronizado entre todas as regiões de Edge/Serverless.
 * Caso contrário, executa fallback imediato para memória de borda com zero latência.
 */
async function checkRateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    try {
      const res = await fetch(`${url}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify([
          ['INCR', `rl:${key}`],
          ['EXPIRE', `rl:${key}`, windowSeconds, 'NX'],
        ]),
      });

      if (res.ok) {
        const data = await res.json();
        const currentCount = data?.[0]?.result;
        if (typeof currentCount === 'number') {
          return currentCount <= limit;
        }
      }
    } catch {
      // Falha silenciosa com fallback imediato para in-memory
    }
  }

  return checkInMemoryRateLimit(key, limit, windowSeconds);
}

/**
 * Converte uma string no formato Base64Url para um array binário Uint8Array.
 * Necessário para compatibilidade com a Web Crypto API no Edge Runtime do Next.js.
 */
function base64UrlToUint8Array(str: string): Uint8Array {
  let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  const binary = atob(base64);
  const buffer = new ArrayBuffer(binary.length);
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Validação criptográfica do JWT na borda (Edge-safe via Web Crypto API nativa).
 * Exige assinatura HMAC-SHA256 válida, exp numérico não expirado e purpose === 'session'.
 */
async function verifyEdgeJwt(
  token: string,
  secretStr: string | null
): Promise<{ userId: string; role?: string; purpose?: string } | null> {
  if (!secretStr) return null;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, signatureB64] = parts;

    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secretStr),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const data = enc.encode(`${headerB64}.${payloadB64}`);
    const signature = base64UrlToUint8Array(signatureB64);

    const isValid = await crypto.subtle.verify('HMAC', key, signature as unknown as BufferSource, data);
    if (!isValid) return null;

    const payloadJson = atob(payloadB64.replace(/-/g, '+').replace(/_/g, '/'));
    const payload = JSON.parse(payloadJson);

    // Exige expiração numérica e valida se não expirou
    if (typeof payload.exp !== 'number' || Date.now() >= payload.exp * 1000) {
      return null;
    }

    // Impede confusão de tipo com tokens OAuth ou de reset de senha
    if (payload.purpose !== 'session' || typeof payload.userId !== 'string' || payload.userId.length === 0) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

const MUTATIVE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * Valida proteção CSRF baseada em Same-Origin (Origin / Referer / Sec-Fetch-Site)
 * para requisições mutativas em /api/*.
 */
function isValidCsrfOrigin(req: NextRequest): boolean {
  const path = req.nextUrl.pathname;
  if (!path.startsWith('/api/') || !MUTATIVE_METHODS.has(req.method)) {
    return true;
  }

  // Rotas máquina-a-máquina isentas de validação de origem de navegador
  if (
    path.startsWith('/api/webhooks/') ||
    path.startsWith('/api/cron/') ||
    path === '/api/keep-alive'
  ) {
    return true;
  }

  // Coleta hosts permitidos da própria aplicação
  const allowedHosts = new Set<string>();
  const hostHeader = req.headers.get('host');
  if (hostHeader) allowedHosts.add(hostHeader.trim().toLowerCase());
  const fwdHost = req.headers.get('x-forwarded-host')?.split(',')[0]?.trim();
  if (fwdHost) allowedHosts.add(fwdHost.toLowerCase());
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (appUrl) {
    try {
      allowedHosts.add(new URL(appUrl).host.toLowerCase());
    } catch {
      // ignora NEXT_PUBLIC_APP_URL inválida
    }
  }

  // Bloqueia requisições cross-site ou de subdomínios distintos sinalizadas pelo navegador
  const secFetchSite = req.headers.get('sec-fetch-site');
  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'none') {
    return false;
  }

  const origin = req.headers.get('origin');
  const referer = req.headers.get('referer');

  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      return allowedHosts.has(originHost);
    } catch {
      return false;
    }
  }

  if (referer) {
    try {
      const refererHost = new URL(referer).host.toLowerCase();
      return allowedHosts.has(refererHost);
    } catch {
      return false;
    }
  }

  // Se houver cookie de sessão autenticado em requisição mutativa sem Origin nem Referer, bloqueia
  const hasSessionCookie = Boolean(req.cookies.get('auth_token')?.value);
  if (hasSessionCookie && secFetchSite !== 'same-origin') {
    return false;
  }

  // Rotas públicas sem sessão (ex.: chamadas server-to-server ou clientes sem Origin) permitidas
  return true;
}

/**
 * Função interceptadora principal do Middleware do Next.js.
 */
export async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const ip = getClientIp(req);
  const jwtSecret = getEdgeJwtSecret();

  // 0. Proteção CSRF (Origin/Referer/Sec-Fetch-Site) em endpoints mutativos /api/*
  if (!isValidCsrfOrigin(req)) {
    return new NextResponse(
      JSON.stringify({ error: 'Origem da requisição não autorizada.' }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // 1. Anti-Carding: Limita tentativas no endpoint de cartão de crédito (máximo 5 por minuto por IP)
  if (path === '/api/orders/card' && req.method === 'POST') {
    const allowed = await checkRateLimit(`card_${ip}`, 5, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitas tentativas de pagamento em sequência. Por favor, aguarde um minuto antes de tentar novamente.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '60',
          },
        }
      );
    }
  }

  // 2. Proteção contra força bruta em Login (máximo 10 tentativas por minuto por IP)
  if (path === '/api/auth/login' && req.method === 'POST') {
    const allowed = await checkRateLimit(`login_${ip}`, 10, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitas tentativas de login com erro. Aguarde 60 segundos antes de tentar novamente.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '60',
          },
        }
      );
    }
  }

  // 3. Proteção contra criação massiva de contas (máximo 10 a cada 2 minutos por IP)
  if (path === '/api/auth/register' && req.method === 'POST') {
    const allowed = await checkRateLimit(`reg_${ip}`, 10, 120);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitos cadastros recentes originados deste IP. Por favor, aguarde dois minutos.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '120',
          },
        }
      );
    }
  }

  // 4. Proteção contra spam de e-mails em Recuperação de Senha (máximo 5 a cada 3 minutos por IP)
  if (path === '/api/auth/forgot-password' && req.method === 'POST') {
    const allowed = await checkRateLimit(`forgot_${ip}`, 5, 180);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitas solicitações de recuperação de senha recentes. Aguarde 3 minutos antes de tentar novamente.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '180',
          },
        }
      );
    }
  }

  // 5. Proteção contra spam de pedidos Pix (máximo 15 por minuto por IP)
  if (path === '/api/orders' && req.method === 'POST') {
    const allowed = await checkRateLimit(`orders_${ip}`, 15, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Limite de geração de pedidos atingido. Aguarde alguns instantes.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '60',
          },
        }
      );
    }
  }

  // 6. Proteção contra polling excessivo de status de pedidos (máximo 30 por minuto por IP)
  // Evita estresse e esgotamento da cota da API de consulta do Mercado Pago
  if (path.startsWith('/api/orders/') && req.method === 'GET') {
    const allowed = await checkRateLimit(`order_status_${ip}`, 30, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitas consultas de status em sequência. Aguarde alguns instantes.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '60',
          },
        }
      );
    }
  }

  // 7. Proteção contra força bruta em Redefinição de Senha (máximo 5 por minuto por IP)
  if (path === '/api/auth/reset-password' && req.method === 'POST') {
    const allowed = await checkRateLimit(`reset_pwd_${ip}`, 5, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitas tentativas de redefinição de senha. Aguarde 60 segundos.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '60',
          },
        }
      );
    }
  }

  // 7b. Proteção contra abuso em verificação e reenvio de confirmação de e-mail
  if (path === '/api/auth/verify-email' && req.method === 'POST') {
    const allowed = await checkRateLimit(`verify_email_${ip}`, 10, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitas tentativas de verificação de e-mail. Aguarde 60 segundos.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '60',
          },
        }
      );
    }
  }

  if (path === '/api/auth/resend-verification' && req.method === 'POST') {
    const allowed = await checkRateLimit(`resend_verify_${ip}`, 3, 180);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Muitos reenvios recentes. Aguarde 3 minutos antes de solicitar outro link.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '180',
          },
        }
      );
    }
  }

  // 8. Proteção contra injeção massiva de votos no bolão (máximo 10 por minuto por IP)
  if (path === '/api/poll' && req.method === 'POST') {
    const allowed = await checkRateLimit(`poll_${ip}`, 10, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          error: 'Você já enviou vários palpites recentemente. Aguarde um minuto.',
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '60',
          },
        }
      );
    }
  }

  // 8b. Proteção contra scraping excessivo no placar do bolão (máximo 60 GET/min por IP)
  if (path === '/api/poll' && req.method === 'GET') {
    const allowed = await checkRateLimit(`poll_get_${ip}`, 60, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({ error: 'Muitas consultas ao bolão. Aguarde um instante.' }),
        {
          status: 429,
          headers: { 'Content-Type': 'application/json', 'Retry-After': '60' },
        }
      );
    }
  }

  // 8c. Proteção contra força bruta de senha na exclusão de conta (máximo 5 por minuto por IP)
  if (path === '/api/auth/account' && req.method === 'DELETE') {
    const allowed = await checkRateLimit(`account_del_${ip}`, 5, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({ error: 'Muitas tentativas. Aguarde 60 segundos antes de tentar novamente.' }),
        {
          status: 429,
          headers: { 'Content-Type': 'application/json', 'Retry-After': '60' },
        }
      );
    }
  }

  // 8d. Rate limit de proteção contra flood em Webhooks do Mercado Pago (máximo 120 por minuto por IP)
  if (path === '/api/webhooks/mercadopago' && req.method === 'POST') {
    const allowed = await checkRateLimit(`webhook_mp_${ip}`, 120, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({ error: 'Rate limit de webhook excedido.' }),
        {
          status: 429,
          headers: { 'Content-Type': 'application/json', 'Retry-After': '60' },
        }
      );
    }
  }

  // 8e. Proteção contra abuso de upload/remoção de capa (máximo 10 por minuto por IP)
  if (path === '/api/events/cover' && (req.method === 'POST' || req.method === 'DELETE')) {
    const allowed = await checkRateLimit(`events_cover_${ip}`, 10, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({ error: 'Muitas operações de capa em sequência. Aguarde um minuto.' }),
        {
          status: 429,
          headers: { 'Content-Type': 'application/json', 'Retry-After': '60' },
        }
      );
    }
  }

  // 8f. Rate limit geral nas APIs de gestão de eventos (máximo 60 por minuto por IP)
  if ((path === '/api/events' || path.startsWith('/api/events/')) && path !== '/api/events/cover') {
    const allowed = await checkRateLimit(`events_api_${ip}`, 60, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({ error: 'Muitas requisições de evento. Aguarde um instante.' }),
        {
          status: 429,
          headers: { 'Content-Type': 'application/json', 'Retry-After': '60' },
        }
      );
    }
  }

  // 9. Proteção Criptográfica de Rota Administrativa (Borda / Edge Level)
  if (path.startsWith('/admin')) {
    const token = req.cookies.get('auth_token')?.value;
    const payload = token ? await verifyEdgeJwt(token, jwtSecret) : null;

    if (!payload) {
      return NextResponse.redirect(new URL('/login', req.url));
    }

    if (payload.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/painel', req.url));
    }

    // Rate limiting para evitar ataques na área administrativa (60 requisições/min)
    const allowed = await checkRateLimit(`admin_${ip}`, 60, 60);
    if (!allowed) {
      return new NextResponse('Muitas requisições na área administrativa. Aguarde um momento.', {
        status: 429,
      });
    }
  }

  // 10. Proteção Criptográfica de Endpoints de API Administrativos
  if (path.startsWith('/api/admin')) {
    // O endpoint de setup é protegido por chave secreta dedicada (ADMIN_SETUP_SECRET) e rate limiting rigoroso
    if (path === '/api/admin/setup') {
      const allowed = await checkRateLimit(`api_setup_${ip}`, 5, 60);
      if (!allowed) {
        return new NextResponse(
          JSON.stringify({ error: 'Muitas tentativas de configuração. Aguarde 60 segundos.' }),
          { status: 429, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return NextResponse.next();
    }

    const token = req.cookies.get('auth_token')?.value;
    const payload = token ? await verifyEdgeJwt(token, jwtSecret) : null;

    if (!payload || payload.role !== 'ADMIN') {
      return new NextResponse(
        JSON.stringify({ error: 'Acesso não autorizado.' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const allowed = await checkRateLimit(`api_admin_${ip}`, 60, 60);
    if (!allowed) {
      return new NextResponse(
        JSON.stringify({ error: 'Limite de requisições excedido.' }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      );
    }
  }

  return NextResponse.next();
}

// Configuração das rotas que o Middleware deve interceptar
export const config = {
  matcher: [
    '/api/:path*',
    '/admin/:path*',
  ],
};
