'use client';

import { useState } from 'react';
import { Gift, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import MercadoPagoLogo from '@/components/MercadoPagoLogo';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import { SectionHeader } from '@/components/landing/SectionHeader';
import Reveal from '@/components/landing/Reveal';
import { calculatePaymentFees } from '@/lib/fees';

const PILLAR_META = [
  { icon: Gift, badgeBg: 'bg-sage-light text-sage' },
  { icon: ShieldCheck, badgeBg: 'bg-terracotta-light text-terracotta' },
  { icon: SlidersHorizontal, badgeBg: 'bg-butter-light text-amber-700' },
] as const;

const AMOUNT_PRESETS = [50, 100, 150, 250] as const;

export function TrustAndFeesSection() {
  const { locale, intlLocale } = useI18n();
  const tf = landingDict[locale].home.trustFees;

  const [sampleAmount, setSampleAmount] = useState<number>(100);
  const [feePayer, setFeePayer] = useState<'GUEST' | 'PARENTS'>('GUEST');

  const formatBrl = (value: number): string =>
    new Intl.NumberFormat(intlLocale, {
      style: 'currency',
      currency: 'BRL',
    }).format(value);

  const pixCalc = calculatePaymentFees({
    baseAmount: sampleAmount,
    paymentMethod: 'PIX',
    feePayer,
  });

  const cardCalc = calculatePaymentFees({
    baseAmount: sampleAmount,
    paymentMethod: 'CREDIT_CARD',
    feePayer,
  });

  return (
    <section
      id="preco"
      className="bg-cream-50 py-12 sm:py-24 px-4 sm:px-6 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-10">
            <div className="inline-flex items-baseline gap-2 px-4 py-1.5 rounded-full bg-cream-100 border border-warm-border mb-4">
              <span className="font-serif text-xl font-bold text-terracotta">
                {tf.freePrice}
              </span>
              <span className="text-xs font-semibold text-charcoal-700">
                {tf.freeLabel}
              </span>
            </div>

            <SectionHeader
              align="center"
              eyebrow={tf.eyebrow}
              title={tf.title}
              subtitle={tf.subtitle}
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 mb-6 sm:mb-8">
          {PILLAR_META.map((meta, idx) => {
            const Icon = meta.icon;
            const pillar = tf.pillars[idx];
            return (
              <Reveal key={pillar.title} delayMs={idx * 90} className="h-full">
                <div className="h-full bg-white border border-warm-border rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex flex-col items-start shadow-subtle transition-transform duration-300 hover:-translate-y-0.5">
                  <div
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl ${meta.badgeBg} flex items-center justify-center mb-3 sm:mb-4`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="t-h3 mb-1.5">{pillar.title}</h3>
                  <p className="t-body">{pillar.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="scale">
          <div className="rounded-2xl sm:rounded-3xl bg-white border border-warm-border shadow-card p-4 sm:p-8 space-y-5 sm:space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 sm:pb-5 border-b border-warm-border/70">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta block mb-1">
                {tf.simEyebrow}
              </span>
              <h3 className="t-h3">{tf.simTitle}</h3>
            </div>

            <div
              role="group"
              aria-label={tf.feePayerAria}
              className="w-full md:w-auto grid grid-cols-2 p-1 rounded-2xl bg-cream-100 border border-warm-border/70"
            >
              <button
                type="button"
                onClick={() => setFeePayer('GUEST')}
                aria-pressed={feePayer === 'GUEST'}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  feePayer === 'GUEST'
                    ? 'bg-terracotta text-white shadow-subtle'
                    : 'text-charcoal-700 hover:text-charcoal-900'
                }`}
              >
                {tf.guestPays}
              </button>
              <button
                type="button"
                onClick={() => setFeePayer('PARENTS')}
                aria-pressed={feePayer === 'PARENTS'}
                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  feePayer === 'PARENTS'
                    ? 'bg-terracotta text-white shadow-subtle'
                    : 'text-charcoal-700 hover:text-charcoal-900'
                }`}
              >
                {tf.parentsPay}
              </button>
            </div>
          </div>

          <div className="space-y-2 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-2">
            <span className="text-xs font-semibold text-charcoal-600 block sm:inline sm:mr-1">
              {tf.giftValueLabel}
            </span>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {AMOUNT_PRESETS.map((amount) => {
                const active = sampleAmount === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setSampleAmount(amount)}
                    aria-pressed={active}
                    className={`min-h-[44px] sm:min-h-0 px-3.5 py-2 sm:py-1.5 rounded-full text-xs sm:text-sm font-semibold tabular-nums border transition-colors cursor-pointer ${
                      active
                        ? 'bg-charcoal-900 text-white border-charcoal-900'
                        : 'bg-cream-50 text-charcoal-700 border-warm-border hover:border-terracotta/50'
                    }`}
                  >
                    {formatBrl(amount)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            <div className="rounded-2xl bg-cream-50 border border-terracotta/35 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-charcoal-900">
                  {tf.pixTitle}
                </span>
                <span className="badge whitespace-nowrap shrink-0 bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                  {tf.pixBadge}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="text-[11px] text-charcoal-500 block">
                    {tf.guestPaysLabel}
                  </span>
                  <span
                    key={`pix-charge-${feePayer}-${sampleAmount}`}
                    className="font-serif text-xl sm:text-2xl font-bold text-charcoal-900 tabular-nums animate-value-pop"
                  >
                    {formatBrl(pixCalc.chargeAmount)}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-charcoal-500 block">
                    {tf.youReceiveLabel}
                  </span>
                  <span
                    key={`pix-net-${feePayer}-${sampleAmount}`}
                    className="font-serif text-xl sm:text-2xl font-bold text-terracotta tabular-nums animate-value-pop"
                  >
                    {formatBrl(pixCalc.parentsNetAmount)}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-cream-50 border border-warm-border p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-charcoal-900">
                  {tf.cardTitle}
                </span>
                <span className="badge whitespace-nowrap shrink-0 bg-cream-200 text-charcoal-700">
                  {tf.cardBadge}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <span className="text-[11px] text-charcoal-500 block">
                    {tf.guestPaysLabel}
                  </span>
                  <span
                    key={`card-charge-${feePayer}-${sampleAmount}`}
                    className="font-serif text-xl sm:text-2xl font-bold text-charcoal-900 tabular-nums animate-value-pop"
                  >
                    {formatBrl(cardCalc.chargeAmount)}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-charcoal-500 block">
                    {tf.youReceiveLabel}
                  </span>
                  <span
                    key={`card-net-${feePayer}-${sampleAmount}`}
                    className="font-serif text-xl sm:text-2xl font-bold text-terracotta tabular-nums animate-value-pop"
                  >
                    {formatBrl(cardCalc.parentsNetAmount)}
                  </span>
                </div>
              </div>
            </div>
          </div>
          </div>
        </Reveal>

        <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-xs text-charcoal-600 text-center leading-relaxed">
          <span className="inline-flex items-center justify-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{tf.securityLine}</span>
          </span>
          <MercadoPagoLogo size="xs" />
        </div>
        <p className="mt-2 text-center t-caption">{tf.footnote}</p>
      </div>
    </section>
  );
}

export default TrustAndFeesSection;
