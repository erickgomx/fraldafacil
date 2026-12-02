import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import { buildHomeGraphJsonLd, safeJsonLdStringify } from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: 'Chá de Fraldas Online e Revelação com Pix | Fralda Online',
  },
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const jsonLd = buildHomeGraphJsonLd(landingDict.pt.faq.items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
