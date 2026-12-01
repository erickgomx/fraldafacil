'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  QrCode,
  Share2,
  ShieldCheck,
  Gift,
  Heart,
  Ticket,
  Menu,
  X,
} from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import MercadoPagoLogo from '@/components/MercadoPagoLogo';
import HeroPreviewCard from '@/components/HeroPreviewCard';
import DiaperCalculator from '@/components/DiaperCalculator';
import FaqAccordion from '@/components/FaqAccordion';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

export default function HomeClient() {
  const { locale } = useI18n();
  const dict = landingDict[locale];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream-50 text-charcoal-900 overflow-x-hidden">
      {/* Topo / Navegação */}
      <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-warm-border/50">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
          <Link href="/" className="group shrink-0">
            <BrandLogo size="sm" showTagline={false} className="sm:hidden" />
            <BrandLogo size="md" className="hidden sm:inline-flex" />
          </Link>

          <nav className="flex items-center gap-1.5 sm:gap-3 shrink-0" aria-label={dict.nav.ariaLabel}>
            <Link
              href="#taxas"
              className="hidden lg:inline-flex text-sm font-medium text-charcoal-600 hover:text-charcoal-900 px-2.5 py-2 transition whitespace-nowrap"
            >
              {dict.nav.fees}
            </Link>
            <Link
              href="/demo"
              className="hidden md:inline-flex text-sm font-medium text-charcoal-600 hover:text-charcoal-900 px-3 py-2 transition whitespace-nowrap"
            >
              {dict.nav.viewDemo}
            </Link>
            <Link
              href="/login"
              className="hidden sm:inline-flex text-sm font-medium text-charcoal-700 hover:text-charcoal-900 px-3 py-1.5 transition whitespace-nowrap"
            >
              {dict.nav.login}
            </Link>
            <Link
              href="/cadastro"
              className="hidden sm:inline-flex btn btn-sm btn-primary shrink-0"
            >
              <span>{dict.nav.createShower}</span>
              <ArrowRight className="w-4 h-4 text-white/90" aria-hidden="true" />
            </Link>
            <LanguageSwitcher size="sm" />
            <ThemeToggle size="sm" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={dict.nav.ariaLabel}
              aria-expanded={mobileMenuOpen}
              className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-warm-border/80 bg-white/80 text-charcoal-700 hover:bg-cream-100 transition shrink-0"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </nav>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-warm-border/50 bg-cream-50/95 backdrop-blur-md px-4 py-3 space-y-2">
            <div className="grid grid-cols-2 gap-2 text-center">
              <Link
                href="/demo"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-secondary"
              >
                {dict.nav.viewDemo}
              </Link>
              <Link
                href="#taxas"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-secondary"
              >
                {dict.nav.fees}
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-secondary"
              >
                {dict.nav.login}
              </Link>
              <Link
                href="/cadastro"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-primary"
              >
                <span>{dict.nav.createShower}</span>
                <ArrowRight className="w-4 h-4 text-white/90" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 1. HERO ACONCHEGANTE */}
        <section className="relative pt-10 sm:pt-16 pb-20 sm:pb-28 px-4 sm:px-6 bg-cream-50 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-gradient-to-tr from-dusty-rose-light/60 via-butter-light/40 to-dusty-blue-light/50 dark:from-dusty-rose/10 dark:via-transparent dark:to-dusty-blue/10 blur-3xl opacity-80 dark:opacity-30"
          />

          <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <h1 className="t-display mb-6">
                {dict.hero.titlePrefix}{' '}
                <span className="italic text-terracotta marker-highlight">{dict.hero.titleHighlight}</span>
              </h1>

              <p className="t-lead max-w-xl mx-auto lg:mx-0 mb-8">
                {dict.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
                <Link
                  href="/cadastro"
                  className="w-full sm:w-auto btn btn-lg btn-primary group"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>

                <Link
                  href="/demo"
                  className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-charcoal-700 dark:text-stone-200 hover:text-terracotta dark:hover:text-[#E3A088] transition group"
                >
                  <span>{dict.hero.secondaryCta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3">
                {dict.hero.pills.map((pill) => (
                  <div key={pill} className="flex items-center gap-2 text-xs sm:text-sm text-charcoal-600 dark:text-stone-300">
                    <span className="w-5 h-5 rounded-full bg-sage-light text-sage flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{pill}</span>
                  </div>
                ))}
              </div>
            </div>

            <HeroPreviewCard />
          </div>
        </section>

        {/* 2. CALCULADORA INTERATIVA DE FRALDAS */}
        <section id="calculadora" className="py-16 sm:py-22 px-4 sm:px-6 bg-cream-50 scroll-mt-20">
          <DiaperCalculator />
        </section>

        {/* 3. COMO FUNCIONA EM 3 PASSOS (ABERTO NO FUNDO CREME, SEM CAIXAS) */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-16">
              <span className="t-hand block mb-1.5">
                {dict.steps.eyebrow}
              </span>
              <h2 className="t-h2">
                {dict.steps.title}
              </h2>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-center">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-7 left-[18%] right-[18%] border-t-2 border-dashed border-terracotta/25 pointer-events-none"
              />

              <div className="relative z-10 flex flex-col items-center">
                <span className="w-14 h-14 rounded-2xl bg-dusty-rose-light text-dusty-rose -rotate-3 flex items-center justify-center polaroid-shadow mb-6">
                  <Gift className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="t-h3 mb-2.5">
                  {dict.steps.cards[0].title}
                </h3>
                <p className="t-body max-w-xs">
                  {dict.steps.cards[0].description}
                </p>
                <span className="mt-3 text-xs font-medium text-charcoal-500 dark:text-stone-400">
                  {dict.steps.cards[0].footer}
                </span>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <span className="w-14 h-14 rounded-2xl bg-dusty-blue-light text-dusty-blue rotate-3 flex items-center justify-center polaroid-shadow mb-6">
                  <Share2 className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="t-h3 mb-2.5">
                  {dict.steps.cards[1].title}
                </h3>
                <p className="t-body max-w-xs">
                  {dict.steps.cards[1].description}
                </p>
                <span className="mt-3 text-xs font-medium text-dusty-blue">
                  {dict.steps.cards[1].footer}
                </span>
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <span className="w-14 h-14 rounded-2xl bg-butter-light text-amber-700 dark:text-amber-300 -rotate-2 flex items-center justify-center polaroid-shadow mb-6">
                  <QrCode className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="t-h3 mb-2.5">
                  {dict.steps.cards[2].title}
                </h3>
                <p className="t-body max-w-xs">
                  {dict.steps.cards[2].description}
                </p>
                <div className="mt-3 inline-flex items-center gap-2">
                  <MercadoPagoLogo size="xs" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. POR QUE ONLINE + RECURSOS (FAIXA ROSA-CHÁ SUAVE, CARDS SEM BORDAS DURAS) */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 bg-nursery-blush">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="t-hand block mb-1.5">
                {dict.pillars.eyebrow}
              </span>
              <h2 className="t-h2">
                {dict.pillars.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Vitrine de Fraldas */}
              <div className="rounded-3xl bg-white dark:bg-[#1E1A18] polaroid-shadow p-7 flex flex-col justify-between">
                <div>
                  <h3 className="t-h3 mb-2.5">
                    {dict.pillars.card1.title}
                  </h3>
                  <p className="t-body mb-6">
                    {dict.pillars.card1.description}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {dict.pillars.card1.samples.map((sample) => (
                    <div
                      key={sample.title}
                      className="bg-cream-50 dark:bg-[#26211E] rounded-2xl p-2.5 text-center"
                    >
                      <span className="block text-xs font-medium text-charcoal-800 dark:text-stone-200 leading-snug">
                        {sample.title}
                      </span>
                      <span className="block text-xs text-terracotta font-semibold tabular-nums mt-0.5">
                        {sample.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bolão Menino ou Menina */}
              <div className="rounded-3xl bg-white dark:bg-[#1E1A18] polaroid-shadow p-7 flex flex-col justify-between">
                <div>
                  <h3 className="t-h3 mb-2.5">
                    {dict.pillars.card2.title}
                  </h3>
                  <p className="t-body mb-6">
                    {dict.pillars.card2.description}
                  </p>
                </div>

                <div className="bg-cream-50 dark:bg-[#26211E] rounded-2xl p-4">
                  <div className="flex justify-between text-xs font-semibold mb-2.5">
                    <span className="text-dusty-blue">{dict.pillars.card2.boyLabel}</span>
                    <span className="text-dusty-rose">{dict.pillars.card2.girlLabel}</span>
                  </div>
                  <div className="h-2.5 rounded-full overflow-hidden flex bg-cream-200 dark:bg-[#332C28]">
                    <div className="w-[58%] bg-dusty-blue" />
                    <div className="w-[42%] bg-dusty-rose" />
                  </div>
                </div>
              </div>

              {/* Mural de Recados em formato bilhete afetivo */}
              <div className="rounded-3xl bg-white dark:bg-[#1E1A18] polaroid-shadow p-7 flex flex-col justify-between">
                <div>
                  <h3 className="t-h3 mb-2.5">
                    {dict.pillars.card3.title}
                  </h3>
                  <p className="t-body mb-6">
                    {dict.pillars.card3.description}
                  </p>
                </div>

                <div className="bg-cream-50 dark:bg-[#26211E] rounded-2xl p-4">
                  <p className="text-sm text-charcoal-700 dark:text-stone-200 italic leading-relaxed mb-3">
                    &ldquo;{dict.pillars.card3.quote}&rdquo;
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-hand text-xl text-dusty-rose font-semibold">
                      <Heart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {dict.pillars.card3.author}
                    </span>
                    <span className="t-caption">{dict.pillars.card3.badge}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Antes vs Depois suave */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-white/70 dark:bg-[#181416] p-7">
                <span className="t-caption font-semibold block mb-2">
                  {dict.contrast.traditional.badge}
                </span>
                <h3 className="t-h3 mb-4">
                  {dict.contrast.traditional.title}
                </h3>
                <ul className="space-y-3 text-sm text-charcoal-600 dark:text-stone-300">
                  {dict.contrast.traditional.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-stone-200/80 dark:bg-stone-800 text-charcoal-600 dark:text-stone-400 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-white dark:bg-[#1E1A18] polaroid-shadow p-7">
                <span className="text-xs text-terracotta font-semibold block mb-2">
                  {dict.contrast.online.badge}
                </span>
                <h3 className="t-h3 mb-4">
                  {dict.contrast.online.title}
                </h3>
                <ul className="space-y-3 text-sm text-charcoal-800 dark:text-stone-100">
                  {dict.contrast.online.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-sage-light text-sage flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CHÁ RIFA — FAIXA AMEIXA ACONCHEGANTE COM BILHETE */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 bg-nursery-plum baby-dots text-white overflow-hidden">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="font-hand text-2xl sm:text-3xl text-[#F3D37A] font-semibold block mb-2">
                {dict.pillars.cardRaffle.tag}
              </span>
              <h2 className="font-serif text-[1.75rem] sm:text-4xl leading-[1.15] tracking-[-0.02em] text-[#FAF8F5] mb-4">
                {dict.pillars.cardRaffle.title}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#F3DFE8] max-w-xl mx-auto lg:mx-0 mb-8">
                {dict.pillars.cardRaffle.description}
              </p>

              <Link
                href="/cadastro"
                className="inline-flex items-center justify-center gap-2 rounded-full h-12 px-7 text-sm sm:text-base font-semibold bg-[#F3D37A] text-[#2D1B25] hover:bg-[#f7df96] transition shadow-elevated group"
              >
                <span>{dict.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 text-[#2D1B25] group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md rounded-3xl bg-[#FCF8F2] text-[#3F2836] p-6 sm:p-7 polaroid-shadow rotate-2 hover:rotate-0 transition-transform duration-500">
                {/* Recortes de bilhete nas laterais */}
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-[#3F2836] dark:bg-[#261820] absolute -left-2.5 top-1/2 -translate-y-1/2"
                />
                <span
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-[#3F2836] dark:bg-[#261820] absolute -right-2.5 top-1/2 -translate-y-1/2"
                />

                <div className="flex items-center justify-between gap-3 pb-4 border-b border-dashed border-[#3F2836]/20">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-2xl bg-[#FDF4D7] text-[#A8563C] flex items-center justify-center shrink-0">
                      <Ticket className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-hand text-2xl font-semibold text-[#A8563C]">
                      {dict.heroPreview.handNote}
                    </span>
                  </div>
                  <span className="-rotate-2 px-3.5 py-1 rounded-full bg-[#A8563C] text-white text-xs font-semibold tabular-nums shadow-subtle shrink-0">
                    {dict.pillars.cardRaffle.ticketSample}
                  </span>
                </div>

                <div className="pt-4">
                  <p className="font-sans text-base sm:text-lg font-semibold text-[#2B1B24]">
                    {dict.pillars.cardRaffle.prizeLabel}
                  </p>
                  <p className="text-sm text-[#6B505E] mt-1 leading-relaxed">
                    {dict.pillars.cardRaffle.prizeHint}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. TAXAS TRANSPARENTES & SEGURANÇA MERCADO PAGO — UM CARD AMPLO E SERENO */}
        <section id="taxas" className="py-20 sm:py-24 px-4 sm:px-6 bg-cream-50 scroll-mt-20">
          <div className="max-w-5xl mx-auto">
            <div className="rounded-3xl bg-white dark:bg-[#1E1A18] polaroid-shadow p-7 sm:p-12">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="t-hand block mb-1.5">
                  {dict.fees.eyebrow}
                </span>
                <h2 className="t-h2 mb-4">
                  <span className="marker-highlight">{dict.fees.freeCard.price}</span>{' '}
                  {dict.fees.title}
                </h2>
                <p className="t-lead">
                  {dict.fees.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Opção recomendada: repassar ao convidado */}
                <div className="rounded-2xl bg-nursery-blush p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs text-terracotta font-semibold">
                        {dict.fees.guestCard.badge}
                      </span>
                      <span className="badge bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                        {dict.fees.guestCard.recommended}
                      </span>
                    </div>
                    <h3 className="t-h3 mb-2">
                      {dict.fees.guestCard.title}
                    </h3>
                    <p className="t-body mb-5">
                      {dict.fees.guestCard.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="rounded-xl bg-white/90 dark:bg-[#1E1A18] p-3.5">
                      <span className="t-caption font-semibold block mb-0.5">
                        {dict.fees.guestCard.pixLabel}
                      </span>
                      <span className="text-charcoal-800 dark:text-stone-200 block">
                        {dict.fees.guestCard.pixTextBefore} <strong>{dict.fees.guestCard.pixPaid}</strong> {dict.fees.guestCard.pixTextMid}{' '}
                        <strong>{dict.fees.guestCard.pixReceived}</strong>
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/90 dark:bg-[#1E1A18] p-3.5">
                      <span className="t-caption font-semibold block mb-0.5">
                        {dict.fees.guestCard.cardLabel}
                      </span>
                      <span className="text-charcoal-800 dark:text-stone-200 block">
                        {dict.fees.guestCard.cardTextBefore} <strong>{dict.fees.guestCard.cardPaid}</strong> {dict.fees.guestCard.cardTextMid}{' '}
                        <strong>{dict.fees.guestCard.cardReceived}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Opcional: pais assumem */}
                <div className="rounded-2xl bg-cream-50 dark:bg-[#26211E] p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <span className="inline-block t-caption font-semibold mb-3">
                      {dict.fees.parentsCard.badge}
                    </span>
                    <h3 className="t-h3 mb-2">
                      {dict.fees.parentsCard.title}
                    </h3>
                    <p className="t-body mb-5">
                      {dict.fees.parentsCard.description}
                    </p>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="rounded-xl bg-white dark:bg-[#1E1A18] p-3.5">
                      <span className="t-caption font-semibold block mb-0.5">
                        {dict.fees.parentsCard.pixLabel}
                      </span>
                      <span className="text-charcoal-800 dark:text-stone-200 block">
                        {dict.fees.parentsCard.pixPrefix} <strong>{dict.fees.parentsCard.pixNet}</strong>
                      </span>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-[#1E1A18] p-3.5">
                      <span className="t-caption font-semibold block mb-0.5">
                        {dict.fees.parentsCard.cardLabel}
                      </span>
                      <span className="text-charcoal-800 dark:text-stone-200 block">
                        {dict.fees.parentsCard.cardPrefix} <strong>{dict.fees.parentsCard.cardNet}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Barra integrada de confiança Mercado Pago */}
              <div className="pt-6 border-t border-warm-border/60 dark:border-[#332C28] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {dict.security.title}
                  </span>
                  <MercadoPagoLogo size="sm" />
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-charcoal-600 dark:text-stone-300">
                  {dict.security.checks.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sage shrink-0" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-center t-caption">
                {dict.fees.footnote}
              </p>
            </div>
          </div>
        </section>

        {/* 7. PRÉ-RODAPÉ GRADIENTE SUAVE: CTA FINAL + DÚVIDAS FREQUENTES */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 bg-nursery-gradient">
          <div className="max-w-3xl mx-auto text-center">
            <span className="t-hand block mb-2">
              {dict.ctaFinal.badge}
            </span>
            <h2 className="t-h2 sm:text-5xl mb-4">
              {dict.ctaFinal.title}
            </h2>
            <p className="t-lead max-w-xl mx-auto mb-8">
              {dict.ctaFinal.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link
                href="/cadastro"
                className="w-full sm:w-auto btn btn-lg btn-primary group"
              >
                <span>{dict.ctaFinal.primary}</span>
                <ArrowRight className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-charcoal-700 dark:text-stone-200 hover:text-terracotta dark:hover:text-[#E3A088] transition group"
              >
                <span>{dict.ctaFinal.secondary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="max-w-3xl mx-auto mt-20">
            <div className="text-center mb-10">
              <span className="t-hand block mb-1.5">
                {dict.faq.eyebrow}
              </span>
              <h2 className="t-h2">
                {dict.faq.title}
              </h2>
            </div>

            <FaqAccordion items={dict.faq.items} />
          </div>
        </section>
      </main>

      {/* 8. RODAPÉ ACONCHEGANTE AMEIXA */}
      <footer className="py-12 px-6 bg-nursery-plum text-[#F3DFE8] text-xs font-sans">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-2 text-center md:text-left">
            <span className="font-serif font-semibold text-sm tracking-[-0.02em] text-[#FAF8F5] whitespace-nowrap">
              Fralda <span className="text-[#F3D37A]">Online</span>
            </span>
            <span className="text-[#F3DFE8]/60 hidden sm:inline" aria-hidden="true">·</span>
            <span>{dict.footer.tagline}</span>
            <span className="text-[#F3DFE8]/60 hidden sm:inline" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span>{dict.footer.paymentsVia}</span>
              <span className="inline-flex items-center bg-[#FAF8F5] px-2 py-0.5 rounded-md">
                <MercadoPagoLogo size="xs" className="dark:!bg-transparent dark:!p-0" />
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[#F3DFE8] text-xs shrink-0">
            <a href="mailto:suporte@fralda.online" className="hover:text-white transition-colors whitespace-nowrap">
              {dict.footer.support}
            </a>
            <span className="text-[#F3DFE8]/60" aria-hidden="true">·</span>
            <Link href="/termos" className="hover:text-white transition-colors whitespace-nowrap">
              {dict.footer.terms}
            </Link>
            <span className="text-[#F3DFE8]/60" aria-hidden="true">·</span>
            <Link href="/privacidade" className="hover:text-white transition-colors whitespace-nowrap">
              {dict.footer.privacy}
            </Link>
            <span className="text-[#F3DFE8]/60" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
