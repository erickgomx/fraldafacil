'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { eventDict } from '@/lib/i18n/dictionaries/event';

const EASE = [0.22, 1, 0.36, 1] as const;

export interface GuestMessageData {
  id: string;
  name: string;
  message: string;
  createdAt: string | Date;
  order?: {
    pollGuess?: string | null;
    amount?: number | null;
  } | null;
}

interface GuestbookWallProps {
  messages: GuestMessageData[];
  onOpenGiftModal: () => void;
}

export default function GuestbookWall({ messages, onOpenGiftModal }: GuestbookWallProps) {
  const { locale, formatDate } = useI18n();
  const dict = eventDict[locale].guestbook;

  return (
    <section className="my-16 max-w-4xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="text-center mb-10"
      >
        <span className="t-hand block mb-1">
          {dict.eyebrow}
        </span>
        <h2 className="t-h2">
          {dict.title}
        </h2>
        <p className="t-body mt-1">
          {dict.subtitle}
        </p>
      </motion.div>

      {messages.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE }}
          className="card p-8 sm:p-10 text-center max-w-md mx-auto"
        >
          <p className="t-h3 mb-1">
            {dict.emptyTitle}
          </p>
          <p className="t-body mb-5 max-w-xs mx-auto">
            {dict.emptySubtitle}
          </p>
          <button
            onClick={onOpenGiftModal}
            className="btn btn-md btn-primary"
          >
            {dict.emptyButton}
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {messages.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -4, transition: { duration: 0.35, ease: EASE } }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 2) * 0.08 }}
              className="card p-5 sm:p-6 flex flex-col justify-between transition-[box-shadow,border-color] duration-500 hover:shadow-lift hover:border-stone-300"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h4 className="inline-flex items-center gap-1.5 font-hand text-2xl leading-tight text-dusty-rose font-semibold">
                      <Heart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{item.name}</span>
                    </h4>
                    <span className="t-caption block mt-0.5">
                      {formatDate(item.createdAt, {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  {item.order?.pollGuess && (
                    <span
                      className={`badge border ${
                        item.order.pollGuess === 'BOY'
                          ? 'bg-dusty-blue-light border-dusty-blue/30 text-dusty-blue'
                          : 'bg-dusty-rose-light border-dusty-rose/30 text-dusty-rose'
                      }`}
                    >
                      {item.order.pollGuess === 'BOY' ? dict.guessBoy : dict.guessGirl}
                    </span>
                  )}
                </div>

                <p className="text-sm text-charcoal-700 leading-relaxed bg-cream-50/70 p-3.5 rounded-xl border border-warm-border/50">
                  &ldquo;{item.message}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
