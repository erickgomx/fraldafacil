'use client';

import FaqAccordion from '@/components/FaqAccordion';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import { SectionHeader } from '@/components/landing/SectionHeader';
import Reveal from '@/components/landing/Reveal';
import { LANDING_FAQ_ITEMS } from '@/components/landing/faqItems';

export { LANDING_FAQ_ITEMS };

export function FaqSection() {
  const { locale } = useI18n();
  const faq = landingDict[locale].home.faq;

  return (
    <section
      id="duvidas"
      className="bg-cream-100 border-t border-warm-border/70 py-12 sm:py-20 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow={faq.eyebrow}
            title={faq.title}
            subtitle={faq.subtitle}
            className="mb-7 sm:mb-10"
          />
        </Reveal>

        <Reveal delayMs={80}>
          <FaqAccordion items={faq.items} />
        </Reveal>
      </div>
    </section>
  );
}

export default FaqSection;
