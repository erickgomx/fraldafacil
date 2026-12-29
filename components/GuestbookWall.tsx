'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageSquarePlus, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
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
  eventId?: string;
  allowFreeMessages?: boolean;
  onMessageAdded?: () => void;
}

export default function GuestbookWall({
  messages,
  onOpenGiftModal,
  eventId,
  allowFreeMessages = false,
  onMessageAdded,
}: GuestbookWallProps) {
  const { locale, formatDate } = useI18n();
  const dict = eventDict[locale].guestbook;

  const [addedMessages, setAddedMessages] = useState<GuestMessageData[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestMessage, setGuestMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  const allMessages = [...addedMessages, ...messages];

  const handleSendFreeMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventId) return;
    setError('');

    const trimmedName = guestName.trim();
    const trimmedMsg = guestMessage.trim();
    if (trimmedName.length < 2) {
      setError('Por favor, informe seu nome.');
      return;
    }
    if (trimmedMsg.length < 2) {
      setError(dict.freeForm.errorMessageRequired);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/events/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId,
          name: trimmedName,
          message: trimmedMsg,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || dict.freeForm.errorFallback);
      }

      const created: GuestMessageData = data.guestMessage
        ? {
            id: data.guestMessage.id,
            name: data.guestMessage.name,
            message: data.guestMessage.message,
            createdAt: data.guestMessage.createdAt || new Date().toISOString(),
            order: null,
          }
        : {
            id: `local-${Date.now()}`,
            name: trimmedName,
            message: trimmedMsg,
            createdAt: new Date().toISOString(),
            order: null,
          };

      setAddedMessages((prev) => [created, ...prev]);
      setGuestName('');
      setGuestMessage('');
      setSentSuccess(true);
      setShowForm(false);
      onMessageAdded?.();
      setTimeout(() => setSentSuccess(false), 4000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : dict.freeForm.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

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

      {allowFreeMessages && eventId && (
        <div className="mb-8 max-w-xl mx-auto">
          {sentSuccess && (
            <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2 justify-center">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{dict.freeForm.success}</span>
            </div>
          )}

          {!showForm ? (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="btn btn-md btn-secondary inline-flex items-center gap-2"
              >
                <MessageSquarePlus className="w-4 h-4 text-terracotta" />
                <span>{dict.freeForm.cta}</span>
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSendFreeMessage}
              className="card p-5 sm:p-6 space-y-4 text-left"
            >
              <div className="flex items-center justify-between">
                <h3 className="t-h3">{dict.freeForm.title}</h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setError('');
                  }}
                  className="text-xs text-charcoal-500 hover:text-charcoal-900"
                >
                  {dict.freeForm.cancel}
                </button>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-dusty-rose-light text-dusty-rose text-sm border border-dusty-rose/30 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="field-label">{dict.freeForm.nameLabel}</label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={dict.freeForm.namePlaceholder}
                  className="field-input"
                />
              </div>

              <div>
                <label className="field-label">{dict.freeForm.messageLabel}</label>
                <textarea
                  rows={3}
                  required
                  value={guestMessage}
                  onChange={(e) => setGuestMessage(e.target.value)}
                  placeholder={dict.freeForm.messagePlaceholder}
                  className="field-input h-auto py-2.5 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-md btn-primary w-full"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{dict.freeForm.submitting}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{dict.freeForm.submitButton}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      )}

      {allMessages.length === 0 ? (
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
          {allMessages.map((item, i) => (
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
