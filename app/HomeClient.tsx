'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Check,
  Gift,
  Heart,
  Menu,
  MessageSquareHeart,
  ShieldCheck,
  Ticket,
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

type FeatureTab = 'catalog' | 'poll' | 'raffle' | 'guestbook';

export default function HomeClient() {
  const { locale } = useI18n();
  const dict = landingDict[locale];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState<FeatureTab>('catalog');
  const [feePayer, setFeePayer] = useState<'guest' | 'parents'>('guest');

  const featureItems: Array<{
    id: FeatureTab;
    label: string;
    tag: string;
    icon: typeof Gift;
  }> = [
    { id: 'catalog', label: dict.pillars.tabs[0], tag: dict.pillars.card1.tag, icon: Gift },
    { id: 'poll', label: dict.pillars.tabs[1], tag: dict.pillars.card2.tag, icon: BarChart3 },
    { id: 'raffle', label: dict.pillars.tabs[2], tag: dict.pillars.cardRaffle.tag, icon: Ticket },
    {
      id: 'guestbook',
      label: dict.pillars.tabs[3],
      tag: dict.pillars.card3.tag,
      icon: MessageSquareHeart,
    },
  ];

  return (
    <div className="min-h-screen bg-cream-50 text-charcoal-900 overflow-x-hidden">
      {/* Navegação principal */}
      <header className="sticky top-0 z-40 bg-cream-50/90 backdrop-blur-md border-b border-warm-border/60">
        <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
          <Link href="/" className="group shrink-0">
            <BrandLogo size="sm" showTagline={false} className="sm:hidden" />
            <BrandLogo size="md" className="hidden sm:inline-flex" />
          </Link>

          <nav
            className="flex items-center gap-1.5 sm:gap-2.5 shrink-0"
            aria-label={dict.nav.ariaLabel}
          >
            <Link
              href="#como-funciona"
              className="hidden lg:inline-flex text-sm font-medium text-charcoal-600 hover:text-charcoal-900 px-2.5 py-2 transition whitespace-nowrap"
            >
              {dict.nav.howItWorks}
            </Link>
            <Link
              href="#planejador"
              className="hidden lg:inline-flex text-sm font-medium text-charcoal-600 hover:text-charcoal-900 px-2.5 py-2 transition whitespace-nowrap"
            >
              {dict.nav.planner}
            </Link>
            <Link
              href="#taxas"
              className="hidden md:inline-flex text-sm font-medium text-charcoal-600 hover:text-charcoal-900 px-2.5 py-2 transition whitespace-nowrap"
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
            <div className="grid grid-cols-3 gap-2 text-center">
              <Link
                href="#como-funciona"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-secondary text-xs px-2"
              >
                {dict.nav.howItWorks}
              </Link>
              <Link
                href="#planejador"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-secondary text-xs px-2"
              >
                {dict.nav.planner}
              </Link>
              <Link
                href="#taxas"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-secondary text-xs px-2"
              >
                {dict.nav.fees}
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Link
                href="/demo"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-secondary text-xs px-2"
              >
                {dict.nav.viewDemo}
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-secondary text-xs px-2"
              >
                {dict.nav.login}
              </Link>
              <Link
                href="/cadastro"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-sm btn-primary text-xs px-2"
              >
                <span>{dict.nav.createShower}</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 1. HERO EDITORIAL */}
        <section className="pt-12 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <h1 className="t-display mb-6">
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

              <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3">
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

        {/* 2. TOUR INTERATIVO DE RECURSOS + COMPARAÇÃO PRÁTICA */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-cream-100 border-y border-warm-border/70">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2.5">
                {dict.pillars.eyebrow}
              </span>
              <h2 className="t-h2 mb-3">{dict.pillars.title}</h2>
              <p className="t-lead">{dict.pillars.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Abas verticais */}
              <div
                className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
                role="tablist"
                aria-label={dict.pillars.eyebrow}
              >
                {featureItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeFeature === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFeature(item.id)}
                      className={`text-left rounded-2xl border p-4 transition flex items-center gap-3.5 cursor-pointer ${
                        active
                          ? 'bg-white border-terracotta/50 shadow-card'
                          : 'bg-white/60 border-warm-border/70 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition ${
                          active
                            ? 'bg-terracotta text-white'
                            : 'bg-cream-100 text-charcoal-600'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-500 truncate">
                          {item.tag}
                        </span>
                        <span className="block text-sm sm:text-base font-semibold text-charcoal-900 truncate">
                          {item.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Painel do recurso selecionado */}
              <div
                role="tabpanel"
                className="lg:col-span-7 rounded-3xl bg-white border border-warm-border shadow-card p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                {activeFeature === 'catalog' && (
                  <>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-terracotta block mb-2">
                        {dict.pillars.card1.tag}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-charcoal-900 mb-3">
                        {dict.pillars.card1.title}
                      </h3>
                      <p className="t-body">{dict.pillars.card1.description}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {dict.pillars.card1.samples.map((sample) => (
                        <div
                          key={sample.title}
                          className="rounded-2xl bg-cream-50 border border-warm-border/80 p-4 text-center"
                        >
                          <span className="block text-sm font-medium text-charcoal-800">
                            {sample.title}
                          </span>
                          <span className="block text-lg font-serif font-semibold text-terracotta tabular-nums mt-1">
                            {sample.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {activeFeature === 'poll' && (
                  <>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-terracotta block mb-2">
                        {dict.pillars.card2.tag}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-charcoal-900 mb-3">
                        {dict.pillars.card2.title}
                      </h3>
                      <p className="t-body">{dict.pillars.card2.description}</p>
                    </div>

                    <div className="rounded-2xl bg-cream-50 border border-warm-border/80 p-5">
                      <div className="flex justify-between text-sm font-semibold mb-3">
                        <span className="text-dusty-blue">{dict.pillars.card2.boyLabel}</span>
                        <span className="text-dusty-rose">{dict.pillars.card2.girlLabel}</span>
                      </div>
                      <div className="h-3 rounded-full overflow-hidden flex bg-cream-200">
                        <div className="w-[58%] bg-dusty-blue" />
                        <div className="w-[42%] bg-dusty-rose" />
                      </div>
                      <p className="mt-3 text-xs text-charcoal-500">{dict.pillars.card2.liveNote}</p>
                    </div>
                  </>
                )}

                {activeFeature === 'raffle' && (
                  <>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-terracotta block mb-2">
                        {dict.pillars.cardRaffle.tag}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-charcoal-900 mb-3">
                        {dict.pillars.cardRaffle.title}
                      </h3>
                      <p className="t-body">{dict.pillars.cardRaffle.description}</p>
                    </div>

                    <div className="rounded-2xl bg-cream-50 border border-dashed border-terracotta/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <span className="w-10 h-10 rounded-xl bg-butter-light text-amber-800 flex items-center justify-center shrink-0">
                          <Ticket className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-charcoal-900">
                            {dict.pillars.cardRaffle.prizeLabel}
                          </p>
                          <p className="text-xs text-charcoal-500 mt-0.5">
                            {dict.pillars.cardRaffle.prizeHint}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-terracotta text-white text-xs font-semibold tabular-nums shrink-0">
                        {dict.pillars.cardRaffle.ticketSample}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal-500">{dict.pillars.cardRaffle.drawNote}</p>
                  </>
                )}

                {activeFeature === 'guestbook' && (
                  <>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-terracotta block mb-2">
                        {dict.pillars.card3.tag}
                      </span>
                      <h3 className="font-serif text-2xl font-semibold text-charcoal-900 mb-3">
                        {dict.pillars.card3.title}
                      </h3>
                      <p className="t-body">{dict.pillars.card3.description}</p>
                    </div>

                    <div className="rounded-2xl bg-cream-50 border border-warm-border/80 p-5">
                      <p className="text-sm sm:text-base text-charcoal-800 italic leading-relaxed mb-3">
                        &ldquo;{dict.pillars.card3.quote}&rdquo;
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-hand text-2xl text-dusty-rose font-semibold">
                          <Heart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {dict.pillars.card3.author}
                        </span>
                        <span className="t-caption">{dict.pillars.card3.badge}</span>
                      </div>
                    </div>
                    <p className="text-xs text-charcoal-500">{dict.pillars.card3.exportNote}</p>
                  </>
                )}
              </div>
            </div>

            {/* Comparação direta tradicional vs online */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl bg-white/75 border border-warm-border p-6 sm:p-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block mb-2">
                  {dict.contrast.traditional.badge}
                </span>
                <h3 className="t-h3 mb-4">{dict.contrast.traditional.title}</h3>
                <ul className="space-y-3 text-sm text-charcoal-600">
                  {dict.contrast.traditional.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-stone-200/80 text-charcoal-600 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl bg-white border border-warm-border shadow-card p-6 sm:p-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-terracotta block mb-2">
                  {dict.contrast.online.badge}
                </span>
                <h3 className="t-h3 mb-4">{dict.contrast.online.title}</h3>
                <ul className="space-y-3 text-sm text-charcoal-800">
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

        {/* 3. PLANEJADOR DE ESTOQUE POR TAMANHO */}
        <section id="planejador" className="py-16 sm:py-24 px-4 sm:px-6 bg-cream-50 scroll-mt-20">
          <DiaperCalculator />
        </section>

        {/* 4. COMO FUNCIONA (TIMELINE EDITORIAL) */}
        <section
          id="como-funciona"
          className="py-16 sm:py-24 px-4 sm:px-6 bg-cream-100 border-y border-warm-border/70 scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="max-w-xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2.5">
                {dict.steps.eyebrow}
              </span>
              <h2 className="t-h2">{dict.steps.title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {dict.steps.cards.map((card, idx) => (
                <div
                  key={card.step}
                  className="pt-6 border-t-2 border-warm-border flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-serif text-3xl font-semibold text-terracotta tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">
                        {card.step}
                      </span>
                    </div>
                    <h3 className="t-h3 mb-2">{card.title}</h3>
                    <p className="t-body">{card.description}</p>
                  </div>

                  {idx === 2 ? (
                    <div className="pt-2">
                      <MercadoPagoLogo size="xs" />
                    </div>
                  ) : (
                    <span className="text-xs font-medium text-charcoal-500 pt-2">
                      {card.footer}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TAXAS TRANSPARENTES & SEGURANÇA MERCADO PAGO */}
        <section id="taxas" className="py-16 sm:py-24 px-4 sm:px-6 bg-cream-50 scroll-mt-20">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream-100 border border-warm-border text-xs font-semibold text-terracotta mb-4">
                  <span>{dict.fees.freeCard.price}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dict.fees.freeCard.priceTag}</span>
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-500 block mb-2">
                  {dict.fees.eyebrow}
                </span>
                <h2 className="t-h2 mb-3">{dict.fees.title}</h2>
                <p className="t-lead">{dict.fees.subtitle}</p>
              </div>

              <div className="rounded-2xl bg-white border border-warm-border p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    {dict.security.title}
                  </span>
                  <MercadoPagoLogo size="xs" />
                </div>

                <p className="t-body">{dict.security.leftBody}</p>

                <ul className="space-y-2 text-xs sm:text-sm text-charcoal-700">
                  {dict.security.checks.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-sage shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Simulador interativo de quem assume a taxa */}
            <div className="lg:col-span-6 rounded-3xl bg-white border border-warm-border shadow-card p-6 sm:p-8">
              <div
                className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-cream-100 border border-warm-border/70 mb-6"
                role="tablist"
                aria-label={dict.fees.eyebrow}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={feePayer === 'guest'}
                  onClick={() => setFeePayer('guest')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    feePayer === 'guest'
                      ? 'bg-white text-charcoal-900 shadow-subtle'
                      : 'text-charcoal-600 hover:text-charcoal-900'
                  }`}
                >
                  {dict.fees.toggleGuest}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={feePayer === 'parents'}
                  onClick={() => setFeePayer('parents')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    feePayer === 'parents'
                      ? 'bg-white text-charcoal-900 shadow-subtle'
                      : 'text-charcoal-600 hover:text-charcoal-900'
                  }`}
                >
                  {dict.fees.toggleParents}
                </button>
              </div>

              {feePayer === 'guest' ? (
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-terracotta">
                      {dict.fees.guestCard.badge}
                    </span>
                    <span className="badge bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                      {dict.fees.guestCard.recommended}
                    </span>
                  </div>
                  <h3 className="t-h3 mb-2">{dict.fees.guestCard.title}</h3>
                  <p className="t-body mb-5">{dict.fees.guestCard.description}</p>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-xl bg-cream-50 border border-warm-border/70 p-4">
                      <span className="t-caption font-semibold block mb-1">
                        {dict.fees.guestCard.pixLabel}
                      </span>
                      <span className="text-charcoal-800 block">
                        {dict.fees.guestCard.pixTextBefore}{' '}
                        <strong>{dict.fees.guestCard.pixPaid}</strong>{' '}
                        {dict.fees.guestCard.pixTextMid}{' '}
                        <strong>{dict.fees.guestCard.pixReceived}</strong>
                      </span>
                    </div>
                    <div className="rounded-xl bg-cream-50 border border-warm-border/70 p-4">
                      <span className="t-caption font-semibold block mb-1">
                        {dict.fees.guestCard.cardLabel}
                      </span>
                      <span className="text-charcoal-800 block">
                        {dict.fees.guestCard.cardTextBefore}{' '}
                        <strong>{dict.fees.guestCard.cardPaid}</strong>{' '}
                        {dict.fees.guestCard.cardTextMid}{' '}
                        <strong>{dict.fees.guestCard.cardReceived}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <span className="text-xs font-semibold text-charcoal-500 block mb-2">
                    {dict.fees.parentsCard.badge}
                  </span>
                  <h3 className="t-h3 mb-2">{dict.fees.parentsCard.title}</h3>
                  <p className="t-body mb-5">{dict.fees.parentsCard.description}</p>

                  <div className="space-y-3 text-sm">
                    <div className="rounded-xl bg-cream-50 border border-warm-border/70 p-4">
                      <span className="t-caption font-semibold block mb-1">
                        {dict.fees.parentsCard.pixLabel}
                      </span>
                      <span className="text-charcoal-800 block">
                        {dict.fees.parentsCard.pixPrefix}{' '}
                        <strong>{dict.fees.parentsCard.pixNet}</strong>
                      </span>
                    </div>
                    <div className="rounded-xl bg-cream-50 border border-warm-border/70 p-4">
                      <span className="t-caption font-semibold block mb-1">
                        {dict.fees.parentsCard.cardLabel}
                      </span>
                      <span className="text-charcoal-800 block">
                        {dict.fees.parentsCard.cardPrefix}{' '}
                        <strong>{dict.fees.parentsCard.cardNet}</strong>
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <p className="mt-5 t-caption">{dict.fees.footnote}</p>
            </div>
          </div>
        </section>

        {/* 6. PERGUNTAS FREQUENTES (2 COLUNAS) */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-cream-100 border-t border-warm-border/70">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2.5">
                {dict.faq.eyebrow}
              </span>
              <h2 className="t-h2 mb-3">{dict.faq.title}</h2>
              <p className="t-body">{dict.faq.contactNote}</p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={dict.faq.items} />
            </div>
          </div>
        </section>

        {/* 7. CTA FINAL EDITORIAL */}
        <section className="py-16 sm:py-20 px-4 sm:px-6 bg-cream-50">
          <div className="max-w-5xl mx-auto rounded-3xl bg-charcoal-900 border border-warm-border/20 text-white p-8 sm:p-14 text-center shadow-card">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E3A088] block mb-3">
              {dict.ctaFinal.badge}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-white max-w-2xl mx-auto mb-4">
              {dict.ctaFinal.title}
            </h2>
            <p className="text-base sm:text-lg text-stone-300 max-w-xl mx-auto mb-8">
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

      {/* 8. RODAPÉ LIMPO */}
      <footer className="py-10 px-6 bg-cream-100 border-t border-warm-border text-xs text-charcoal-600 font-sans">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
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
      </footer>
    </div>
  );
}
