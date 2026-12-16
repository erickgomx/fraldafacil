'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import MercadoPagoLogo from '@/components/MercadoPagoLogo';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import SectionHeader from '@/components/landing/SectionHeader';
import Reveal from '@/components/landing/Reveal';
import { BuntingDoodle, HandHeartDoodle } from '@/components/landing/PlayfulDoodles';

const STEP_NUMBERS = ['01', '02', '03'] as const;

export function HowItWorksSection() {
  const { locale } = useI18n();
  const hw = landingDict[locale].home.howItWorks;

  return (
    <section
      id="como-funciona"
      className="relative overflow-hidden bg-cream-100 border-y border-warm-border/70 py-12 sm:py-24 px-4 sm:px-6 scroll-mt-20"
    >
      <BuntingDoodle className="mx-auto w-56 sm:w-72 opacity-80 dark:opacity-45 -mt-6 mb-2 sm:-mt-12 sm:mb-4" />
      <HandHeartDoodle className="hidden sm:block absolute bottom-10 right-10 w-8 text-dusty-rose opacity-50 dark:opacity-30 rotate-12" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow={hw.eyebrow}
            title={hw.title}
            subtitle={hw.subtitle}
            className="max-w-2xl mx-auto"
          />
        </Reveal>

        <div className="relative mt-8 sm:mt-12">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] border-t-2 border-dashed border-warm-border"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-6">
            {hw.steps.map((step, idx) => (
              <Reveal key={STEP_NUMBERS[idx]} delayMs={idx * 100} className="h-full">
                <article
                  className={`h-full bg-white border border-warm-border rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-subtle flex flex-col justify-between gap-3.5 sm:gap-5 transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${
                    idx === 0
                      ? '-rotate-[0.8deg]'
                      : idx === 1
                        ? 'rotate-[0.8deg]'
                        : '-rotate-[0.8deg]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 sm:block mb-2 sm:mb-0">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-terracotta-light border border-warm-border/70 font-serif text-lg sm:text-xl font-semibold text-terracotta tabular-nums shrink-0 sm:mb-4 ${
                          idx === 0 ? '-rotate-6' : idx === 1 ? 'rotate-3' : '-rotate-3'
                        }`}
                      >
                        {STEP_NUMBERS[idx]}
                      </span>
                      <h3 className="t-h3 sm:mb-2">{step.title}</h3>
                    </div>
                    <p className="t-body">{step.description}</p>
                  </div>

                  <div className="pt-2.5 sm:pt-3 border-t border-warm-border/60">
                    {idx < 2 ? (
                      <span className="inline-flex items-center rounded-full bg-cream-50 border border-warm-border px-3 py-1 text-[11px] font-medium text-charcoal-700">
                        {step.chip}
                      </span>
                    ) : (
                      <MercadoPagoLogo size="xs" />
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delayMs={180}>
          <div className="mt-8 sm:mt-10 text-center">
            <Link
              href="/cadastro"
              className="w-full sm:w-auto btn btn-lg btn-primary btn-sheen min-h-[50px] active:scale-[0.98] group"
            >
              <span>{hw.cta}</span>
              <ArrowRight
                className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default HowItWorksSection;
