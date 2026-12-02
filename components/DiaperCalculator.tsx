'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Baby,
  Calendar,
  Minus,
  Package,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

const GUEST_MIN = 10;
const GUEST_MAX = 120;
const GUEST_STEP = 5;
const GUEST_PRESETS = [20, 40, 70, 100] as const;

const AMOUNT_MIN = 40;
const AMOUNT_MAX = 300;
const AMOUNT_STEP = 10;
const AMOUNT_PRESETS = [60, 90, 150, 250] as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function DiaperCalculator() {
  const { locale, intlLocale, t } = useI18n();
  const c = landingDict[locale].calculator;

  const [guests, setGuests] = useState(40);
  const [averageGift, setAverageGift] = useState(90);

  const estimatedTotal = guests * averageGift;
  const diaperPacks = Math.max(1, Math.round(estimatedTotal / 75));
  const diapersTotal = diaperPacks * 50;
  const diaperMonths = Math.max(1, Math.round(estimatedTotal / 240));
  const firstYearPct = Math.min(100, Math.round((estimatedTotal / 2880) * 100));

  const formatBrl = (value: number) =>
    new Intl.NumberFormat(intlLocale, {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(value);

  const formattedDiapersTotal = new Intl.NumberFormat(intlLocale).format(diapersTotal);

  const guestTrackPct = ((guests - GUEST_MIN) / (GUEST_MAX - GUEST_MIN)) * 100;
  const amountTrackPct = ((averageGift - AMOUNT_MIN) / (AMOUNT_MAX - AMOUNT_MIN)) * 100;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <span className="t-hand text-terracotta inline-block mb-2">{c.eyebrow}</span>
        <h2 className="t-h2 text-charcoal-900 mb-3">{c.title}</h2>
        <p className="t-lead text-charcoal-600">{c.subtitle}</p>
      </div>

      <div className="bg-white dark:bg-[#1E1A18] rounded-[28px] border border-warm-border dark:border-[#2D2824] shadow-soft-md p-4 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 items-stretch">
          {/* Controles passo a passo */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            {/* Passo 1: Convidados */}
            <div className="rounded-2xl bg-cream-50 dark:bg-[#25211E] border border-warm-border dark:border-[#342E29] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <label
                  htmlFor="calc-guests"
                  className="field-label flex items-center gap-2 text-charcoal-800"
                >
                  <Users className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                  <span>{c.guestsLabel}</span>
                </label>

                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => clamp(g - GUEST_STEP, GUEST_MIN, GUEST_MAX))}
                    disabled={guests <= GUEST_MIN}
                    aria-label={c.decreaseGuests}
                    className="w-9 h-9 rounded-full border border-warm-border dark:border-[#3E3732] bg-white dark:bg-[#1E1A18] text-charcoal-800 flex items-center justify-center transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="min-w-[116px] text-center font-serif font-extrabold text-xl sm:text-2xl text-charcoal-900 tabular-nums px-1.5">
                    {t(c.guestsUnit, { count: guests })}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => clamp(g + GUEST_STEP, GUEST_MIN, GUEST_MAX))}
                    disabled={guests >= GUEST_MAX}
                    aria-label={c.increaseGuests}
                    className="w-9 h-9 rounded-full border border-warm-border dark:border-[#3E3732] bg-white dark:bg-[#1E1A18] text-charcoal-800 flex items-center justify-center transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <input
                id="calc-guests"
                type="range"
                min={GUEST_MIN}
                max={GUEST_MAX}
                step={GUEST_STEP}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, var(--range-fill) ${guestTrackPct}%, var(--range-track) ${guestTrackPct}%)`,
                }}
                className="nursery-range w-full"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
                {GUEST_PRESETS.map((preset, index) => {
                  const active = guests === preset;
                  const presetLabel = c.guestPresetLabels[index] ?? '';
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setGuests(preset)}
                      aria-pressed={active}
                      className={`px-2.5 py-2 rounded-xl border text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-terracotta text-white border-terracotta shadow-soft-xs'
                          : 'bg-white dark:bg-[#1E1A18] text-charcoal-700 border-warm-border dark:border-[#3E3732] hover:border-terracotta/50 hover:text-charcoal-900'
                      }`}
                    >
                      <span className="block text-sm font-bold tabular-nums leading-tight">
                        {preset}
                      </span>
                      <span
                        className={`block text-[11px] font-medium leading-tight mt-0.5 ${
                          active ? 'text-white/90' : 'text-charcoal-500'
                        }`}
                      >
                        {presetLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Passo 2: Presente médio */}
            <div className="rounded-2xl bg-cream-50 dark:bg-[#25211E] border border-warm-border dark:border-[#342E29] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <label
                  htmlFor="calc-average"
                  className="field-label flex items-center gap-2 text-charcoal-800"
                >
                  <Sparkles className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                  <span>{c.averageLabel}</span>
                </label>

                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setAverageGift((v) => clamp(v - AMOUNT_STEP, AMOUNT_MIN, AMOUNT_MAX))
                    }
                    disabled={averageGift <= AMOUNT_MIN}
                    aria-label={c.decreaseAverage}
                    className="w-9 h-9 rounded-full border border-warm-border dark:border-[#3E3732] bg-white dark:bg-[#1E1A18] text-charcoal-800 flex items-center justify-center transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="min-w-[104px] text-center font-serif font-extrabold text-xl sm:text-2xl text-charcoal-900 tabular-nums px-1.5">
                    {formatBrl(averageGift)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setAverageGift((v) => clamp(v + AMOUNT_STEP, AMOUNT_MIN, AMOUNT_MAX))
                    }
                    disabled={averageGift >= AMOUNT_MAX}
                    aria-label={c.increaseAverage}
                    className="w-9 h-9 rounded-full border border-warm-border dark:border-[#3E3732] bg-white dark:bg-[#1E1A18] text-charcoal-800 flex items-center justify-center transition-colors hover:border-terracotta hover:text-terracotta disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <input
                id="calc-average"
                type="range"
                min={AMOUNT_MIN}
                max={AMOUNT_MAX}
                step={AMOUNT_STEP}
                value={averageGift}
                onChange={(e) => setAverageGift(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, var(--range-fill) ${amountTrackPct}%, var(--range-track) ${amountTrackPct}%)`,
                }}
                className="nursery-range w-full"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
                {AMOUNT_PRESETS.map((preset, index) => {
                  const active = averageGift === preset;
                  const presetLabel = c.amountPresetLabels[index] ?? '';
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAverageGift(preset)}
                      aria-pressed={active}
                      className={`px-2.5 py-2 rounded-xl border text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-terracotta text-white border-terracotta shadow-soft-xs'
                          : 'bg-white dark:bg-[#1E1A18] text-charcoal-700 border-warm-border dark:border-[#3E3732] hover:border-terracotta/50 hover:text-charcoal-900'
                      }`}
                    >
                      <span className="block text-sm font-bold tabular-nums leading-tight">
                        {formatBrl(preset)}
                      </span>
                      <span
                        className={`block text-[11px] font-medium leading-tight mt-0.5 ${
                          active ? 'text-white/90' : 'text-charcoal-500'
                        }`}
                      >
                        {presetLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resultado transparente e tangível */}
          <div className="lg:col-span-6 bg-nursery-blush border border-warm-border dark:border-[#2D2824] rounded-2xl p-5 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <span className="t-caption text-terracotta font-semibold uppercase tracking-wider">
                {c.estimatedLabel}
              </span>

              <div className="mt-1.5 font-serif text-4xl sm:text-5xl font-extrabold text-charcoal-900 tabular-nums tracking-tight">
                {formatBrl(estimatedTotal)}
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 dark:bg-[#1E1A18] border border-warm-border dark:border-[#342E29] text-xs font-semibold text-charcoal-800 tabular-nums">
                  {t(c.formulaSummary, {
                    guests,
                    amount: formatBrl(averageGift),
                  })}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-50 dark:bg-[#1E2E26] border border-sage-200 dark:border-[#2D473A] text-xs font-semibold text-sage-800 dark:text-[#A4D8B9]">
                  {c.pixNote}
                </span>
              </div>

              {/* Impacto em fraldas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                <div className="rounded-xl bg-white/90 dark:bg-[#1E1A18] border border-warm-border dark:border-[#342E29] p-3.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-charcoal-600 mb-1">
                    <Package className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                    <span>{c.packsLabel}</span>
                  </div>
                  <div className="font-serif font-extrabold text-xl text-charcoal-900 tabular-nums">
                    {t(c.packsValue, { count: diaperPacks })}
                  </div>
                  <div className="text-xs text-charcoal-500 mt-0.5 tabular-nums">
                    {t(c.diapersTotal, { count: formattedDiapersTotal })}
                  </div>
                </div>

                <div className="rounded-xl bg-white/90 dark:bg-[#1E1A18] border border-warm-border dark:border-[#342E29] p-3.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-charcoal-600 mb-1">
                    <Calendar className="w-4 h-4 text-sage-700 shrink-0" aria-hidden="true" />
                    <span>{c.monthsLabel}</span>
                  </div>
                  <div className="font-serif font-extrabold text-xl text-charcoal-900 tabular-nums">
                    {t(c.monthsValue, { count: diaperMonths })}
                  </div>
                  <div className="text-xs text-charcoal-500 mt-0.5">{c.monthsSub}</div>
                </div>
              </div>

              {/* Barra de cobertura do 1º ano */}
              <div className="mt-4 rounded-xl bg-white/80 dark:bg-[#1E1A18]/90 border border-warm-border dark:border-[#342E29] p-3.5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-2">
                  <span className="text-charcoal-700">{c.firstYearLabel}</span>
                  <span className="text-terracotta tabular-nums">
                    {firstYearPct >= 100
                      ? c.firstYearFull
                      : t(c.firstYearPct, { pct: firstYearPct })}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-cream-200 dark:bg-[#3A322C] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-terracotta transition-all duration-300"
                    style={{ width: `${firstYearPct}%` }}
                  />
                </div>
                <p className="mt-2.5 flex items-start gap-2 text-xs text-charcoal-600 leading-relaxed">
                  <Baby className="w-4 h-4 text-dusty-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{c.flexibilityNote}</span>
                </p>
              </div>
            </div>

            <Link
              href="/cadastro"
              className="btn btn-lg btn-primary w-full justify-center"
            >
              <span>{c.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
