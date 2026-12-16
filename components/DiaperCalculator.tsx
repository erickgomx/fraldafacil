'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import Reveal from '@/components/landing/Reveal';

const SIZES = ['RN', 'P', 'M', 'G', 'XG'] as const;
const PACK_PRICE = 75;
const MAX_PACKS_IN_BAR = 18;

const HORIZON_PRESETS: readonly [number, number, number, number, number][] = [
  [4, 9, 2, 0, 0],
  [4, 9, 13, 1, 0],
  [4, 9, 14, 11, 0],
  [4, 9, 14, 18, 5],
];

export default function DiaperCalculator({ hideHeader = false }: { hideHeader?: boolean } = {}) {
  const { locale, intlLocale, t } = useI18n();
  const c = landingDict[locale].calculator;

  const [horizonIdx, setHorizonIdx] = useState(1);

  const packs = HORIZON_PRESETS[horizonIdx];
  const totalPacks = packs.reduce((sum, count) => sum + count, 0);
  const totalGoal = totalPacks * PACK_PRICE;
  const totalDiapers = totalPacks * 50;

  const formatBrl = (value: number) =>
    new Intl.NumberFormat(intlLocale, {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(value);

  const formattedDiapers = new Intl.NumberFormat(intlLocale).format(totalDiapers);

  return (
    <div className="max-w-3xl mx-auto">
      {!hideHeader && (
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
              {c.eyebrow}
            </span>
            <h2 className="t-h2 mb-2.5">{c.title}</h2>
            <p className="t-lead">{c.subtitle}</p>
          </div>
        </Reveal>
      )}

      <Reveal variant="scale">
        <div className="rounded-2xl sm:rounded-3xl bg-white dark:bg-[#201D24] border border-warm-border dark:border-[#322C38] shadow-card p-4 sm:p-9 space-y-5 sm:space-y-7">
        {/* Seletor único em 1 toque */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-cream-100 dark:bg-[#28242D] border border-warm-border/70 dark:border-[#3A3342]">
          {c.horizonOptions.map((label, idx) => {
            const active = horizonIdx === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setHorizonIdx(idx)}
                aria-pressed={active}
                className={`min-h-[44px] py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-terracotta text-white shadow-subtle'
                    : 'text-charcoal-700 dark:text-stone-300 hover:text-charcoal-900'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Leitura principal limpa */}
        <div className="text-center py-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block">
            {c.goalLabel}
          </span>
          <div
            key={`goal-${horizonIdx}`}
            className="mt-1 font-serif text-4xl sm:text-5xl font-extrabold text-charcoal-900 tabular-nums tracking-tight animate-value-pop"
          >
            {formatBrl(totalGoal)}
          </div>
          <p
            key={`caption-${horizonIdx}`}
            className="mt-1.5 font-hand text-2xl sm:text-[1.7rem] text-terracotta font-semibold leading-tight animate-value-pop"
          >
            {t(c.handCaption, { packs: totalPacks, diapers: formattedDiapers })}
          </p>
        </div>

        {/* Grade visual simples por tamanho */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
          {SIZES.map((size, idx) => {
            const count = packs[idx];
            const weight = c.sizeWeights[idx] ?? '';
            const heightPct = count > 0 ? Math.max(18, Math.round((count / MAX_PACKS_IN_BAR) * 100)) : 0;

            return (
              <div
                key={size}
                className={`rounded-xl sm:rounded-2xl border border-warm-border/80 dark:border-[#3A3342] bg-cream-50 dark:bg-[#28242D] p-2 sm:p-3 flex flex-col items-center text-center transition-opacity ${
                  count === 0 ? 'opacity-45' : ''
                }`}
              >
                <div className="h-10 sm:h-12 w-full flex items-end justify-center mb-1.5 sm:mb-2">
                  <div className="w-5 sm:w-7 h-full rounded-lg bg-cream-200/80 dark:bg-[#3A3342] overflow-hidden flex items-end">
                    <div
                      className="w-full rounded-t-md bg-terracotta/85 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                </div>

                <span className="font-serif font-semibold text-sm sm:text-base text-charcoal-900">
                  {size}
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-terracotta tabular-nums mt-0.5 leading-tight">
                  {t(c.packsUnit, { count })}
                </span>
                <span className="text-[9.5px] sm:text-[11px] text-charcoal-500 mt-0.5 leading-tight">
                  {weight}
                </span>
              </div>
            );
          })}
        </div>

        {/* Rodapé calmo e ação direta */}
        <div className="pt-2 border-t border-warm-border/60 dark:border-[#3A3342] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-charcoal-600 leading-relaxed max-w-md">
            {c.basisNote}
          </p>
          <Link
            href="/cadastro"
            className="btn btn-md btn-primary w-full sm:w-auto min-h-[46px] shrink-0 justify-center active:scale-[0.98]"
          >
            <span>{c.cta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
      </Reveal>
    </div>
  );
}
