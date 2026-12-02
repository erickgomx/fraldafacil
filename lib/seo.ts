export const DEFAULT_CANONICAL_SITE_URL = 'https://www.fralda.online';

export interface FaqSchemaItem {
  q: string;
  a: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface WebApplicationSchemaOverrides {
  path?: string;
  name?: string;
  description?: string;
  featureList?: readonly string[];
}

export function getCanonicalSiteUrl(): string {
  const rawAppUrl = (process.env.NEXT_PUBLIC_APP_URL || '').trim().replace(/\/$/, '');
  if (
    rawAppUrl &&
    !rawAppUrl.includes('localhost') &&
    !rawAppUrl.includes('vercel.app') &&
    rawAppUrl !== 'https://fralda.online'
  ) {
    return rawAppUrl;
  }
  return DEFAULT_CANONICAL_SITE_URL;
}

export function toAbsoluteUrl(path: string): string {
  const base = getCanonicalSiteUrl();
  if (!path || path === '/') {
    return `${base}/`;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function getConfiguredSocialUrls(): string[] {
  const raw = (process.env.NEXT_PUBLIC_SOCIAL_URLS || '').trim();
  if (!raw) return [];
  return raw
    .split(',')
    .map((entry) => entry.trim())
    .filter((entry) => /^https?:\/\//i.test(entry));
}

export function buildOrganizationSchema() {
  const base = getCanonicalSiteUrl();
  const sameAs = getConfiguredSocialUrls();

  return {
    '@type': 'Organization',
    '@id': `${base}/#organization`,
    name: 'Fralda Online',
    url: base,
    logo: {
      '@type': 'ImageObject',
      url: `${base}/logo-horizontal.png`,
    },
    email: 'suporte@fralda.online',
    areaServed: 'BR',
    description:
      'Plataforma brasileira para criar páginas personalizadas de chá de fraldas, chá revelação e chá rifa online com recebimento em dinheiro via Pix pelo Mercado Pago.',
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  const base = getCanonicalSiteUrl();

  return {
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    url: base,
    name: 'Fralda Online',
    inLanguage: 'pt-BR',
    publisher: {
      '@id': `${base}/#organization`,
    },
  };
}

const DEFAULT_FEATURE_LIST = [
  'Lista de chá de fraldas virtual convertida em dinheiro via Pix',
  'Bolão interativo Menino ou Menina para chá revelação',
  'Sorteio automático com Número da Sorte para chá rifa',
  'Mural de recados da família com exportação em PDF',
  'Calculadora de fraldas por tamanho e meses',
] as const;

export function buildWebApplicationSchema(overrides: WebApplicationSchemaOverrides = {}) {
  const base = getCanonicalSiteUrl();
  const targetUrl = toAbsoluteUrl(overrides.path ?? '/');

  return {
    '@type': 'WebApplication',
    '@id': `${targetUrl}#software`,
    name: overrides.name ?? 'Fralda Online',
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web, Android, iOS',
    browserRequirements: 'Requires JavaScript. Compatible with mobile browsers.',
    inLanguage: 'pt-BR',
    url: targetUrl,
    publisher: {
      '@id': `${base}/#organization`,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'BRL',
      description:
        'Grátis para criar e publicar sua página de chá de fraldas, chá revelação ou chá rifa. Tarifa aplicada apenas sobre presentes confirmados.',
    },
    featureList: [...(overrides.featureList ?? DEFAULT_FEATURE_LIST)],
    ...(overrides.description ? { description: overrides.description } : {}),
  };
}

export function buildFaqSchema(items: readonly FaqSchemaItem[], pagePath = '/') {
  const pageUrl = toAbsoluteUrl(pagePath);

  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: readonly BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      item: toAbsoluteUrl(entry.path),
    })),
  };
}

export function buildHomeGraphJsonLd(faqItems: readonly FaqSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationSchema(),
      buildWebSiteSchema(),
      buildWebApplicationSchema(),
      buildFaqSchema(faqItems, '/'),
    ],
  };
}
