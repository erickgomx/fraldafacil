'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Gift,
  Heart,
  Menu,
  ShieldCheck,
  Ticket,
  X,
} from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import MercadoPagoLogo from '@/components/MercadoPagoLogo';
import HeroPreviewCard from '@/components/HeroPreviewCard';
import PanelPreviewShowcase from '@/components/PanelPreviewShowcase';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

const DiaperCalculator = dynamic(() => import('@/components/DiaperCalculator'));
const FaqAccordion = dynamic(() => import('@/components/FaqAccordion'));

export default function HomeClient() {
  const { locale } = useI18n();
  const dict = landingDict[locale];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cream-50 text-charcoal-900 overflow-x-hidden">
      {/* Navegação leve */}
      <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-warm-border/60">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
          <Link href="/" className="group shrink-0">
            <BrandLogo size="sm" showTagline={false} className="sm:hidden" />
            <BrandLogo size="md" className="hidden sm:inline-flex" />
          </Link>

          <nav
            className="flex items-center gap-1.5 sm:gap-3 shrink-0"
            aria-label={dict.nav.ariaLabel}
          >
            <Link
              href="#taxas"
              className="hidden lg:inline-flex text-sm font-medium text-charcoal-600 hover:text-charcoal-900 px-2.5 py-2 transition whitespace-nowrap"
            >
              {dict.nav.fees}
            </Link>
            <Link
              href="/demo"
              className="hidden md:inline-flex text-sm font-medium text-charcoal-600 hover:text-charcoal-900 px-2.5 py-2 transition whitespace-nowrap"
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
          <div className="sm:hidden border-t border-warm-border/60 bg-cream-50/95 backdrop-blur-md px-4 py-3 space-y-2">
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
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 1. HERO DIRETO E DELICADO */}
        <section className="pt-10 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="font-hand text-2xl sm:text-[1.75rem] text-terracotta font-semibold block mb-2.5">
                {dict.hero.handNote}
              </span>

              <h1 className="t-display mb-5">
                {dict.hero.titlePrefix}{' '}
                <span className="italic text-terracotta">{dict.hero.titleHighlight}</span>
              </h1>

              <p className="t-lead max-w-xl mx-auto lg:mx-0 mb-8">{dict.hero.subtitle}</p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-6">
                <Link
                  href="/cadastro"
                  className="w-full sm:w-auto btn btn-lg btn-primary group"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <ArrowRight
                    className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/demo"
                  className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-charcoal-700 hover:text-terracotta transition group"
                >
                  <span>{dict.hero.secondaryCta}</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5">
                {dict.hero.pills.map((pill) => (
                  <div
                    key={pill}
                    className="flex items-center gap-2 text-xs sm:text-sm text-charcoal-600"
                  >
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

        {/* 2. COMO FUNCIONA EM 3 PASSOS */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-cream-100 border-y border-warm-border/70">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
                {dict.steps.eyebrow}
              </span>
              <h2 className="t-h2">{dict.steps.title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {dict.steps.cards.map((card, idx) => (
                <div
                  key={card.step}
                  className="pt-5 border-t-2 border-warm-border flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="font-serif text-3xl font-semibold text-terracotta tabular-nums block mb-3">
                      {card.step}
                    </span>
                    <h3 className="t-h3 mb-1.5">{card.title}</h3>
                    <p className="t-body">{card.description}</p>
                  </div>

                  {idx === 2 && (
                    <div className="pt-1">
                      <MercadoPagoLogo size="xs" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2.5. POR DENTRO DO PAINEL */}
        <PanelPreviewShowcase />

        {/* 3. O QUE VEM NA PÁGINA (GRADE ABERTA 2x2 SEM ABAS) */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
                {dict.pillars.eyebrow}
              </span>
              <h2 className="t-h2">{dict.pillars.title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Vitrine pronta */}
              <div className="rounded-3xl bg-white border border-warm-border shadow-subtle p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <Gift className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                    <h3 className="t-h3">{dict.pillars.card1.title}</h3>
                  </div>
                  <p className="t-body">{dict.pillars.card1.description}</p>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {dict.pillars.card1.samples.map((sample) => (
                    <div
                      key={sample.title}
                      className="rounded-2xl bg-cream-50 border border-warm-border/70 p-3 text-center"
                    >
                      <span className="block text-xs font-medium text-charcoal-800">
                        {sample.title}
                      </span>
                      <span className="block text-sm font-serif font-semibold text-terracotta tabular-nums mt-0.5">
                        {sample.price}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/cha-de-fraldas-online"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-terracotta hover:text-terracotta-dark transition group"
                >
                  <span>Saiba mais sobre chá de fraldas online</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>

              {/* Bolão Menino ou Menina */}
              <div className="rounded-3xl bg-white border border-warm-border shadow-subtle p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="t-h3 mb-2">{dict.pillars.card2.title}</h3>
                  <p className="t-body">{dict.pillars.card2.description}</p>
                </div>

                <div className="rounded-2xl bg-cream-50 border border-warm-border/70 p-4">
                  <div className="flex justify-between text-xs font-semibold mb-2.5">
                    <span className="text-dusty-blue">{dict.pillars.card2.boyLabel}</span>
                    <span className="text-dusty-rose">{dict.pillars.card2.girlLabel}</span>
                  </div>
                  <div className="h-2.5 rounded-full overflow-hidden flex bg-cream-200">
                    <div className="w-[58%] bg-dusty-blue" />
                    <div className="w-[42%] bg-dusty-rose" />
                  </div>
                </div>

                <Link
                  href="/cha-revelacao-online"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-terracotta hover:text-terracotta-dark transition group"
                >
                  <span>Conheça o chá revelação online</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>

              {/* Sorteio opcional */}
              <div className="rounded-3xl bg-white border border-warm-border shadow-subtle p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <Ticket className="w-4 h-4 text-terracotta shrink-0" aria-hidden="true" />
                    <h3 className="t-h3">{dict.pillars.cardRaffle.title}</h3>
                  </div>
                  <p className="t-body">{dict.pillars.cardRaffle.description}</p>
                </div>

                <div className="rounded-2xl bg-cream-50 border border-dashed border-terracotta/40 px-4 py-3.5 flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm font-semibold text-charcoal-800">
                    {dict.pillars.cardRaffle.prizeLabel}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-terracotta text-white text-xs font-semibold tabular-nums shrink-0">
                    {dict.pillars.cardRaffle.ticketSample}
                  </span>
                </div>

                <Link
                  href="/cha-rifa-online"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-terracotta hover:text-terracotta-dark transition group"
                >
                  <span>Veja como fazer chá rifa online</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>

              {/* Mural de recados com assinatura manuscrita */}
              <div className="rounded-3xl bg-white border border-warm-border shadow-subtle p-6 sm:p-7 flex flex-col justify-between gap-5">
                <div>
                  <h3 className="t-h3 mb-2">{dict.pillars.card3.title}</h3>
                  <p className="t-body">{dict.pillars.card3.description}</p>
                </div>

                <div className="rounded-2xl bg-cream-50 border border-warm-border/70 p-4 flex items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-charcoal-700 italic leading-relaxed">
                    &ldquo;{dict.pillars.card3.quote}&rdquo;
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-hand text-2xl text-dusty-rose font-semibold shrink-0">
                    <Heart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    {dict.pillars.card3.author}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PLANEJADOR SIMPLES EM 1 TOQUE */}
        <section
          id="planejador"
          className="py-16 sm:py-24 px-4 sm:px-6 bg-cream-100 border-y border-warm-border/70 scroll-mt-20"
        >
          <DiaperCalculator />
          <div className="mt-6 text-center">
            <Link
              href="/calculadora-de-fraldas"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark transition group"
            >
              <span>Abrir guia completo da calculadora de fraldas</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 5. TAXAS TRANSPARENTES */}
        <section id="taxas" className="py-16 sm:py-24 px-4 sm:px-6 bg-cream-50 scroll-mt-20">
          <div className="max-w-4xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-10">
              <div className="inline-flex items-baseline gap-2 px-4 py-1.5 rounded-full bg-cream-100 border border-warm-border mb-4">
                <span className="font-serif text-xl font-bold text-terracotta">
                  {dict.fees.freePrice}
                </span>
                <span className="text-xs font-semibold text-charcoal-700">
                  {dict.fees.freeLabel}
                </span>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
                {dict.fees.eyebrow}
              </span>
              <h2 className="t-h2 mb-2.5">{dict.fees.title}</h2>
              <p className="t-lead">{dict.fees.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-3xl bg-white border border-terracotta/35 shadow-card p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="t-h3">{dict.fees.guestTitle}</h3>
                  <span className="badge bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                    {dict.fees.guestBadge}
                  </span>
                </div>
                <p className="rounded-xl bg-cream-50 px-3.5 py-2.5 text-sm text-charcoal-800 tabular-nums">
                  {dict.fees.guestPix}
                </p>
                <p className="rounded-xl bg-cream-50 px-3.5 py-2.5 text-sm text-charcoal-800 tabular-nums">
                  {dict.fees.guestCard}
                </p>
              </div>

              <div className="rounded-3xl bg-white border border-warm-border shadow-subtle p-6 space-y-3">
                <h3 className="t-h3">{dict.fees.parentsTitle}</h3>
                <p className="rounded-xl bg-cream-50 px-3.5 py-2.5 text-sm text-charcoal-800 tabular-nums">
                  {dict.fees.parentsPix}
                </p>
                <p className="rounded-xl bg-cream-50 px-3.5 py-2.5 text-sm text-charcoal-800 tabular-nums">
                  {dict.fees.parentsCard}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-charcoal-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                {dict.fees.securityLine}
              </span>
              <MercadoPagoLogo size="xs" />
            </div>
            <p className="mt-2 text-center t-caption">{dict.fees.footnote}</p>
          </div>
        </section>

        {/* 6. DÚVIDAS FREQUENTES */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-cream-100 border-t border-warm-border/70">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
                {dict.faq.eyebrow}
              </span>
              <h2 className="t-h2">{dict.faq.title}</h2>
            </div>

            <FaqAccordion items={dict.faq.items} />
          </div>
        </section>

        {/* 7. CTA FINAL COM TOQUE MANUSCRITO */}
        <section className="py-14 sm:py-20 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-4xl mx-auto rounded-3xl bg-charcoal-900 border border-warm-border/20 text-white p-8 sm:p-12 text-center shadow-card">
            <span className="font-hand text-2xl sm:text-3xl text-[#F49D8B] font-semibold block mb-2">
              {dict.ctaFinal.handNote}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.12] tracking-[-0.02em] text-white max-w-xl mx-auto mb-3">
              {dict.ctaFinal.title}
            </h2>
            <p className="text-base text-stone-300 max-w-lg mx-auto mb-7">
              {dict.ctaFinal.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Link href="/cadastro" className="w-full sm:w-auto btn btn-lg btn-primary group">
                <span>{dict.ctaFinal.primary}</span>
                <ArrowRight
                  className="w-4 h-4 text-white/90 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-stone-200 hover:text-white transition group"
              >
                <span>{dict.ctaFinal.secondary}</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ MINIMALISTA */}
      <footer className="py-10 px-6 bg-cream-100 border-t border-warm-border text-xs text-charcoal-600 font-sans">
        <div className="max-w-6xl mx-auto space-y-5">
          <nav
            aria-label="Recursos e guias"
            className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 pb-4 border-b border-warm-border/60"
          >
            <Link
              href="/cha-de-fraldas-online"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Chá de Fraldas Online
            </Link>
            <Link
              href="/cha-revelacao-online"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Chá Revelação Online
            </Link>
            <Link
              href="/cha-rifa-online"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Chá Rifa Online
            </Link>
            <Link
              href="/calculadora-de-fraldas"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Calculadora de Fraldas
            </Link>
            <Link
              href="/demo"
              className="font-medium text-charcoal-700 hover:text-terracotta transition-colors"
            >
              Demonstração
            </Link>
          </nav>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-2 text-center md:text-left">
              <span className="font-serif font-semibold text-sm tracking-[-0.02em] text-charcoal-900 whitespace-nowrap">
                Fralda <span className="text-terracotta">Online</span>
              </span>
              <span className="text-charcoal-400 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span>{dict.footer.tagline}</span>
              <span className="text-charcoal-400 hidden sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span>{dict.footer.paymentsVia}</span>
                <MercadoPagoLogo size="xs" />
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 shrink-0">
              <a
                href="mailto:suporte@fralda.online"
                className="hover:text-charcoal-900 transition-colors whitespace-nowrap"
              >
                {dict.footer.support}
              </a>
              <span className="text-charcoal-400" aria-hidden="true">
                ·
              </span>
              <Link
                href="/termos"
                className="hover:text-charcoal-900 transition-colors whitespace-nowrap"
              >
                {dict.footer.terms}
              </Link>
              <span className="text-charcoal-400" aria-hidden="true">
                ·
              </span>
              <Link
                href="/privacidade"
                className="hover:text-charcoal-900 transition-colors whitespace-nowrap"
              >
                {dict.footer.privacy}
              </Link>
              <span className="text-charcoal-400" aria-hidden="true">
                ·
              </span>
              <span className="whitespace-nowrap">© {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
