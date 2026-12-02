'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Info,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Users,
} from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

const SIZES = ['RN', 'P', 'M', 'G', 'XG'] as const;
const SIZE_BAR_COLORS = [
  'bg-charcoal-400',
  'bg-dusty-blue',
  'bg-terracotta',
  'bg-sage',
  'bg-dusty-rose',
] as const;

const HORIZON_PRESETS: readonly [number, number, number, number, number][] = [
  [3, 6, 3, 0, 0],
  [3, 6, 10, 5, 0],
  [3, 6, 12, 11, 4],
  [3, 6, 12, 15, 12],
];

const TIERS = [55, 75, 95] as const;
const MAX_PACKS_PER_SIZE = 30;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function DiaperCalculator() {
  const { locale, intlLocale, t } = useI18n();
  const c = landingDict[locale].calculator;

  const [horizonIdx, setHorizonIdx] = useState(1);
  const [tierIdx, setTierIdx] = useState(1);
  const [packs, setPacks] = useState<number[]>(() => [...HORIZON_PRESETS[1]]);

  const packPrice = TIERS[tierIdx];
  const totalPacks = packs.reduce((sum, count) => sum + count, 0);
  const totalGoal = totalPacks * packPrice;
  const totalDiapers = totalPacks * 50;
  const guestMin = Math.max(5, Math.round(totalGoal / 110));
  const guestMax = Math.max(guestMin + 4, Math.round(totalGoal / 80));

  const isModified = packs.some(
    (count, idx) => count !== HORIZON_PRESETS[horizonIdx][idx]
  );

  const formatBrl = (value: number) =>
    new Intl.NumberFormat(intlLocale, {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(value);

  const formattedDiapers = new Intl.NumberFormat(intlLocale).format(totalDiapers);

  const handleSelectHorizon = (idx: number) => {
    setHorizonIdx(idx);
    setPacks([...HORIZON_PRESETS[idx]]);
  };

  const handleReset = () => {
    setPacks([...HORIZON_PRESETS[horizonIdx]]);
  };

  const handleStepSize = (sizeIdx: number, delta: number) => {
    setPacks((prev) =>
      prev.map((count, idx) =>
        idx === sizeIdx ? clamp(count + delta, 0, MAX_PACKS_PER_SIZE) : count
      )
    );
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2.5">
          {c.eyebrow}
        </span>
        <h2 className="t-h2 mb-3">{c.title}</h2>
        <p className="t-lead">{c.subtitle}</p>
      </div>

      <div className="bg-white dark:bg-[#1E1A18] rounded-3xl border border-warm-border dark:border-[#2D2824] shadow-card p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* Coluna esquerda: escolha de período, faixa de preço e ajuste por tamanho */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="field-label">{c.horizonLabel}</span>
                <div className="grid grid-cols-2 gap-2">
                  {c.horizonOptions.map((label, idx) => {
                    const active = horizonIdx === idx;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => handleSelectHorizon(idx)}
                        aria-pressed={active}
                        className={`px-3 py-2 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-terracotta text-white border-terracotta shadow-subtle'
                            : 'bg-cream-50 dark:bg-[#25211E] text-charcoal-700 dark:text-stone-300 border-warm-border dark:border-[#342E29] hover:border-terracotta/50'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="field-label">{c.tierLabel}</span>
                <div className="grid grid-cols-1 gap-2">
                  {c.tierOptions.map((label, idx) => {
                    const active = tierIdx === idx;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setTierIdx(idx)}
                        aria-pressed={active}
                        className={`px-3 py-2 rounded-xl border text-xs font-semibold text-left transition cursor-pointer ${
                          active
                            ? 'bg-charcoal-900 text-white border-charcoal-900 shadow-subtle'
                            : 'bg-cream-50 dark:bg-[#25211E] text-charcoal-700 dark:text-stone-300 border-warm-border dark:border-[#342E29] hover:border-charcoal-400'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Grade de quantidades por tamanho */}
            <div className="rounded-2xl border border-warm-border dark:border-[#342E29] bg-cream-50/70 dark:bg-[#25211E] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-warm-border/70 dark:border-[#342E29]">
                <span className="text-sm font-semibold text-charcoal-900">
                  {c.sizesHeader}
                </span>
                {isModified && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{c.resetButton}</span>
                  </button>
                )}
              </div>

              <div className="divide-y divide-warm-border/60 dark:divide-[#342E29]">
                {SIZES.map((size, idx) => {
                  const count = packs[idx];
                  const weightLabel = c.sizeWeights[idx] ?? '';
                  const subtotal = count * packPrice;

                  return (
                    <div
                      key={size}
                      className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-10 h-9 rounded-xl bg-white dark:bg-[#1E1A18] border border-warm-border dark:border-[#3E3732] flex items-center justify-center font-serif font-semibold text-sm text-charcoal-900 shrink-0">
                          {size}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-2 h-2 rounded-full ${SIZE_BAR_COLORS[idx]} shrink-0`}
                              aria-hidden="true"
                            />
                            <span className="text-xs sm:text-sm font-medium text-charcoal-800 truncate">
                              {weightLabel}
                            </span>
                          </div>
                          <span className="block text-[11px] text-charcoal-500 tabular-nums mt-0.5">
                            {formatBrl(subtotal)}
                          </span>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStepSize(idx, -1)}
                          disabled={count <= 0}
                          aria-label={t(c.decreaseSize, { size })}
                          className="w-8 h-8 rounded-full border border-warm-border dark:border-[#3E3732] bg-white dark:bg-[#1E1A18] text-charcoal-800 flex items-center justify-center transition hover:border-terracotta hover:text-terracotta disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="min-w-[64px] text-center text-xs sm:text-sm font-semibold text-charcoal-900 tabular-nums">
                          {t(c.packsUnit, { count })}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleStepSize(idx, 1)}
                          disabled={count >= MAX_PACKS_PER_SIZE}
                          aria-label={t(c.increaseSize, { size })}
                          className="w-8 h-8 rounded-full border border-warm-border dark:border-[#3E3732] bg-white dark:bg-[#1E1A18] text-charcoal-800 flex items-center justify-center transition hover:border-terracotta hover:text-terracotta disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Coluna direita: resumo da meta e distribuição visual */}
          <div className="lg:col-span-5 bg-cream-50 dark:bg-[#25211E] border border-warm-border dark:border-[#342E29] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block">
                {c.summaryTitle}
              </span>

              <div className="mt-4">
                <span className="text-xs font-medium text-terracotta block">
                  {c.totalGoalLabel}
                </span>
                <div className="mt-1 font-serif text-4xl sm:text-[2.75rem] font-extrabold text-charcoal-900 tabular-nums tracking-tight leading-none">
                  {formatBrl(totalGoal)}
                </div>
              </div>

              {/* Barra segmentada de distribuição por tamanho */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-medium text-charcoal-600 mb-2">
                  <span>{c.distributionLabel}</span>
                  <span className="tabular-nums">
                    {t(c.totalPacksValue, { count: totalPacks })}
                  </span>
                </div>

                {totalPacks > 0 ? (
                  <>
                    <div className="h-3 w-full rounded-full overflow-hidden flex bg-cream-200 dark:bg-[#3A322C] gap-px">
                      {SIZES.map((size, idx) => {
                        const count = packs[idx];
                        if (count <= 0) return null;
                        const pct = (count / totalPacks) * 100;
                        return (
                          <div
                            key={size}
                            style={{ width: `${pct}%` }}
                            className={`${SIZE_BAR_COLORS[idx]} transition-all duration-300`}
                            title={`${size}: ${count}`}
                          />
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {SIZES.map((size, idx) => {
                        const count = packs[idx];
                        if (count <= 0) return null;
                        return (
                          <span
                            key={size}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-[#1E1A18] border border-warm-border/80 dark:border-[#38312E] text-[11px] font-semibold text-charcoal-700 tabular-nums"
                          >
                            <span
                              className={`w-2 h-2 rounded-full ${SIZE_BAR_COLORS[idx]}`}
                              aria-hidden="true"
                            />
                            <span>
                              {size}: {count}
                            </span>
                          </span>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-charcoal-500 py-2">{c.emptyState}</p>
                )}
              </div>

              {/* Indicadores práticos */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <div className="rounded-xl bg-white dark:bg-[#1E1A18] border border-warm-border/80 dark:border-[#38312E] px-3.5 py-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-charcoal-600">
                    <Package className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                    <span>{c.totalDiapersLabel}</span>
                  </span>
                  <span className="text-sm font-bold text-charcoal-900 tabular-nums">
                    {t(c.totalDiapersValue, { count: formattedDiapers })}
                  </span>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#1E1A18] border border-warm-border/80 dark:border-[#38312E] px-3.5 py-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-charcoal-600">
                    <Users className="w-4 h-4 text-dusty-blue shrink-0" aria-hidden="true" />
                    <span>{c.guestEstimateLabel}</span>
                  </span>
                  <span className="text-sm font-bold text-charcoal-900 tabular-nums">
                    {totalPacks > 0
                      ? t(c.guestEstimateValue, { min: guestMin, max: guestMax })
                      : '—'}
                  </span>
                </div>
              </div>

              <p className="mt-4 flex items-start gap-2 text-xs text-charcoal-600 leading-relaxed">
                <Info className="w-4 h-4 text-charcoal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c.pixTip}</span>
              </p>
            </div>

            <Link
              href="/cadastro"
              className="btn btn-lg btn-primary w-full justify-center"
            >
              <span>{c.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
