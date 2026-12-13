'use client';

import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Calendar, Clock, MapPin, ExternalLink, Gift } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { eventDict } from '@/lib/i18n/dictionaries/event';
import { localizeDefaultStoryMessage } from '@/lib/default-gifts';

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE } },
};

function RollingNumber({ value }: { value: number }) {
  const text = String(value).padStart(2, '0');
  return (
    <span className="relative block h-8 overflow-hidden t-metric">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="block leading-8"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface BabyHeroProps {
  parentsNames: string;
  babyName?: string | null;
  boyName?: string | null;
  girlName?: string | null;
  eventDate: string | Date;
  eventTime?: string | null;
  eventLocation?: string | null;
  eventLocationUrl?: string | null;
  totalApprovedOrders?: number;
  diaperGoal?: number | null;
  storyMessage?: string | null;
  coverImageUrl?: string | null;
  themeColor?: string;
  revealedGender?: string | null;
  eventType?: string;
}

export default function BabyHero({
  parentsNames,
  babyName,
  boyName,
  girlName,
  eventDate,
  eventTime,
  eventLocation,
  eventLocationUrl,
  totalApprovedOrders = 0,
  diaperGoal,
  storyMessage,
  coverImageUrl,
  revealedGender,
}: BabyHeroProps) {
  const { locale, t, formatEventDate } = useI18n();
  const dict = eventDict[locale].babyHero;

  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const d = new Date(eventDate);
    if (isNaN(d.getTime())) {
      setTimeLeft(null);
      return;
    }

    const target = new Date(
      d.getUTCFullYear(),
      d.getUTCMonth(),
      d.getUTCDate(),
      0,
      0,
      0
    ).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft(null);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [eventDate]);

  useEffect(() => {
    if (revealedGender === 'BOY') {
      confetti({
        particleCount: 70,
        spread: 60,
        colors: ['#5B9BD5', '#8EC0EA', '#F5D06B', '#FFFDFB'],
      });
    } else if (revealedGender === 'GIRL') {
      confetti({
        particleCount: 70,
        spread: 60,
        colors: ['#E07A9A', '#F2A6BE', '#F5D06B', '#FFFDFB'],
      });
    }
  }, [revealedGender]);

  const isBoy = revealedGender === 'BOY';
  const isGirl = revealedGender === 'GIRL';
  const isRevealed = Boolean(isBoy || isGirl);

  const winnerName = isBoy
    ? boyName?.trim() || babyName?.trim() || dict.defaultBoy
    : girlName?.trim() || babyName?.trim() || dict.defaultGirl;

  return (
    <section className="relative pt-10 pb-16 px-6 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <div
          className={`absolute -top-24 left-1/2 -translate-x-[70%] w-[420px] h-[420px] rounded-full blur-3xl transition-opacity duration-1000 ${
            isRevealed
              ? isGirl
                ? 'bg-dusty-rose-light dark:bg-dusty-rose/15 opacity-90 dark:opacity-30'
                : 'opacity-20 dark:opacity-0'
              : 'bg-dusty-rose-light dark:bg-dusty-rose/10 opacity-70 dark:opacity-20 animate-drift'
          }`}
        />
        <div
          className={`absolute top-10 left-1/2 translate-x-[5%] w-[380px] h-[380px] rounded-full blur-3xl transition-opacity duration-1000 ${
            isRevealed
              ? isBoy
                ? 'bg-dusty-blue-light dark:bg-dusty-blue/15 opacity-90 dark:opacity-30'
                : 'opacity-20 dark:opacity-0'
              : 'bg-dusty-blue-light dark:bg-dusty-blue/10 opacity-70 dark:opacity-20 animate-drift [animation-delay:-7s]'
          }`}
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-2xl mx-auto text-center"
      >
        {isRevealed ? (
          <motion.div
            variants={rise}
            className={`p-6 sm:p-10 rounded-3xl border shadow-card mb-8 text-center relative overflow-hidden backdrop-blur-md transition-all duration-700 ${
              isBoy
                ? 'bg-gradient-to-b from-dusty-blue-light/90 via-cream-50/80 to-white dark:from-[#162738] dark:via-[#1B1D24] dark:to-[#151318] border-dusty-blue/30 dark:border-dusty-blue/40 shadow-dusty-blue/10'
                : 'bg-gradient-to-b from-dusty-rose-light/90 via-cream-50/80 to-white dark:from-[#301B26] dark:via-[#1F181F] dark:to-[#151318] border-dusty-rose/30 dark:border-dusty-rose/40 shadow-dusty-rose/10'
            }`}
          >
            <span
              className={`block text-sm font-semibold mb-2 ${
                isBoy ? 'text-dusty-blue dark:text-sky-300' : 'text-dusty-rose dark:text-pink-300'
              }`}
            >
              {isBoy ? dict.revealedBoyBanner : dict.revealedGirlBanner}
            </span>

            <h1 className="t-display mb-3">
              {isBoy ? dict.boyArticle : dict.girlArticle}
              <span
                className={`italic font-medium underline decoration-2 underline-offset-8 ${
                  isBoy
                    ? 'text-dusty-blue dark:text-sky-300 decoration-dusty-blue/40 dark:decoration-sky-300/40'
                    : 'text-dusty-rose dark:text-pink-300 decoration-dusty-rose/40 dark:decoration-pink-300/40'
                }`}
              >
                {winnerName}
              </span>{' '}
              {dict.comingSoonSuffix}
            </h1>

            <p className="t-body max-w-md mx-auto">
              {dict.revealedParentsLineStart}{' '}
              <strong className="font-medium text-charcoal-900 dark:text-[#FFFDFB]">
                {parentsNames}
              </strong>{' '}
              {dict.revealedParentsLineEnd}
            </p>
          </motion.div>
        ) : (
          <>
            <motion.h1
              variants={rise}
              className="t-display mb-4"
            >
              {boyName && girlName ? (
                <>
                  <span className="text-dusty-blue italic font-medium">{boyName}</span>
                  <span className="text-charcoal-400 font-sans text-xl sm:text-2xl font-light mx-2.5">
                    {dict.orWord}
                  </span>
                  <span className="text-dusty-rose italic font-medium">{girlName}</span>
                  <span className="text-charcoal-400">?</span>
                </>
              ) : babyName ? (
                <>
                  {dict.titleBabyPrefix} <span className="italic font-normal">{babyName}</span>
                </>
              ) : (
                <>
                  {dict.titleParentsPrefix} <span className="italic font-normal">{parentsNames}</span>
                </>
              )}
            </motion.h1>

            <motion.p
              variants={rise}
              className="t-body max-w-lg mx-auto mb-8"
            >
              {localizeDefaultStoryMessage(storyMessage, locale) || dict.defaultStory}
            </motion.p>
          </>
        )}

        {coverImageUrl && (
          <motion.div
            variants={rise}
            className="group mb-10 max-w-md mx-auto rounded-2xl overflow-hidden border border-warm-border dark:border-[#3F3847] shadow-card bg-white dark:bg-[#201D24] p-1.5"
          >
            <div className="overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <motion.img
                src={coverImageUrl}
                alt={parentsNames}
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, ease: EASE }}
                className="w-full h-64 object-cover rounded-xl transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        )}

        <motion.div variants={rise}>
          {timeLeft ? (
            <div className="card bg-white/90 backdrop-blur-sm p-6 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-1.5 t-caption font-semibold mb-4">
                <Clock className="w-3.5 h-3.5 text-charcoal-500" />
                <span>{dict.countdownTitle}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: dict.units.days, value: timeLeft.days },
                  { label: dict.units.hours, value: timeLeft.hours },
                  { label: dict.units.minutes, value: timeLeft.minutes },
                  { label: dict.units.seconds, value: timeLeft.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="bg-cream-50/80 rounded-xl p-2.5 text-center border border-warm-border/60"
                  >
                    <RollingNumber value={unit.value} />
                    <span className="t-caption">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="card inline-flex items-center gap-2 t-caption font-medium py-2 px-4 rounded-full">
              <Calendar className="w-3.5 h-3.5 text-charcoal-500" />
              <span>{t(dict.celebrationDate, { date: formatEventDate(eventDate) })}</span>
            </div>
          )}

          {(eventTime || eventLocation) && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {eventTime && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-warm-border text-xs font-medium text-charcoal-700 shadow-subtle">
                  <Clock className="w-3.5 h-3.5 text-terracotta" />
                  <span>{eventTime}</span>
                </span>
              )}
              {eventLocation && (
                eventLocationUrl ? (
                  <a
                    href={eventLocationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-warm-border text-xs font-medium text-charcoal-700 hover:text-charcoal-900 hover:border-charcoal-400 transition shadow-subtle"
                  >
                    <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
                    <span>{eventLocation}</span>
                    <ExternalLink className="w-3 h-3 text-charcoal-400 shrink-0" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-warm-border text-xs font-medium text-charcoal-700 shadow-subtle">
                    <MapPin className="w-3.5 h-3.5 text-terracotta shrink-0" />
                    <span>{eventLocation}</span>
                  </span>
                )
              )}
            </div>
          )}

          {((diaperGoal && diaperGoal > 0) || totalApprovedOrders > 0) && (
            <div className="mt-5 max-w-sm mx-auto">
              {diaperGoal && diaperGoal > 0 ? (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-warm-border/80 px-4 py-3 shadow-subtle">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="inline-flex items-center gap-1.5 font-medium text-charcoal-700">
                      <Gift className="w-3.5 h-3.5 text-terracotta" />
                      <span>
                        {totalApprovedOrders} de {diaperGoal} pacotes garantidos
                      </span>
                    </span>
                    <span className="font-semibold text-charcoal-900 tabular-nums">
                      {Math.min(100, Math.round((totalApprovedOrders / diaperGoal) * 100))}%
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-cream-200/80 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-terracotta to-dusty-rose transition-all duration-700"
                      style={{
                        width: `${Math.min(100, Math.round((totalApprovedOrders / diaperGoal) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 border border-warm-border/80 text-xs font-medium text-charcoal-700 shadow-subtle">
                  <Gift className="w-3.5 h-3.5 text-terracotta" />
                  <span>
                    {totalApprovedOrders === 1
                      ? '1 presente já recebido'
                      : `${totalApprovedOrders} presentes já recebidos`}
                  </span>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
