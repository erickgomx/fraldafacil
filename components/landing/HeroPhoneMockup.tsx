'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Heart, RotateCcw, Signal, Wifi, X } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import {
  HandHeartDoodle,
  HandStarDoodle,
  RattleDoodle,
  SafetyPinDoodle,
} from './PlayfulDoodles';

interface MockupGiftItem {
  readonly id: string;
  readonly title: string;
  readonly price: number;
  readonly priceLabel: string;
  readonly image: string;
}

interface LiveToastItem {
  readonly title: string;
  readonly msg: string;
}

type PhoneTab = 'gifts' | 'poll';

const INITIAL_RAISED = 4120;
const GOAL_AMOUNT = 5500;

const BASE_GIFTS = [
  { id: 'fralda-g', price: 89.9, image: '/images/gifts/fralda-g.webp' },
  { id: 'lencos-umedecidos', price: 29.9, image: '/images/gifts/lencos-umedecidos.webp' },
  { id: 'hora-do-banho', price: 69.9, image: '/images/gifts/hora-do-banho.webp' },
] as const;

function formatBrlAmount(value: number, intlLocale: string): string {
  const roundedCents = Math.round(value * 100);
  const hasCents = roundedCents % 100 !== 0;
  const formatted = new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(roundedCents / 100);
  return `R$ ${formatted}`;
}

function StylizedPixQr({ ariaLabel }: { ariaLabel: string }) {
  return (
    <svg
      viewBox="0 0 84 84"
      className="w-24 h-24 mx-auto"
      role="img"
      aria-label={ariaLabel}
    >
      <rect x="0" y="0" width="84" height="84" rx="10" fill="#FFFFFF" />
      <rect x="7" y="7" width="22" height="22" rx="4" fill="none" stroke="#2B2630" strokeWidth="4" />
      <rect x="14" y="14" width="8" height="8" rx="1.5" fill="#2B2630" />
      <rect x="55" y="7" width="22" height="22" rx="4" fill="none" stroke="#2B2630" strokeWidth="4" />
      <rect x="62" y="14" width="8" height="8" rx="1.5" fill="#2B2630" />
      <rect x="7" y="55" width="22" height="22" rx="4" fill="none" stroke="#2B2630" strokeWidth="4" />
      <rect x="14" y="62" width="8" height="8" rx="1.5" fill="#2B2630" />
      <rect x="35" y="9" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="44" y="9" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="35" y="18" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="44" y="23" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="9" y="35" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="18" y="35" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="27" y="44" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="9" y="44" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="55" y="35" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="64" y="35" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="73" y="44" width="4" height="5" rx="1" fill="#2B2630" />
      <rect x="55" y="44" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="35" y="55" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="44" y="55" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="35" y="64" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="44" y="72" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="55" y="64" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="64" y="55" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="72" y="64" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="64" y="72" width="5" height="5" rx="1" fill="#2B2630" />
      <rect x="34" y="34" width="16" height="16" rx="4" fill="#FFF1ED" stroke="#E87A64" strokeWidth="1.5" />
      <path d="M42 37.5L46.5 42L42 46.5L37.5 42Z" fill="#E87A64" />
    </svg>
  );
}

/**
 * Mockup interativo de smartphone na Hero com suporte completo a PT/EN/ES.
 */
export function HeroPhoneMockup() {
  const { locale, intlLocale, t } = useI18n();
  const dict = landingDict[locale].home.phoneMockup;

  const [activeTab, setActiveTab] = useState<PhoneTab>('gifts');
  const [raisedAmount, setRaisedAmount] = useState(INITIAL_RAISED);
  const [simulatedCount, setSimulatedCount] = useState(0);
  const [lastSimulatedGift, setLastSimulatedGift] = useState<MockupGiftItem | null>(null);
  const [selectedGift, setSelectedGift] = useState<MockupGiftItem | null>(null);
  const [giftSent, setGiftSent] = useState(false);
  const [toastIndex, setToastIndex] = useState(0);
  const [isToastPaused, setIsToastPaused] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);

  const [userVote, setUserVote] = useState<'BOY' | 'GIRL' | null>(null);
  const [boyVotes, setBoyVotes] = useState(38);
  const [girlVotes, setGirlVotes] = useState(26);

  const confirmTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const gifts: readonly MockupGiftItem[] = useMemo(
    () =>
      BASE_GIFTS.map((base, idx) => ({
        id: base.id,
        title: dict.gifts[idx] ?? dict.gifts[0],
        price: base.price,
        priceLabel: formatBrlAmount(base.price, intlLocale),
        image: base.image,
      })),
    [dict.gifts, intlLocale]
  );

  const toasts: readonly LiveToastItem[] = useMemo(() => {
    if (!lastSimulatedGift) return dict.initialToasts;
    return [
      {
        title: t(dict.simulatedToastTitle, { title: lastSimulatedGift.title }),
        msg: t(dict.simulatedToastMsg, { price: lastSimulatedGift.priceLabel }),
      },
      ...dict.initialToasts.slice(0, 2),
    ];
  }, [dict.initialToasts, dict.simulatedToastMsg, dict.simulatedToastTitle, lastSimulatedGift, t]);

  useEffect(() => {
    if (isToastPaused || selectedGift !== null) return;

    const intervalId = setInterval(() => {
      setToastIndex((prev) => (prev + 1) % toasts.length);
    }, 4500);

    return () => clearInterval(intervalId);
  }, [isToastPaused, selectedGift, toasts.length]);

  useEffect(() => {
    return () => {
      if (confirmTimeoutRef.current) {
        clearTimeout(confirmTimeoutRef.current);
      }
    };
  }, []);

  const progressPercent = Math.floor((raisedAmount / GOAL_AMOUNT) * 100);
  const progressBarWidth = Math.min(100, (raisedAmount / GOAL_AMOUNT) * 100);
  const currentToast = toasts[toastIndex % toasts.length] ?? toasts[0];

  const totalVotes = boyVotes + girlVotes;
  const boyPct = Math.round((boyVotes / totalVotes) * 100);
  const girlPct = 100 - boyPct;

  const handleOpenGift = (gift: MockupGiftItem) => {
    if (confirmTimeoutRef.current) {
      clearTimeout(confirmTimeoutRef.current);
      confirmTimeoutRef.current = null;
    }
    setGiftSent(false);
    setSelectedGift(gift);
  };

  const handleCloseDrawer = () => {
    if (confirmTimeoutRef.current) {
      clearTimeout(confirmTimeoutRef.current);
      confirmTimeoutRef.current = null;
    }
    setSelectedGift(null);
    setGiftSent(false);
  };

  const handleSimulateGift = () => {
    if (!selectedGift || giftSent) return;

    const chosen = selectedGift;
    setRaisedAmount((prev) => Math.round((prev + chosen.price) * 100) / 100);
    setSimulatedCount((c) => c + 1);
    setLastSimulatedGift(chosen);
    setGiftSent(true);
    setToastIndex(0);

    confirmTimeoutRef.current = setTimeout(() => {
      setSelectedGift(null);
      setGiftSent(false);
      confirmTimeoutRef.current = null;
    }, 2000);
  };

  const handleResetSimulation = () => {
    setRaisedAmount(INITIAL_RAISED);
    setSimulatedCount(0);
    setLastSimulatedGift(null);
    setToastIndex(0);
  };

  const handleVote = (choice: 'BOY' | 'GIRL') => {
    if (userVote === choice) return;
    if (userVote === 'BOY') setBoyVotes((v) => v - 1);
    if (userVote === 'GIRL') setGirlVotes((v) => v - 1);
    if (choice === 'BOY') setBoyVotes((v) => v + 1);
    if (choice === 'GIRL') setGirlVotes((v) => v + 1);
    setUserVote(choice);
  };

  return (
    <div className="relative max-w-[330px] mx-auto w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -inset-6 rounded-full bg-gradient-to-tr from-terracotta-light/80 via-butter-light/60 to-sage-light/80 dark:from-terracotta/15 dark:via-transparent dark:to-sage/15 blur-2xl"
      />

      {/* Elementos artesanais orbitando o celular */}
      <RattleDoodle className="hidden sm:block absolute -left-14 top-28 w-16 h-16 -rotate-12 opacity-90 dark:opacity-75 z-20" />
      <SafetyPinDoodle className="hidden sm:block absolute -right-14 top-20 w-16 h-16 rotate-12 opacity-90 dark:opacity-75 z-20" />
      <HandHeartDoodle className="absolute -left-3 sm:-left-10 top-10 w-6 sm:w-7 text-dusty-rose opacity-75 -rotate-12 z-20" />
      <HandStarDoodle className="absolute -right-2 sm:-right-8 bottom-28 w-6 sm:w-7 text-amber-400 opacity-80 rotate-12 z-20" />

      <div
        className={`relative z-20 flex items-center gap-2 mb-3 px-1 ${
          simulatedCount === 0 ? 'justify-center sm:justify-between' : 'justify-between'
        }`}
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-[#25202B] border border-warm-border dark:border-[#3F3847] px-3 py-1.5 shadow-subtle text-xs font-semibold text-charcoal-800 dark:text-stone-100">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-sage opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sage" />
          </span>
          <span>{dict.simulateBadge}</span>
        </div>

        {simulatedCount > 0 && (
          <button
            type="button"
            onClick={handleResetSimulation}
            className="inline-flex items-center gap-1 rounded-full bg-white/90 dark:bg-[#25202B] border border-warm-border px-2.5 py-1 text-[11px] font-medium text-charcoal-600 hover:text-charcoal-900 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>{dict.reset}</span>
          </button>
        )}
      </div>

      <div
        className={`relative z-10 rounded-[2.6rem] border-[7px] border-charcoal-900 dark:border-[#322C38] bg-cream-50 dark:bg-[#201D24] shadow-lift overflow-hidden ${
          selectedGift === null ? 'animate-phone-float' : ''
        }`}
      >
        <div className="bg-cream-50 dark:bg-[#201D24] px-5 pt-2.5 pb-2 flex items-center justify-between text-charcoal-900 dark:text-stone-100">
          <span className="text-[11px] font-bold tracking-tight tabular-nums">9:41</span>
          <div className="w-[76px] h-[18px] rounded-full bg-charcoal-900 dark:bg-[#110F14]" aria-hidden="true" />
          <div className="flex items-center gap-1" aria-hidden="true">
            <Signal className="w-3 h-3" strokeWidth={2.5} />
            <Wifi className="w-3 h-3" strokeWidth={2.5} />
            <span className="inline-flex items-center w-4 h-2.5 rounded-[3px] border border-current p-[1px]">
              <span className="w-full h-full rounded-[1px] bg-current" />
            </span>
          </div>
        </div>

        <div className="relative h-32 bg-cream-100 dark:bg-[#28242D] overflow-hidden">
          {!coverFailed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/images/landing/couple-cover.png"
              alt={dict.coverAlt}
              onError={() => setCoverFailed(true)}
              className="no-outline w-full h-32 object-cover object-top"
            />
          ) : (
            <div className="w-full h-32 bg-cream-200 dark:bg-[#2E2934] flex items-center justify-center">
              <span className="font-serif text-sm font-semibold text-charcoal-700">
                Léo &amp; Marina
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-cream-50 dark:from-[#201D24] via-cream-50/45 dark:via-[#201D24]/45 to-transparent"
          />
          <span className="absolute top-2.5 right-2.5 rounded-full bg-white/90 dark:bg-[#201D24]/90 backdrop-blur-sm border border-warm-border/70 px-2.5 py-0.5 text-[10px] font-semibold text-charcoal-700">
            fralda.online/leo-e-marina
          </span>
        </div>

        <div className="px-4 pt-1 pb-2">
          <div className="text-center mb-2.5">
            <h3 className="font-serif text-base font-semibold text-charcoal-900">
              {dict.showerTitle}
            </h3>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#25202B] border border-warm-border dark:border-[#3A3342] p-2.5 mb-2.5 shadow-subtle">
            <div className="h-2 w-full rounded-full bg-cream-200 dark:bg-[#3A3342] overflow-hidden mb-1.5">
              <div
                className="h-full rounded-full bg-terracotta transition-all duration-700 ease-out animate-progress-fill"
                style={{ width: `${progressBarWidth}%` }}
              />
            </div>
            <p className="text-[11px] font-semibold text-charcoal-900 tabular-nums text-center">
              <span
                key={`pct-${progressPercent}`}
                className="text-terracotta font-bold animate-value-pop"
              >
                {t(dict.raisedSummary, { pct: progressPercent })}
              </span>{' '}
              <span
                key={`amt-${raisedAmount}`}
                className="text-charcoal-600 font-medium animate-value-pop"
              >
                ({formatBrlAmount(raisedAmount, intlLocale)} {dict.ofWord}{' '}
                {formatBrlAmount(GOAL_AMOUNT, intlLocale)})
              </span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label={dict.tabListAria}
            className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-cream-100 dark:bg-[#28242D] border border-warm-border/70 dark:border-[#3A3342] mb-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'gifts'}
              onClick={() => setActiveTab('gifts')}
              className={`rounded-lg py-2 min-h-[36px] text-xs sm:text-[11px] font-semibold transition-colors cursor-pointer ${
                activeTab === 'gifts'
                  ? 'bg-white dark:bg-[#201D24] text-charcoal-900 shadow-subtle'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              {dict.tabGifts}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'poll'}
              onClick={() => setActiveTab('poll')}
              className={`rounded-lg py-2 min-h-[36px] text-xs sm:text-[11px] font-semibold transition-colors cursor-pointer ${
                activeTab === 'poll'
                  ? 'bg-white dark:bg-[#201D24] text-charcoal-900 shadow-subtle'
                  : 'text-charcoal-600 hover:text-charcoal-900'
              }`}
            >
              {dict.tabPoll}
            </button>
          </div>

          {activeTab === 'gifts' ? (
            <div key="gifts" className="space-y-2 animate-step-enter">
              {gifts.slice(0, 2).map((gift) => (
                <div
                  key={gift.id}
                  className="rounded-2xl bg-white dark:bg-[#25202B] border border-warm-border dark:border-[#3A3342] p-2.5 flex items-center gap-2.5 shadow-subtle"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={gift.image}
                    alt={gift.title}
                    className="no-outline w-11 h-11 rounded-xl object-cover bg-cream-100 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-charcoal-900 leading-tight line-clamp-2">
                      {gift.title}
                    </p>
                    <p className="text-[11px] font-bold text-terracotta tabular-nums mt-0.5">
                      {gift.priceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenGift(gift)}
                    className="shrink-0 rounded-full bg-terracotta hover:bg-terracotta-dark active:scale-[0.97] text-white text-[11px] font-semibold px-3.5 py-2 min-h-[36px] shadow-subtle transition-colors transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-terracotta/25"
                  >
                    {dict.giftButton}
                  </button>
                </div>
              ))}

              {(() => {
                const thirdGift = gifts[2];
                return (
                  <div className="relative h-11 overflow-hidden">
                    <div className="rounded-t-2xl bg-white dark:bg-[#25202B] border border-b-0 border-warm-border dark:border-[#3A3342] p-2.5 flex items-center gap-2.5 opacity-95">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thirdGift.image}
                        alt={thirdGift.title}
                        className="no-outline w-11 h-11 rounded-xl object-cover bg-cream-100 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-charcoal-900 leading-tight truncate">
                          {thirdGift.title}
                        </p>
                        <p className="text-[11px] font-bold text-terracotta tabular-nums mt-0.5">
                          {thirdGift.priceLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenGift(thirdGift)}
                        className="shrink-0 rounded-full bg-terracotta text-white text-[11px] font-semibold px-3.5 py-2 min-h-[36px]"
                      >
                        {dict.giftButton}
                      </button>
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-cream-50 dark:from-[#201D24] to-transparent"
                    />
                  </div>
                );
              })()}
            </div>
          ) : (
            <div key="poll" className="space-y-2.5 pb-2 animate-step-enter">
              <div className="rounded-2xl bg-white dark:bg-[#25202B] border border-warm-border dark:border-[#3A3342] p-3 shadow-subtle">
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="font-semibold text-charcoal-900">
                    {dict.pollTitle}
                  </span>
                  <span className="text-charcoal-500 tabular-nums">
                    {t(dict.votesCount, { count: totalVotes })}
                  </span>
                </div>

                <div className="h-2 w-full rounded-full overflow-hidden flex bg-cream-200 dark:bg-[#3A3342] mb-2.5">
                  <div
                    style={{ width: `${boyPct}%` }}
                    className="bg-dusty-blue transition-all duration-300"
                  />
                  <div
                    style={{ width: `${girlPct}%` }}
                    className="bg-dusty-rose transition-all duration-300"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleVote('BOY')}
                    aria-pressed={userVote === 'BOY'}
                    className={`py-1.5 px-2.5 rounded-xl text-[11px] font-semibold border transition-colors flex items-center justify-between cursor-pointer ${
                      userVote === 'BOY'
                        ? 'bg-dusty-blue text-white border-dusty-blue'
                        : 'bg-cream-50 dark:bg-[#201D24] text-charcoal-700 border-warm-border hover:border-dusty-blue/60'
                    }`}
                  >
                    <span>{dict.teamBoy}</span>
                    <span className="tabular-nums">{boyPct}%</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVote('GIRL')}
                    aria-pressed={userVote === 'GIRL'}
                    className={`py-1.5 px-2.5 rounded-xl text-[11px] font-semibold border transition-colors flex items-center justify-between cursor-pointer ${
                      userVote === 'GIRL'
                        ? 'bg-dusty-rose text-white border-dusty-rose'
                        : 'bg-cream-50 dark:bg-[#201D24] text-charcoal-700 border-warm-border hover:border-dusty-rose/60'
                    }`}
                  >
                    <span>{dict.teamGirl}</span>
                    <span className="tabular-nums">{girlPct}%</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#25202B] border border-warm-border dark:border-[#3A3342] p-3 shadow-subtle space-y-1.5">
                <p className="text-[11px] text-charcoal-700 italic leading-relaxed">
                  &ldquo;{dict.guestbookQuote}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-charcoal-500">
                    {dict.guestbookLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-hand text-lg text-dusty-rose font-semibold">
                    <Heart className="w-3 h-3 shrink-0" aria-hidden="true" />
                    {dict.guestbookAuthor}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {selectedGift && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t(dict.dialogAria, { title: selectedGift.title })}
            className="absolute inset-0 z-20 flex flex-col justify-end bg-charcoal-900/45 backdrop-blur-[2px]"
          >
            <div className="bg-white dark:bg-[#201D24] rounded-t-3xl border-t border-warm-border dark:border-[#322C38] p-4 shadow-elevated animate-fade-in-up">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedGift.image}
                    alt={selectedGift.title}
                    className="no-outline w-10 h-10 rounded-xl object-cover bg-cream-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-charcoal-900 truncate">
                      {selectedGift.title}
                    </p>
                    <p className="text-xs font-bold text-terracotta tabular-nums">
                      {selectedGift.priceLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  aria-label={dict.closeDialogAria}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-warm-border text-charcoal-600 hover:text-charcoal-900 hover:bg-cream-100 transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {giftSent ? (
                <div className="rounded-2xl bg-sage-light/70 border border-warm-border p-4 text-center space-y-2.5">
                  <div className="w-10 h-10 rounded-full bg-sage text-white mx-auto flex items-center justify-center">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-charcoal-900">
                    {dict.giftSentTitle}
                  </p>
                  <p className="text-[11px] text-charcoal-600">
                    {dict.giftSentSubtitle}
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="btn btn-sm btn-secondary"
                  >
                    {dict.backToList}
                  </button>
                </div>
              ) : (
                <div className="space-y-3 text-center">
                  <div className="rounded-2xl bg-cream-50 dark:bg-[#28242D] border border-warm-border p-3">
                    <StylizedPixQr ariaLabel={dict.qrAria} />
                    <span className="inline-block mt-2 rounded-full bg-white dark:bg-[#201D24] border border-warm-border px-2.5 py-0.5 text-[10px] font-semibold text-charcoal-600">
                      {dict.pixInstantBadge}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleSimulateGift}
                    className="w-full btn btn-sm btn-primary active:scale-[0.98]"
                  >
                    {dict.simulateGiftCta}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div
        onMouseEnter={() => setIsToastPaused(true)}
        onMouseLeave={() => setIsToastPaused(false)}
        aria-live="polite"
        className={`absolute left-2 right-2 sm:left-auto sm:-right-6 bottom-3 sm:bottom-5 sm:max-w-[240px] z-30 rounded-2xl bg-white dark:bg-[#25202B] shadow-elevated border border-warm-border dark:border-[#3F3847] p-3 transition-opacity transition-transform duration-300 ${
          selectedGift || activeTab !== 'gifts'
            ? 'opacity-0 pointer-events-none translate-y-2'
            : 'opacity-100 translate-y-0'
        }`}
      >
        <div
          key={`${toastIndex}-${currentToast.title}`}
          className="flex items-start gap-2.5 animate-toast-enter"
        >
          <span
            aria-hidden="true"
            className="mt-1 w-2 h-2 rounded-full bg-terracotta shrink-0"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-charcoal-900 leading-snug">
              {currentToast.title}
            </p>
            <p className="text-[11px] text-charcoal-600 leading-snug mt-0.5">
              {currentToast.msg}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroPhoneMockup;
