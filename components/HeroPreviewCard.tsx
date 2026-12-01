'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Check, Heart, Sparkles } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

export default function HeroPreviewCard() {
  const { locale } = useI18n();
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
    <div className="lg:col-span-5 relative pt-4 pb-6 px-2 sm:px-4">
      <div className="relative mx-auto max-w-[380px]">
        {/* Fita adesiva afetiva (washi tape) prendendo a Polaroid */}
        <div
          aria-hidden="true"
          className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 w-24 h-6 rounded-sm z-20 pointer-events-none"
        />

        {/* Moldura Polaroid inclinada */}
        <div className="relative bg-white dark:bg-[#1E1A18] p-3.5 sm:p-4 pb-6 rounded-2xl polaroid-shadow border border-warm-border/50 dark:border-[#332C29] rotate-1 hover:rotate-0 transition-transform duration-500">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-cream-100">
            <Image
              src="/images/hero-polaroid.jpg"
              alt="Chá de bebê Fralda Online"
              width={640}
              height={640}
              priority
              className="w-full h-full object-cover no-outline"
            />
          </div>

          <div className="pt-4 px-1 flex items-center justify-between gap-2">
            <span className="font-hand text-2xl text-dusty-rose font-semibold leading-none">
              {dict.handNote}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-cream-100 dark:bg-[#2A2422] border border-warm-border/60 dark:border-[#38312E] text-xs text-charcoal-600 dark:text-stone-300">
              fralda.online/mari-e-rafa
            </span>
          </div>
        </div>

        {/* Badge interativo flutuante do Bolão (topo esquerdo) */}
        <div className="hidden sm:flex items-center gap-1.5 absolute top-8 -left-6 z-20 rounded-full bg-white/95 dark:bg-[#241F1D]/95 backdrop-blur-md polaroid-shadow border border-warm-border/70 dark:border-[#38312E] p-1.5">
          <span
            aria-hidden="true"
            className="w-6 h-6 rounded-full bg-butter-light flex items-center justify-center text-amber-700 dark:text-amber-300 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <button
            type="button"
            onClick={() => handleVotePreview('BOY')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer tabular-nums ${
              previewVote === 'BOY'
                ? 'bg-dusty-blue text-white'
                : 'text-charcoal-700 dark:text-stone-300 hover:bg-dusty-blue-light/50'
            }`}
          >
            <Heart className="w-3 h-3 fill-current shrink-0" aria-hidden="true" />
            <span>{dict.teamBoy.replace(/^[^A-Za-z0-9]+\s*/, '')} {boyPercent}%</span>
          </button>
          <button
            type="button"
            onClick={() => handleVotePreview('GIRL')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold transition cursor-pointer tabular-nums ${
              previewVote === 'GIRL'
                ? 'bg-dusty-rose text-white'
                : 'text-charcoal-700 dark:text-stone-300 hover:bg-dusty-rose-light/50'
            }`}
          >
            <Heart className="w-3 h-3 fill-current shrink-0" aria-hidden="true" />
            <span>{dict.teamGirl.replace(/^[^A-Za-z0-9]+\s*/, '')} {girlPercent}%</span>
          </button>
        </div>

        {/* Notificação flutuante de Pix recebido (abaixo no mobile, flutuante no desktop) */}
        <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-4 sm:-right-6 z-20 mx-auto sm:mx-0 max-w-[310px] rounded-2xl bg-white dark:bg-[#241F1D] polaroid-shadow border border-warm-border/70 dark:border-[#38312E] px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-sage-light dark:bg-emerald-900/50 border border-emerald-200/80 dark:border-emerald-500/30 flex items-center justify-center shrink-0">
            <Check className="w-4 h-4 text-sage dark:text-emerald-300" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums whitespace-nowrap">
                {dict.toastAmount}
              </span>
              <span className="w-1 h-1 rounded-full bg-charcoal-300 dark:bg-stone-600 shrink-0" aria-hidden="true" />
              <span className="text-xs text-charcoal-500 dark:text-stone-400 truncate">
                {dict.liveBadge}
              </span>
            </div>
            <p className="text-xs font-medium text-charcoal-900 dark:text-[#FAF8F5] truncate mt-0.5">
              {dict.toastSender}
            </p>
            <p className="text-xs text-charcoal-500 dark:text-stone-400 truncate">
              &ldquo;{dict.toastMessage}&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
