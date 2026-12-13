/**
 * ============================================================================
 * MÓDULO DE CRIPTOGRAFIA SIMÉTRICA AUTENTICADA (AES-256-GCM)
 * ============================================================================
 * Este módulo protege dados altamente sensíveis em repouso no banco de dados,
 * especificamente os tokens de acesso e de atualização (access/refresh tokens)
 * obtidos via OAuth do Mercado Pago.
 *
 * Por que AES-256-GCM?
 * - O modo GCM (Galois/Counter Mode) oferece confidencialidade e integridade simultâneas.
 * - Utiliza uma authentication tag (authTag) de 128 bits que garante que o texto cifrado
 *   não foi adulterado ou corrompido no banco.
 * - Cada operação de cifra utiliza um vetor de inicialização (IV) aleatório de 96 bits.
 */

import crypto from 'crypto';

// Placeholders conhecidos que jamais devem ser aceitos em produção
const FORBIDDEN_ENCRYPTION_KEYS = [
  'gere_uma_chave_aes_exclusiva_com_openssl_rand_hex_32',
  'gere_um_segredo_jwt_exclusivo_com_openssl_rand_hex_32',
  'gere_um_segredo_criptografico_forte_com_openssl_rand_hex_32',
  'fralda-facil-fallback-encryption-key-dev-only',
];

/**
 * Obtém ou deriva a chave mestra de criptografia com tamanho exato de 256 bits (32 bytes).
 * Em ambiente de produção, valida o princípio de segregação criptográfica (NIST SP 800-57),
 * garantindo que a chave de dados não seja a mesma do segredo JWT nem um placeholder.
 */
function getEncryptionKey(): Buffer {
  const encKey = process.env.DATA_ENCRYPTION_KEY;
  const jwtSecret = process.env.JWT_SECRET;

  if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') {
    if (
      !encKey ||
      encKey.trim() === '' ||
      encKey.length < 32 ||
      FORBIDDEN_ENCRYPTION_KEYS.includes(encKey)
    ) {
      throw new Error(
        'FATAL SECURITY: A variável DATA_ENCRYPTION_KEY dedicada (mínimo 32 caracteres seguros, sem placeholders) é estritamente obrigatória em produção.'
      );
    }
    if (jwtSecret && encKey === jwtSecret) {
      throw new Error(
        'FATAL SECURITY: DATA_ENCRYPTION_KEY não pode ser idêntica a JWT_SECRET (violação do princípio de isolamento criptográfico NIST SP 800-57).'
      );
    }
  }

  // Fonte da chave com fallback seguro apenas para desenvolvimento local
  const keySource = encKey || jwtSecret || 'fralda-facil-fallback-encryption-key-dev-only';
  // Deriva exatamente 32 bytes para AES-256 usando SHA-256
  return crypto.createHash('sha256').update(keySource).digest();
}

// Tamanho recomendado para o vetor de inicialização (IV) e AuthTag no algoritmo GCM
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;
const HEX_REGEX = /^[0-9a-f]+$/i;

/**
 * Criptografa uma string em texto claro usando AES-256-GCM.
 * Retorna uma string compacta contendo: "ivHex:authTagHex:encryptedHex".
 * Se o valor for vazio ou nulo, retorna null com segurança.
 */
export function encryptSecret(plainText: string | null | undefined): string | null {
  if (!plainText || plainText.trim() === '') return null;

  try {
    const key = getEncryptionKey();
    // Gera 12 bytes aleatórios e imprevisíveis para o IV
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

    let encrypted = cipher.update(plainText, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');

    // Formato de armazenamento seguro: iv:authTag:cipherHex
    return `${iv.toString('hex')}:${authTag}:${encrypted}`;
  } catch (error) {
    console.error('Erro ao criptografar segredo:', error);
    throw new Error('Falha na proteção criptográfica de credenciais.');
  }
}

/**
 * Decifra uma string protegida no formato "ivHex:authTagHex:encryptedHex".
 * Fixa authTagLength=16 e valida tamanhos exatos de IV (12 bytes) e AuthTag (16 bytes).
 * Rejeita strings malformadas contendo ':' sem fallback silencioso para texto claro.
 * Tokens legados estritamente sem ':' ainda são aceitos com aviso operacional para migração.
 */
export function decryptSecret(cipherText: string | null | undefined): string | null {
  if (!cipherText || cipherText.trim() === '') return null;

  const parts = cipherText.split(':');
  if (parts.length !== 3) {
    // Qualquer string contendo ':' fora do formato esperado é considerada cifra corrompida/adulterada
    if (cipherText.includes(':')) {
      console.error('Falha ao decifrar token: formato de cifra inválido.');
      return null;
    }
    // Compatibilidade estrita apenas com tokens legados sem separador ':'
    return cipherText;
  }

  try {
    const [ivHex, authTagHex, encrypted] = parts;
    if (
      !HEX_REGEX.test(ivHex) ||
      !HEX_REGEX.test(authTagHex) ||
      (encrypted.length > 0 && !HEX_REGEX.test(encrypted))
    ) {
      console.error('Falha ao decifrar token: componentes hexadecimais inválidos.');
      return null;
    }

    const key = getEncryptionKey();
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');

    if (iv.length !== IV_LENGTH || authTag.length !== AUTH_TAG_LENGTH) {
      console.error('Falha ao decifrar token: tamanho inválido de IV ou AuthTag GCM.');
      return null;
    }

    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv, {
      authTagLength: AUTH_TAG_LENGTH,
    });
    decipher.setAuthTag(authTag);

    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  } catch (error) {
    // Falha na verificação da tag GCM ou chave incorreta nunca retorna o texto cifrado
    console.error('Falha ao decifrar token:', error);
    return null;
  }
}
