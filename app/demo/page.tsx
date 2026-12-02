/**
 * ============================================================================
 * PÁGINA DE DEMONSTRAÇÃO PÚBLICA (/demo)
 * ============================================================================
 * Permite que visitantes e futuros pais experimentem todas as funcionalidades
 * interativas da página de evento sem precisar criar conta antes.
 */

import DemoClient from './DemoClient';
import type { Metadata } from 'next';
import { buildBreadcrumbSchema, safeJsonLdStringify } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Demonstração Interativa — Chá de Fraldas e Revelação',
  description:
    'Veja como fica a página do seu Chá de Fralda e Revelação. Teste o bolão Menino ou Menina, o sorteio com Número da Sorte, a vitrine de presentes e o mural de recados.',
  alternates: {
    canonical: '/demo',
  },
};

export default function DemoPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    ...buildBreadcrumbSchema([
      { name: 'Início', path: '/' },
      { name: 'Demonstração Interativa', path: '/demo' },
    ]),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(breadcrumbJsonLd) }}
      />
      <DemoClient />
    </>
  );
}
