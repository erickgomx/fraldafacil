'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import Reveal from '@/components/landing/Reveal';
import { CloudDoodle, HandHeartDoodle, HandStarDoodle } from '@/components/landing/PlayfulDoodles';

export function FinalCtaSection() {
  const { locale } = useI18n();
  const cta = landingDict[locale].home.finalCta;

  return (
    <section className="py-10 sm:py-20 px-4 sm:px-6 bg-cream-50">
      <Reveal variant="scale">
        <div className="relative overflow-hidden max-w-4xl mx-auto rounded-2xl sm:rounded-3xl bg-charcoal-900 border border-warm-border/20 text-white p-6 sm:p-12 text-center shadow-card">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 baby-dots opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-terracotta/15 blur-3xl"
          />
          <CloudDoodle className="absolute top-4 left-4 w-20 sm:w-24 text-white opacity-20 -rotate-6" />
          <HandStarDoodle className="absolute top-6 right-6 w-6 sm:w-7 text-[#FDE199] opacity-60 rotate-12" />
          <HandHeartDoodle className="hidden sm:block absolute bottom-6 left-10 w-7 text-[#F49D8B] opacity-55 -rotate-12" />

          <div className="relative z-10">
            <span className="font-hand text-2xl sm:text-3xl text-[#F49D8B] font-semibold inline-block -rotate-1 mb-2">
              {cta.handNote}
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-white max-w-xl mx-auto mb-3">
              {cta.title}
            </h2>
            <p className="text-sm sm:text-base text-stone-300 max-w-lg mx-auto mb-6 sm:mb-7">
              {cta.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
              <Link
                href="/cadastro"
                className="w-full sm:w-auto btn btn-lg btn-primary btn-sheen min-h-[50px] active:scale-[0.98] group"
              >
                <span>{cta.primaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 text-sm sm:text-base font-semibold text-stone-200 hover:text-white transition group"
              >
                <span>{cta.secondaryCta}</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default FinalCtaSection;
