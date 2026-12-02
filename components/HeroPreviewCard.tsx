'use client';

import { useState } from 'react';
import { Check, Gift, Lock, Ticket } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

export default function HeroPreviewCard() {
  const { locale, t } = useI18n();
  const dict = landingDict[locale].heroPreview;

  const [previewVote, setPreviewVote] = useState<'BOY' | 'GIRL'>('BOY');
  const [boyCount, setBoyCount] = useState(38);
  const [girlCount, setGirlCount] = useState(26);

  const totalVotes = boyCount + girlCount;
  const boyPercent = Math.round((boyCount / totalVotes) * 100);
  const girlPercent = 100 - boyPercent;

  const handleVotePreview = (choice: 'BOY' | 'GIRL') => {
    if (choice === previewVote) return;
    setPreviewVote(choice);
    if (choice === 'BOY') {
      setBoyCount((c) => c + 1);
    } else {
      setGirlCount((c) => c + 1);
    }
  };

  return (
    <div className="lg:col-span-5">
      <div className="mx-auto max-w-md rounded-3xl bg-white dark:bg-[#1E1A18] border border-warm-border dark:border-[#2D2824] shadow-elevated overflow-hidden">
        {/* Barra superior de endereço */}
        <div className="bg-cream-100/80 dark:bg-[#25211E] border-b border-warm-border/70 dark:border-[#342E29] px-4 py-3 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-600 dark:text-stone-300 truncate">
            <Lock className="w-3.5 h-3.5 text-charcoal-400 shrink-0" aria-hidden="true" />
            <span className="truncate">fralda.online/mari-e-rafa</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sage-light text-sage text-[11px] font-semibold shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-sage" aria-hidden="true" />
            {dict.liveBadge}
          </span>
        </div>

        {/* Corpo da prévia interativa */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-cream-100 dark:bg-[#2A2422] border border-warm-border dark:border-[#38312E] flex items-center justify-center shrink-0 font-serif font-semibold text-base text-charcoal-900">
              M&amp;R
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-500 block">
                {dict.eventTypeLabel}
              </span>
              <p className="font-serif text-lg font-semibold text-charcoal-900 leading-snug truncate">
                Mariana &amp; Rafael
              </p>
            </div>
          </div>

          {/* Bloco do Bolão devidamente ancorado dentro do cartão */}
          <div className="rounded-2xl bg-cream-50 dark:bg-[#25211E] border border-warm-border dark:border-[#342E29] p-4">
            <div className="flex items-center justify-between gap-2 text-xs mb-3">
              <span className="font-semibold text-charcoal-900">{dict.pollTitle}</span>
              <span className="text-charcoal-500 font-medium tabular-nums shrink-0">
                {t(dict.votesCount, { count: totalVotes })}
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-cream-200 dark:bg-[#38312E] mb-3">
              <div
                style={{ width: `${boyPercent}%` }}
                className="bg-dusty-blue transition-all duration-300"
              />
              <div
                style={{ width: `${girlPercent}%` }}
                className="bg-dusty-rose transition-all duration-300"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleVotePreview('BOY')}
                aria-pressed={previewVote === 'BOY'}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition flex items-center justify-between cursor-pointer ${
                  previewVote === 'BOY'
                    ? 'bg-dusty-blue text-white border-dusty-blue shadow-subtle'
                    : 'bg-white dark:bg-[#1E1A18] text-charcoal-700 dark:text-stone-300 border-warm-border dark:border-[#3E3732] hover:border-dusty-blue/50'
                }`}
              >
                <span>{dict.teamBoy}</span>
                <span className="tabular-nums">{boyPercent}%</span>
              </button>
              <button
                type="button"
                onClick={() => handleVotePreview('GIRL')}
                aria-pressed={previewVote === 'GIRL'}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition flex items-center justify-between cursor-pointer ${
                  previewVote === 'GIRL'
                    ? 'bg-dusty-rose text-white border-dusty-rose shadow-subtle'
                    : 'bg-white dark:bg-[#1E1A18] text-charcoal-700 dark:text-stone-300 border-warm-border dark:border-[#3E3732] hover:border-dusty-rose/50'
                }`}
              >
                <span>{dict.teamGirl}</span>
                <span className="tabular-nums">{girlPercent}%</span>
              </button>
            </div>

            <p className="mt-2.5 text-[11px] text-charcoal-500 text-center">{dict.voteHint}</p>
          </div>

          {/* Item da vitrine com bilhete do sorteio */}
          <div className="rounded-2xl border border-warm-border dark:border-[#342E29] bg-white dark:bg-[#1E1A18] p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-10 h-10 rounded-xl bg-cream-100 dark:bg-[#2A2422] border border-warm-border/70 dark:border-[#38312E] flex items-center justify-center shrink-0 text-terracotta">
                <Gift className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-charcoal-900 truncate">
                  {dict.giftTitle}
                </p>
                <p className="text-[11px] text-charcoal-500 truncate mt-0.5">
                  {dict.giftSubtitle}
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <span className="block text-sm font-semibold text-charcoal-900 tabular-nums">
                {dict.giftPrice}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-terracotta mt-0.5">
                <Ticket className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>{dict.raffleChip}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Rodapé ancorado de atividade Pix */}
        <div className="bg-charcoal-900 dark:bg-[#141210] border-t border-warm-border/20 text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0">
              <Check className="w-4 h-4 text-emerald-300" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">{dict.toastSender}</p>
              <p className="text-[11px] text-stone-300 truncate">
                &ldquo;{dict.toastMessage}&rdquo;
              </p>
            </div>
          </div>
          <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold tabular-nums whitespace-nowrap">
            {dict.toastAmount}
          </span>
        </div>
      </div>
    </div>
  );
}
