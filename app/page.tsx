import type { Metadata } from 'next';
import { buildHomeGraphJsonLd, safeJsonLdStringify } from '@/lib/seo';
import PanelPreviewShowcase from '@/components/PanelPreviewShowcase';
import DiaperCalculator from '@/components/DiaperCalculator';
import { Navbar } from '@/components/landing/Navbar';
import { LandingIntroSplash } from '@/components/landing/LandingIntroSplash';
import { HeroSection } from '@/components/landing/HeroSection';
import { BenefitsSection } from '@/components/landing/BenefitsSection';
import { ComparisonSection } from '@/components/landing/ComparisonSection';
import { HowItWorksSection } from '@/components/landing/HowItWorksSection';
import { CalculatorGuideLink } from '@/components/landing/CalculatorGuideLink';
import { TrustAndFeesSection } from '@/components/landing/TrustAndFeesSection';
import { FaqSection } from '@/components/landing/FaqSection';
import { LANDING_FAQ_ITEMS } from '@/components/landing/faqItems';
import { FinalCtaSection } from '@/components/landing/FinalCtaSection';
import { Footer } from '@/components/landing/Footer';

const HOME_TITLE = 'Chá de Fraldas Online e Revelação com Pix | Fralda Online';
const HOME_DESCRIPTION =
  'Crie grátis seu chá de fraldas digital, chá revelação ou chá rifa em 2 minutos. Compartilhe no WhatsApp e receba os presentes em dinheiro direto no Pix via Mercado Pago.';

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: '/',
    siteName: 'Fralda Online',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLdStringify(buildHomeGraphJsonLd(LANDING_FAQ_ITEMS)),
        }}
      />
      <div className="min-h-screen bg-cream-50 text-charcoal-900 overflow-x-hidden">
        <LandingIntroSplash />
        <Navbar />
        <main>
          <HeroSection />
          <BenefitsSection />
          <ComparisonSection />
          <HowItWorksSection />
          <PanelPreviewShowcase />
          <section
            id="planejador"
            className="py-12 sm:py-24 px-4 sm:px-6 bg-cream-100 border-b border-warm-border/70 scroll-mt-20"
          >
            <DiaperCalculator />
            <CalculatorGuideLink />
          </section>
          <TrustAndFeesSection />
          <FaqSection />
          <FinalCtaSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
