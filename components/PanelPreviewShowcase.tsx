'use client';

import { Check, Download, MessageCircle, Users } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';
import Reveal from '@/components/landing/Reveal';

function MiniWindowFrame({
  badge,
  children,
}: {
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-cream-50 dark:bg-[#1A171E] border border-warm-border dark:border-[#322C38] overflow-hidden shadow-subtle">
      <div className="px-3.5 py-2 bg-cream-100/90 dark:bg-[#25202B] border-b border-warm-border/70 dark:border-[#322C38] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-terracotta/50" />
          <span className="w-2 h-2 rounded-full bg-amber-400/60" />
          <span className="w-2 h-2 rounded-full bg-sage/60" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal-500 dark:text-stone-400 truncate">
          {badge}
        </span>
      </div>
      <div className="p-3.5 sm:p-4">{children}</div>
    </div>
  );
}

export default function PanelPreviewShowcase() {
  const { locale } = useI18n();
  const dict = landingDict[locale].panelShowcase;
  const { cards, mock } = dict;

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 bg-cream-50 border-b border-warm-border/60">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-terracotta block mb-2">
              {dict.eyebrow}
            </span>
            <h2 className="t-h2 mb-2.5">{dict.title}</h2>
            <p className="t-lead">{dict.subtitle}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {/* Card 1: Presentes no Pix */}
          <Reveal delayMs={0} className="h-full">
            <article className="h-full rounded-2xl sm:rounded-3xl bg-white dark:bg-[#201D24] border border-warm-border dark:border-[#322C38] shadow-subtle p-4 sm:p-5 flex flex-col justify-between gap-4 sm:gap-5 transition-transform duration-300 -rotate-[0.7deg] hover:rotate-0 hover:-translate-y-1">
            <MiniWindowFrame badge={cards[0].badge}>
              <div className="space-y-3">
                <div className="rounded-xl bg-white dark:bg-[#25202B] border border-warm-border/70 dark:border-[#3A3342] p-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-medium text-charcoal-500 dark:text-stone-400 block">
                      {mock.totalLabel}
                    </span>
                    <span className="font-serif text-lg font-bold text-charcoal-900 dark:text-stone-100 tabular-nums">
                      R$ 1.240,00
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-terracotta/10 text-terracotta text-[11px] font-semibold tabular-nums shrink-0">
                    {mock.giftsCount}
                  </span>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#25202B] border border-warm-border/70 dark:border-[#3A3342] p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-charcoal-900 dark:text-stone-100 truncate">
                        {mock.guest1}
                      </p>
                      <p className="text-[11px] text-charcoal-500 dark:text-stone-400 truncate">
                        {mock.gift1}
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 text-[11px] font-semibold">
                    <MessageCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{mock.whatsappBtn}</span>
                  </div>
                </div>
              </div>
            </MiniWindowFrame>

            <div>
              <h3 className="t-h3 mb-1.5">{cards[0].title}</h3>
              <p className="t-body text-sm">{cards[0].description}</p>
            </div>
            </article>
          </Reveal>

          {/* Card 2: Quem vai ao chá */}
          <Reveal delayMs={100} className="h-full">
            <article className="h-full rounded-2xl sm:rounded-3xl bg-white dark:bg-[#201D24] border border-warm-border dark:border-[#322C38] shadow-subtle p-4 sm:p-5 flex flex-col justify-between gap-4 sm:gap-5 transition-transform duration-300 rotate-[0.7deg] hover:rotate-0 hover:-translate-y-1">
            <MiniWindowFrame badge={cards[1].badge}>
              <div className="space-y-2.5">
                <div className="rounded-xl bg-white dark:bg-[#25202B] border border-warm-border/70 dark:border-[#3A3342] px-3 py-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-900 dark:text-stone-100">
                    <Users className="w-3.5 h-3.5 text-terracotta shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{mock.confirmedCount}</span>
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                </div>

                <div className="rounded-xl bg-white dark:bg-[#25202B] border border-warm-border/70 dark:border-[#3A3342] px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-charcoal-900 dark:text-stone-100 truncate">
                      {mock.rsvpGuest1}
                    </p>
                    <p className="text-[11px] text-charcoal-500 dark:text-stone-400">
                      {mock.rsvpDetail1}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 text-[10px] font-semibold shrink-0">
                    <Check className="w-2.5 h-2.5" aria-hidden="true" />
                    {mock.rsvpStatus}
                  </span>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#25202B] border border-warm-border/70 dark:border-[#3A3342] px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-charcoal-900 dark:text-stone-100 truncate">
                      Tia Ju &amp; Lucas
                    </p>
                    <p className="text-[11px] text-charcoal-500 dark:text-stone-400">
                      +1
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 text-[10px] font-semibold shrink-0">
                    <Check className="w-2.5 h-2.5" aria-hidden="true" />
                    {mock.rsvpStatus}
                  </span>
                </div>
              </div>
            </MiniWindowFrame>

            <div>
              <h3 className="t-h3 mb-1.5">{cards[1].title}</h3>
              <p className="t-body text-sm">{cards[1].description}</p>
            </div>
            </article>
          </Reveal>

          {/* Card 3: Convite pronto */}
          <Reveal delayMs={200} className="h-full">
            <article className="h-full rounded-2xl sm:rounded-3xl bg-white dark:bg-[#201D24] border border-warm-border dark:border-[#322C38] shadow-subtle p-4 sm:p-5 flex flex-col justify-between gap-4 sm:gap-5 transition-transform duration-300 -rotate-[0.7deg] hover:rotate-0 hover:-translate-y-1">
            <MiniWindowFrame badge={cards[2].badge}>
              <div className="flex items-center gap-3.5">
                <div className="w-20 aspect-[9/16] rounded-xl overflow-hidden border border-warm-border dark:border-[#3A3342] bg-[#FAF6F0] shrink-0 shadow-subtle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/invite-templates/balao-revelacao.svg"
                    alt={mock.inviteTitle}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-2.5">
                  <div>
                    <p className="font-serif text-sm font-semibold text-charcoal-900 dark:text-stone-100 truncate">
                      {mock.inviteTitle}
                    </p>
                    <p className="text-[11px] text-charcoal-500 dark:text-stone-400 truncate mt-0.5">
                      {mock.inviteSub}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-terracotta text-white text-[11px] font-semibold shadow-subtle">
                    <Download className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{mock.downloadBtn}</span>
                  </div>
                </div>
              </div>
            </MiniWindowFrame>

            <div>
              <h3 className="t-h3 mb-1.5">{cards[2].title}</h3>
              <p className="t-body text-sm">{cards[2].description}</p>
            </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
