/**
 * ============================================================================
 * GALERIA PRÉ-DEFINIDA DE IMAGENS PARA PRESENTES
 * ============================================================================
 * Conjunto fixo de 10 imagens autorais curadas para diferentes ocasiões de
 * presentes (fraldas RN/P/M/G, lenços, pele, banho, saúde, café aos pais e
 * vale-babá).
 *
 * Mantém o banco de dados leve (apenas caminhos estáticos locais permitidos),
 * respeita `img-src 'self'` no CSP e mapeia automaticamente URLs legadas do
 * Unsplash de eventos já existentes para os novos ativos locais.
 */

import type { Locale } from './i18n/types';

export interface GiftGalleryOption {
  id: string;
  label: string;
  occasion: string;
  category: 'fraldas' | 'higiene' | 'brincadeiras';
  imageUrl: string;
}

const GIFT_GALLERY_PT: GiftGalleryOption[] = [
  {
    id: 'fraldas-rn',
    label: 'Fraldas RN',
    occasion: 'Primeiros dias e pacote recém-nascido',
    category: 'fraldas',
    imageUrl: '/images/gifts/fralda-rn.webp',
  },
  {
    id: 'fraldas-p',
    label: 'Fraldas P',
    occasion: 'Primeiros meses e crescimento rápido',
    category: 'fraldas',
    imageUrl: '/images/gifts/fralda-p.webp',
  },
  {
    id: 'fraldas-m',
    label: 'Fraldas M',
    occasion: 'Cestinha de fraldas para o dia a dia',
    category: 'fraldas',
    imageUrl: '/images/gifts/fralda-m.webp',
  },
  {
    id: 'fraldas-g',
    label: 'Fraldas G',
    occasion: 'Fase de rolar, engatinhar e explorar',
    category: 'fraldas',
    imageUrl: '/images/gifts/fralda-g.webp',
  },
  {
    id: 'lencos-umedecidos',
    label: 'Lenços Umedecidos',
    occasion: 'Estoque de lenços suaves e trocas práticas',
    category: 'higiene',
    imageUrl: '/images/gifts/lencos-umedecidos.webp',
  },
  {
    id: 'pomadas-pele',
    label: 'Pele & Pomadas',
    occasion: 'Pomadas, loções, óleo vegetal e algodão',
    category: 'higiene',
    imageUrl: '/images/gifts/pomadas-pele.webp',
  },
  {
    id: 'hora-do-banho',
    label: 'Hora do Banho',
    occasion: 'Banho relaxante, toalha com capuz e patinho',
    category: 'higiene',
    imageUrl: '/images/gifts/hora-do-banho.webp',
  },
  {
    id: 'termometro-higiene',
    label: 'Saúde & Higiene',
    occasion: 'Termômetro digital, escovinha e farmacinha',
    category: 'higiene',
    imageUrl: '/images/gifts/termometro-higiene.webp',
  },
  {
    id: 'cafe-infinito',
    label: 'Café aos Pais',
    occasion: 'Café infinito e descanso nas madrugadas',
    category: 'brincadeiras',
    imageUrl: '/images/gifts/cafe-infinito.webp',
  },
  {
    id: 'vale-baba',
    label: 'Vale Babá',
    occasion: 'Vale-babá, brincadeiras e fôlego aos pais',
    category: 'brincadeiras',
    imageUrl: '/images/gifts/vale-baba.webp',
  },
];

const GIFT_GALLERY_EN: GiftGalleryOption[] = [
  {
    id: 'fraldas-rn',
    label: 'Newborn Diapers',
    occasion: 'First days and newborn diaper pack',
    category: 'fraldas',
    imageUrl: GIFT_GALLERY_PT[0].imageUrl,
  },
  {
    id: 'fraldas-p',
    label: 'Size 1 Diapers',
    occasion: 'First months and fast growth',
    category: 'fraldas',
    imageUrl: GIFT_GALLERY_PT[1].imageUrl,
  },
  {
    id: 'fraldas-m',
    label: 'Size 2 Diapers',
    occasion: 'Everyday nursery diaper basket',
    category: 'fraldas',
    imageUrl: GIFT_GALLERY_PT[2].imageUrl,
  },
  {
    id: 'fraldas-g',
    label: 'Size 3 Diapers',
    occasion: 'Rolling, crawling, and exploring stage',
    category: 'fraldas',
    imageUrl: GIFT_GALLERY_PT[3].imageUrl,
  },
  {
    id: 'lencos-umedecidos',
    label: 'Baby Wipes',
    occasion: 'Gentle wipes stock for easy changes',
    category: 'higiene',
    imageUrl: GIFT_GALLERY_PT[4].imageUrl,
  },
  {
    id: 'pomadas-pele',
    label: 'Skin & Cream',
    occasion: 'Diaper cream, lotions, baby oil, and cotton',
    category: 'higiene',
    imageUrl: GIFT_GALLERY_PT[5].imageUrl,
  },
  {
    id: 'hora-do-banho',
    label: 'Bath Time',
    occasion: 'Relaxing bath, hooded towel, and rubber duck',
    category: 'higiene',
    imageUrl: GIFT_GALLERY_PT[6].imageUrl,
  },
  {
    id: 'termometro-higiene',
    label: 'Health & Care',
    occasion: 'Digital thermometer, brush, and baby care',
    category: 'higiene',
    imageUrl: GIFT_GALLERY_PT[7].imageUrl,
  },
  {
    id: 'cafe-infinito',
    label: "Parents' Coffee",
    occasion: 'Endless coffee and rest for midnight feedings',
    category: 'brincadeiras',
    imageUrl: GIFT_GALLERY_PT[8].imageUrl,
  },
  {
    id: 'vale-baba',
    label: 'Babysitting',
    occasion: 'Babysitting voucher, playtime, and parents’ break',
    category: 'brincadeiras',
    imageUrl: GIFT_GALLERY_PT[9].imageUrl,
  },
];

const GIFT_GALLERY_ES: GiftGalleryOption[] = [
  {
    id: 'fraldas-rn',
    label: 'Pañales RN',
    occasion: 'Primeros días y paquete de recién nacido',
    category: 'fraldas',
    imageUrl: GIFT_GALLERY_PT[0].imageUrl,
  },
  {
    id: 'fraldas-p',
    label: 'Pañales P',
    occasion: 'Primeros meses y crecimiento rápido',
    category: 'fraldas',
    imageUrl: GIFT_GALLERY_PT[1].imageUrl,
  },
  {
    id: 'fraldas-m',
    label: 'Pañales M',
    occasion: 'Canasta de pañales para el día a día',
    category: 'fraldas',
    imageUrl: GIFT_GALLERY_PT[2].imageUrl,
  },
  {
    id: 'fraldas-g',
    label: 'Pañales G',
    occasion: 'Etapa de girar, gatear y explorar',
    category: 'fraldas',
    imageUrl: GIFT_GALLERY_PT[3].imageUrl,
  },
  {
    id: 'lencos-umedecidos',
    label: 'Toallitas Húmedas',
    occasion: 'Reserva de toallitas suaves y prácticas',
    category: 'higiene',
    imageUrl: GIFT_GALLERY_PT[4].imageUrl,
  },
  {
    id: 'pomadas-pele',
    label: 'Piel y Cremas',
    occasion: 'Cremas protectoras, lociones y aceite natural',
    category: 'higiene',
    imageUrl: GIFT_GALLERY_PT[5].imageUrl,
  },
  {
    id: 'hora-do-banho',
    label: 'Hora del Baño',
    occasion: 'Baño relajante, toalla con capucha y patito',
    category: 'higiene',
    imageUrl: GIFT_GALLERY_PT[6].imageUrl,
  },
  {
    id: 'termometro-higiene',
    label: 'Salud e Higiene',
    occasion: 'Termómetro digital, cepillo y botiquín',
    category: 'higiene',
    imageUrl: GIFT_GALLERY_PT[7].imageUrl,
  },
  {
    id: 'cafe-infinito',
    label: 'Café para Padres',
    occasion: 'Café infinito y descanso en las madrugadas',
    category: 'brincadeiras',
    imageUrl: GIFT_GALLERY_PT[8].imageUrl,
  },
  {
    id: 'vale-baba',
    label: 'Vale Niñera',
    occasion: 'Vale de niñera, juegos y respiro para los padres',
    category: 'brincadeiras',
    imageUrl: GIFT_GALLERY_PT[9].imageUrl,
  },
];

export const GIFT_GALLERY_OPTIONS: GiftGalleryOption[] = GIFT_GALLERY_PT;

export function getGiftGalleryOptions(locale: Locale = 'pt'): GiftGalleryOption[] {
  if (locale === 'en') return GIFT_GALLERY_EN;
  if (locale === 'es') return GIFT_GALLERY_ES;
  return GIFT_GALLERY_PT;
}

export const DEFAULT_GIFT_IMAGE_URL = GIFT_GALLERY_OPTIONS[0].imageUrl;

export const ALLOWED_GIFT_IMAGE_URLS = new Set(
  GIFT_GALLERY_OPTIONS.map((option) => option.imageUrl)
);

export const LEGACY_GIFT_IMAGE_MAP: Record<string, string> = {
  'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/fralda-rn.webp',
  'https://images.unsplash.com/photo-1544126592-807ade215a0b?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/fralda-p.webp',
  'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/fralda-m.webp',
  'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/fralda-g.webp',
  'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/lencos-umedecidos.webp',
  'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/pomadas-pele.webp',
  'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/hora-do-banho.webp',
  'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/termometro-higiene.webp',
  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/cafe-infinito.webp',
  'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=500&auto=format&fit=crop&q=80':
    '/images/gifts/vale-baba.webp',
};

export function resolveGiftImageUrl(imageUrl?: string | null): string {
  const trimmed = typeof imageUrl === 'string' ? imageUrl.trim() : '';
  if (!trimmed) return DEFAULT_GIFT_IMAGE_URL;
  return LEGACY_GIFT_IMAGE_MAP[trimmed] ?? trimmed;
}
