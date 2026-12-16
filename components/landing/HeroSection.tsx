'use client';

import Link from 'next/link';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import MercadoPagoLogo from '@/components/MercadoPagoLogo';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import { HeroPhoneMockup } from './HeroPhoneMockup';
import {
  CloudDoodle,
  HandHeartDoodle,
  HandStarDoodle,
} from './PlayfulDoodles';

/**
 * Seção Hero editorial na paleta Nuvem & Enxoval com profundidade suave,
 * fatos reais do produto e mockup interativo ao vivo.
 */
export function HeroSection() {
  const { locale } = useI18n();
  const h = landingDict[locale].home.hero;

  return (
    <section className="relative overflow-hidden pt-5 sm:pt-12 pb-12 sm:pb-24 px-4 sm:px-6 bg-gradient-to-b from-cream-50 via-cream-50 to-cream-100/50 dark:from-[#151318] dark:via-[#151318] dark:to-[#1C1920]">
      {/* Atmosfera luminosa sutil na paleta original (estática para 60fps no scroll) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-terracotta-light/70 dark:bg-terracotta/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-16 -right-24 w-[460px] h-[460px] rounded-full bg-sage-light/75 dark:bg-sage/10 blur-3xl"
      />

      {/* Desenhos artesanais sutis no fundo */}
      <CloudDoodle className="absolute top-6 left-2 sm:left-10 w-24 sm:w-32 text-dusty-blue opacity-45 dark:opacity-20 -rotate-6" />
      <HandStarDoodle className="absolute top-20 right-5 sm:right-14 w-6 sm:w-8 text-amber-400 opacity-70 dark:opacity-40 rotate-12" />
      <HandHeartDoodle className="hidden sm:block absolute bottom-12 left-10 w-8 text-dusty-rose opacity-55 dark:opacity-30 -rotate-12" />
      <CloudDoodle className="hidden lg:block absolute bottom-8 right-12 w-28 text-sage opacity-40 dark:opacity-20 rotate-3" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Coluna Esquerda */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-4 sm:space-y-6">
          <div className="inline-flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3 -rotate-2">
            <span className="font-hand text-xl sm:text-[1.8rem] text-terracotta font-semibold leading-none">
              {h.handNote}
            </span>
          </div>

          <h1 className="t-display !text-[2rem] sm:!text-5xl lg:!text-[3.35rem] !leading-[1.08]">
            {h.titlePrefix}{' '}
            <span className="font-hand not-italic font-bold text-[1.18em] leading-[0.95] tracking-normal text-terracotta relative inline-block whitespace-nowrap">
              <span>{h.titleHighlight}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 18"
                fill="none"
                preserveAspectRatio="none"
                style={{ backgroundColor: 'transparent' }}
                className="pointer-events-none absolute left-0 -bottom-2 sm:-bottom-2.5 w-full h-3.5 sm:h-4 text-terracotta bg-transparent mix-blend-multiply dark:mix-blend-normal"
              >
                <path
                  d="M4 14C62 4 156 3.5 216 11.5"
                  stroke="currentColor"
                  strokeOpacity="0.72"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ animationDelay: '1.25s' }}
                  className="animate-hero-underline"
                />
              </svg>
            </span>
          </h1>

          <p className="t-lead !text-[15px] sm:!text-lg max-w-xl mx-auto lg:mx-0">
            {h.subtitle}
          </p>

          <div className="pt-0.5 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-4">
            <Link
              href="/cadastro"
              className="w-full sm:w-auto btn btn-lg btn-primary btn-sheen min-h-[50px] shadow-[0_12px_28px_-8px_rgba(232,122,100,0.45)] active:scale-[0.98] transition-transform group"
            >
              <span>{h.primaryCta}</span>
              <ArrowRight
                className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/demo"
              className="w-full sm:w-auto btn btn-lg btn-secondary min-h-[46px] active:scale-[0.98] transition-transform"
            >
              {h.secondaryCta}
            </Link>
          </div>

          {/* Fatos objetivos do produto */}
          <div className="pt-1 sm:pt-2 max-w-lg mx-auto lg:mx-0">
            <div className="rounded-2xl bg-white/85 dark:bg-[#201D24] border border-warm-border/80 dark:border-[#322C38] grid grid-cols-3 divide-x divide-warm-border/70 dark:divide-[#322C38] shadow-subtle sm:bg-transparent sm:dark:bg-transparent sm:border-0 sm:shadow-none sm:divide-x-0 sm:gap-3">
              {h.facts.map((fact) => (
                <div
                  key={fact.value}
                  className="px-2 py-2.5 text-center sm:text-left sm:rounded-2xl sm:bg-white/85 sm:dark:bg-[#201D24] sm:border sm:border-warm-border/80 sm:dark:border-[#322C38] sm:px-3 sm:py-2.5 sm:shadow-subtle"
                >
                  <span className="font-serif text-base sm:text-xl font-bold text-charcoal-900 tabular-nums block leading-tight">
                    {fact.value}
                  </span>
                  <span className="text-[10.5px] sm:text-xs text-charcoal-500 leading-tight block mt-0.5">
                    {fact.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist de confiança + selo Mercado Pago */}
          <div className="space-y-2.5 pt-0.5 sm:pt-1">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 sm:gap-x-5 sm:gap-y-2">
              {h.pills.map((pill) => (
                <div
                  key={pill}
                  className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-charcoal-600"
                >
                  <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-sage-light text-sage flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                  </span>
                  <span>{pill}</span>
                </div>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-white/90 dark:bg-[#201D24] border border-warm-border/80 dark:border-[#322C38] px-3 sm:px-3.5 py-1.5 shadow-subtle">
              <ShieldCheck className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-medium text-charcoal-600">
                {h.paymentsSafeVia}
              </span>
              <MercadoPagoLogo size="xs" />
            </div>
          </div>
        </div>

        {/* Coluna Direita */}
        <div className="lg:col-span-6">
          <HeroPhoneMockup />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
