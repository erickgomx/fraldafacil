'use client';

import { Check, Heart } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import SectionHeader from '@/components/landing/SectionHeader';
import Reveal from '@/components/landing/Reveal';
import { CloudDoodle, DiaperDoodle, HandStarDoodle } from '@/components/landing/PlayfulDoodles';

const SIZES_PREVIEW = [
  { label: 'RN', active: false },
  { label: 'P', active: false },
  { label: 'M', active: true },
  { label: 'G', active: false },
] as const;

export function BenefitsSection() {
  const { locale } = useI18n();
  const b = landingDict[locale].home.benefits;

  return (
    <section
      id="por-que-digital"
      className="relative overflow-hidden bg-cream-100 border-y border-warm-border/70 py-12 sm:py-24 px-4 sm:px-6 scroll-mt-20"
    >
      <CloudDoodle className="absolute top-6 left-4 w-24 sm:w-28 text-sage opacity-40 dark:opacity-20 -rotate-3" />
      <DiaperDoodle className="hidden sm:block absolute top-10 right-8 w-16 opacity-65 dark:opacity-35 rotate-12" />
      <HandStarDoodle className="absolute bottom-8 left-6 w-6 text-terracotta opacity-55 dark:opacity-30 rotate-12" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow={b.eyebrow}
            title={b.title}
            className="max-w-3xl mx-auto"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12">
          {/* Card 1: Zero desperdício */}
          <Reveal delayMs={0} className="h-full">
            <article className="h-full bg-sage-light border border-warm-border rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5 shadow-subtle transition-transform duration-300 -rotate-1 sm:-rotate-[1.5deg] hover:rotate-0 hover:-translate-y-1.5">
              <div className="rounded-2xl bg-white/90 dark:bg-[#201D24] border border-warm-border p-3.5 sm:p-4 space-y-3">
                <div className="grid grid-cols-4 gap-1.5">
                  {SIZES_PREVIEW.map((size) => (
                    <span
                      key={size.label}
                      className={`rounded-lg py-1.5 text-center text-xs font-semibold tabular-nums border ${
                        size.active
                          ? 'bg-terracotta text-white border-terracotta'
                          : 'bg-cream-50 dark:bg-[#28242D] text-charcoal-700 border-warm-border'
                      }`}
                    >
                      {size.label}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-charcoal-700">{b.sizeOnDemand}</span>
                  <span className="font-semibold text-sage tabular-nums">{b.usefulBadge}</span>
                </div>
              </div>

              <div>
                <h3 className="t-h3 mb-2">{b.cards[0].title}</h3>
                <p className="t-body">{b.cards[0].description}</p>
              </div>
            </article>
          </Reveal>

          {/* Card 2: Prático para quem mora longe */}
          <Reveal delayMs={90} className="h-full">
            <article className="h-full bg-terracotta-light border border-warm-border rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5 shadow-subtle transition-transform duration-300 rotate-1 sm:rotate-[1.2deg] hover:rotate-0 hover:-translate-y-1.5">
              <div className="rounded-2xl bg-white/90 dark:bg-[#201D24] border border-warm-border p-3.5 sm:p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-charcoal-800 truncate">
                    fralda.online/leo-e-marina
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-sage-light text-sage px-2 py-0.5 text-[11px] font-semibold shrink-0">
                    <Check className="w-3 h-3" aria-hidden="true" />
                    {b.pixFastBadge}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-cream-200 dark:bg-[#3A3342] overflow-hidden">
                  <div className="h-full w-3/4 rounded-full bg-terracotta" />
                </div>
                <p className="text-[11px] text-charcoal-500">{b.noAppNote}</p>
              </div>

              <div>
                <h3 className="t-h3 mb-2">{b.cards[1].title}</h3>
                <p className="t-body">{b.cards[1].description}</p>
              </div>
            </article>
          </Reveal>

          {/* Card 3: Mural de carinho */}
          <Reveal delayMs={180} className="h-full">
            <article className="h-full bg-butter-light border border-warm-border rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-5 shadow-subtle transition-transform duration-300 -rotate-[0.8deg] sm:rotate-[1.5deg] hover:rotate-0 hover:-translate-y-1.5">
              <div className="rounded-2xl bg-white/90 dark:bg-[#201D24] border border-warm-border p-3.5 sm:p-4 space-y-2.5">
                <p className="text-xs text-charcoal-700 italic leading-relaxed">
                  &ldquo;{b.quoteText}&rdquo;
                </p>
                <div className="flex items-center justify-end">
                  <span className="inline-flex items-center gap-1.5 font-hand text-xl text-dusty-rose font-semibold">
                    <Heart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {b.quoteAuthor}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="t-h3 mb-2">{b.cards[2].title}</h3>
                <p className="t-body">{b.cards[2].description}</p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;
