'use client';

import Link from 'next/link';
import { ArrowRight, Check, Gift, Heart, Ticket, X } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import SectionHeader from '@/components/landing/SectionHeader';
import Reveal from '@/components/landing/Reveal';

const FORMAT_META = [
  { href: '/cha-de-fraldas-online', badgeBg: 'bg-sage-light text-sage', Icon: Gift },
  { href: '/cha-revelacao-online', badgeBg: 'bg-dusty-rose-light text-dusty-rose', Icon: Heart },
  { href: '/cha-rifa-online', badgeBg: 'bg-butter-light text-amber-700', Icon: Ticket },
] as const;

export function ComparisonSection() {
  const { locale } = useI18n();
  const c = landingDict[locale].home.comparison;

  return (
    <section
      id="listas-reais"
      className="bg-cream-50 py-12 sm:py-24 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow={c.eyebrow}
            title={c.title}
            subtitle={c.subtitle}
            className="max-w-3xl mx-auto"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-12">
          <Reveal delayMs={0} className="h-full">
            <div className="h-full bg-white rounded-2xl sm:rounded-3xl border border-warm-border shadow-subtle p-5 sm:p-8 flex flex-col">
              <div className="flex items-center gap-3 mb-4 pb-4 sm:mb-6 sm:pb-5 border-b border-warm-border/70">
                <span
                  className="w-10 h-10 rounded-full bg-cream-100 text-charcoal-500 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <X className="w-5 h-5" />
                </span>
                <h3 className="t-h3 text-lg sm:text-xl">{c.traditionalTitle}</h3>
              </div>

              <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-charcoal-600 leading-relaxed">
                {c.traditionalPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="w-6 h-6 rounded-full bg-cream-100 text-charcoal-500 flex items-center justify-center shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={110} className="h-full">
            <div className="h-full bg-white rounded-2xl sm:rounded-3xl border border-terracotta/35 shadow-card p-5 sm:p-8 relative flex flex-col">
              <span className="badge self-start bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 mb-3 sm:mb-4">
                {c.recommendedBadge}
              </span>

              <div className="flex items-center gap-3 mb-4 pb-4 sm:mb-6 sm:pb-5 border-b border-warm-border/70">
                <span
                  className="w-10 h-10 rounded-full bg-sage-light text-sage flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Check className="w-5 h-5" strokeWidth={2.5} />
                </span>
                <h3 className="t-h3 text-lg sm:text-xl">{c.digitalTitle}</h3>
              </div>

              <ul className="space-y-3 sm:space-y-4 text-sm sm:text-base text-charcoal-800 font-medium leading-relaxed">
                {c.digitalPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="w-6 h-6 rounded-full bg-sage-light text-sage flex items-center justify-center shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <Check className="w-4 h-4" strokeWidth={2.5} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-9 pt-8 sm:mt-12 sm:pt-10 border-t border-warm-border/70">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
              <h3 className="t-h3 text-lg sm:text-xl">{c.formatsTitle}</h3>
              <Link
                href="/demo"
                className="btn btn-sm btn-secondary w-full sm:w-auto justify-center min-h-[44px]"
              >
                <span>{c.formatsDemoCta}</span>
                <ArrowRight className="w-4 h-4 text-terracotta" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {FORMAT_META.map(({ href, badgeBg, Icon }, idx) => {
              const card = c.formatCards[idx];
              return (
                <Reveal key={href} delayMs={idx * 80} className="h-full">
                  <Link
                    href={href}
                    className="h-full group bg-white hover:bg-cream-100/60 rounded-2xl border border-warm-border hover:border-terracotta/50 p-4 sm:p-5 flex items-start gap-3.5 transition-all duration-200 hover:-translate-y-0.5 shadow-subtle"
                  >
                    <span
                      className={`${badgeBg} w-10 h-10 rounded-xl flex items-center justify-center shrink-0`}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm sm:text-base text-charcoal-900 group-hover:text-terracotta transition-colors">
                          {card.title}
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-charcoal-500 group-hover:text-terracotta group-hover:translate-x-0.5 transition-all shrink-0"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-xs sm:text-sm text-charcoal-600 mt-1 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ComparisonSection;
