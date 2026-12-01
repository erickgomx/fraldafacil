'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Baby, Heart, Package, Sparkles } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

const PRESET_AMOUNTS = [60, 90, 150, 250] as const;

export default function DiaperCalculator() {
  const { locale, t } = useI18n();
  const dict = landingDict[locale].calculator;

  const [guests, setGuests] = useState(40);
  const [averageGift, setAverageGift] = useState(90);

  const estimatedTotal = guests * averageGift;
  const diaperPacks = Math.max(1, Math.round(estimatedTotal / 75));
  const diaperMonths = Math.max(1, Math.round(estimatedTotal / 240));
  const wipesPacks = Math.max(1, Math.round(estimatedTotal / 20));

  const formattedTotal = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(estimatedTotal);

  const formattedAverage = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(averageGift);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="font-hand text-xl sm:text-2xl text-terracotta dark:text-[#E3A088] font-semibold block mb-1.5">
          {dict.eyebrow}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl text-charcoal-900 dark:text-[#FAF8F5] font-normal tracking-tight mb-3.5">
          {dict.title}
        </h2>
        <p className="text-sm sm:text-base text-charcoal-600 dark:text-stone-300 font-sans leading-relaxed">
          {dict.subtitle}
        </p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-[#1C1917] border border-warm-border dark:border-[#2D2824] shadow-elevated overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Controles */}
        <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between gap-7">
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <label
                  htmlFor="calc-guests"
                  className="text-xs font-semibold uppercase tracking-wider text-charcoal-700 dark:text-stone-300"
                >
                  {dict.guestsLabel}
                </label>
                <span className="px-3 py-1 rounded-full bg-cream-100 dark:bg-stone-800 border border-warm-border text-xs font-mono font-semibold text-charcoal-900 dark:text-stone-100 tabular-nums">
                  {t(dict.guestsUnit, { count: guests })}
                </span>
              </div>
              <input
                id="calc-guests"
                type="range"
                min={10}
                max={120}
                step={5}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full nursery-range"
              />
              <div className="flex justify-between text-[11px] font-mono text-charcoal-500 dark:text-stone-400 mt-1.5">
                <span>10</span>
                <span>60</span>
                <span>120</span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <label
                  htmlFor="calc-average"
                  className="text-xs font-semibold uppercase tracking-wider text-charcoal-700 dark:text-stone-300"
                >
                  {dict.averageLabel}
                </label>
                <span className="px-3 py-1 rounded-full bg-cream-100 dark:bg-stone-800 border border-warm-border text-xs font-mono font-semibold text-terracotta dark:text-[#E3A088] tabular-nums">
                  {formattedAverage}
                </span>
              </div>
              <input
                id="calc-average"
                type="range"
                min={40}
                max={300}
                step={10}
                value={averageGift}
                onChange={(e) => setAverageGift(Number(e.target.value))}
                className="w-full nursery-range"
              />
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="text-[11px] font-medium text-charcoal-500 dark:text-stone-400 mr-1">
                  {dict.presetsLabel}
                </span>
                {PRESET_AMOUNTS.map((preset) => {
                  const isActive = averageGift === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAverageGift(preset)}
                      className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold transition border ${
                        isActive
                          ? 'bg-terracotta text-white border-terracotta shadow-subtle'
                          : 'bg-cream-50 dark:bg-[#24201D] text-charcoal-700 dark:text-stone-300 border-warm-border hover:bg-cream-100'
                      }`}
                    >
                      R$ {preset}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/cadastro"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full text-sm font-semibold bg-terracotta text-white hover:bg-[#934932] transition shadow-elevated inline-flex items-center justify-center gap-2 group"
            >
              <span>{dict.cta}</span>
              <ArrowRight
                className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Resultado & Equivalências */}
        <div className="lg:col-span-6 p-7 sm:p-9 bg-cream-50/90 dark:bg-[#161412] border-t lg:border-t-0 lg:border-l border-warm-border dark:border-[#2D2824] flex flex-col justify-between gap-6">
          <div>
            <span className="font-hand text-xl text-dusty-rose font-semibold block mb-1">
              {dict.estimatedLabel}
            </span>
            <p className="font-serif text-4xl sm:text-5xl text-charcoal-900 dark:text-[#FAF8F5] font-semibold tracking-tight tabular-nums">
              {formattedTotal}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-charcoal-600 dark:text-stone-400 mb-3">
              {dict.equivalentIntro}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white dark:bg-[#1C1917] border border-warm-border dark:border-[#2D2824] p-3.5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-dusty-blue-light text-dusty-blue flex items-center justify-center shrink-0">
                  <Package className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-charcoal-800 dark:text-stone-200 leading-snug">
                  {t(dict.equivalents.diaperPacks, { count: diaperPacks })}
                </span>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#1C1917] border border-warm-border dark:border-[#2D2824] p-3.5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-dusty-rose-light text-dusty-rose flex items-center justify-center shrink-0">
                  <Baby className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-charcoal-800 dark:text-stone-200 leading-snug">
                  {t(dict.equivalents.diaperMonths, { count: diaperMonths })}
                </span>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#1C1917] border border-warm-border dark:border-[#2D2824] p-3.5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-butter-light text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-charcoal-800 dark:text-stone-200 leading-snug">
                  {t(dict.equivalents.wipesPacks, { count: wipesPacks })}
                </span>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#1C1917] border border-warm-border dark:border-[#2D2824] p-3.5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-sage-light text-sage flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium text-charcoal-800 dark:text-stone-200 leading-snug">
                  {dict.equivalents.layetteNote}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
