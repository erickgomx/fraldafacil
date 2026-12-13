'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCircle2, Users, Loader2, AlertCircle, XCircle } from 'lucide-react';
import { formatPhone } from '@/lib/validation';

const EASE = [0.22, 1, 0.36, 1] as const;

interface RsvpSectionProps {
  eventId: string;
  parentsNames: string;
}

export default function RsvpSection({ eventId, parentsNames }: RsvpSectionProps) {
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'CONFIRMED' | 'DECLINED'>('CONFIRMED');
  const [companions, setCompanions] = useState<number>(0);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<'CONFIRMED' | 'DECLINED' | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError('Por favor, informe seu nome completo.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/events/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId,
          guestName: trimmedName,
          status,
          companions: status === 'CONFIRMED' ? companions : 0,
          guestPhone: phone.trim() || null,
          guestEmail: email.trim() || null,
          message: message.trim() || null,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Não foi possível registrar sua confirmação. Tente novamente.');
      }

      setSubmitted(status);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar confirmação.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setName('');
    setStatus('CONFIRMED');
    setCompanions(0);
    setPhone('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(null);
  };

  return (
    <section className="my-16 max-w-3xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: EASE }}
        className="card p-6 sm:p-8"
      >
        <div className="text-center mb-6">
          <span className="t-hand block mb-1">Confirmação</span>
          <h2 className="t-h2">Confirmar Presença</h2>
          <p className="t-body mt-1 max-w-md mx-auto">
            Avise {parentsNames} se você poderá celebrar esse momento especial.
          </p>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-4">
            <div
              className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center ${
                submitted === 'CONFIRMED'
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-cream-100 text-charcoal-600 border border-warm-border'
              }`}
            >
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="t-h3">
                {submitted === 'CONFIRMED'
                  ? 'Presença confirmada!'
                  : 'Resposta registrada'}
              </h3>
              <p className="t-body mt-1 max-w-sm mx-auto">
                {submitted === 'CONFIRMED'
                  ? 'Que alegria! Sua confirmação foi enviada para os papais.'
                  : 'Obrigado por avisar! Você ainda pode deixar um recado ou presente a qualquer momento.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-sm btn-secondary"
            >
              Confirmar outra pessoa
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-dusty-rose-light text-dusty-rose text-sm border border-dusty-rose/30 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStatus('CONFIRMED')}
                className={`p-3.5 rounded-xl border text-left transition flex items-center gap-3 ${
                  status === 'CONFIRMED'
                    ? 'border-charcoal-900 bg-cream-100/80 shadow-subtle text-charcoal-900 font-medium'
                    : 'border-warm-border bg-white text-charcoal-600 hover:bg-stone-50'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    status === 'CONFIRMED'
                      ? 'bg-charcoal-900 text-white'
                      : 'bg-cream-100 text-charcoal-500'
                  }`}
                >
                  <CalendarCheck className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold leading-tight">Vou sim!</span>
              </button>

              <button
                type="button"
                onClick={() => setStatus('DECLINED')}
                className={`p-3.5 rounded-xl border text-left transition flex items-center gap-3 ${
                  status === 'DECLINED'
                    ? 'border-charcoal-900 bg-cream-100/80 shadow-subtle text-charcoal-900 font-medium'
                    : 'border-warm-border bg-white text-charcoal-600 hover:bg-stone-50'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    status === 'DECLINED'
                      ? 'bg-charcoal-900 text-white'
                      : 'bg-cream-100 text-charcoal-500'
                  }`}
                >
                  <XCircle className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold leading-tight">Não poderei ir</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="field-label">Seu nome *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Maria Clara"
                  className="field-input"
                />
              </div>

              {status === 'CONFIRMED' && (
                <div>
                  <label className="field-label">Acompanhantes (além de você)</label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={companions}
                      onChange={(e) => setCompanions(Number(e.target.value))}
                      className="field-input pl-9"
                    >
                      <option value={0}>Só eu (0 acompanhantes)</option>
                      <option value={1}>+1 acompanhante</option>
                      <option value={2}>+2 acompanhantes</option>
                      <option value={3}>+3 acompanhantes</option>
                      <option value={4}>+4 acompanhantes</option>
                      <option value={5}>+5 acompanhantes</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="field-label">WhatsApp (opcional)</label>
                <input
                  type="tel"
                  maxLength={15}
                  value={phone}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  placeholder="(11) 99999-9999"
                  className="field-input"
                />
              </div>

              <div>
                <label className="field-label">E-mail (opcional)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className="field-input"
                />
              </div>
            </div>

            <div>
              <label className="field-label">Recado opcional</label>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ex: Mal podemos esperar!"
                className="field-input h-auto py-2.5 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-md btn-primary w-full"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Enviando...</span>
                </>
              ) : (
                <span>Enviar confirmação</span>
              )}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
