'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, User, Link2, Calendar, RotateCcw, CheckCircle2 } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import BrandLoader from '@/components/BrandLoader';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useI18n } from '@/components/LanguageProvider';
import { authDict } from '@/lib/i18n/dictionaries/auth';
import { commonDict } from '@/lib/i18n/dictionaries/common';
import { isReservedSlug, sanitizeSlug, validateSlug } from '@/lib/validation';

function generateSuggestedSlug({
  parentsName,
  boyName,
  girlName,
  babyName,
  noNameYet,
  eventType,
}: {
  parentsName: string;
  boyName: string;
  girlName: string;
  babyName: string;
  noNameYet: boolean;
  eventType: 'REVELACAO' | 'FRALDA' | 'AMBOS';
}): string {
  if (noNameYet) {
    const parents = sanitizeSlug(parentsName);
    return parents ? `cha-de-${parents}` : '';
  }

  const boy = sanitizeSlug(boyName);
  const girl = sanitizeSlug(girlName);
  const single = sanitizeSlug(babyName);

  if (eventType === 'REVELACAO' || eventType === 'AMBOS') {
    if (boy && girl) return `revelacao-${boy}-ou-${girl}`;
    if (boy) return `cha-do-${boy}`;
    if (girl) return `cha-da-${girl}`;
    if (single) return `cha-${single}`;
  } else {
    if (single) return `cha-do-${single}`;
    if (boy) return `cha-do-${boy}`;
    if (girl) return `cha-da-${girl}`;
  }

  const parents = sanitizeSlug(parentsName);
  return parents ? `cha-de-${parents}` : '';
}

export default function RegisterPage() {
  const router = useRouter();
  const { locale } = useI18n();
  const dict = authDict[locale].register;
  const eventTypesShort = commonDict[locale].eventTypes.short;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [noNameYet, setNoNameYet] = useState(false);
  const [babyName, setBabyName] = useState('');
  const [boyName, setBoyName] = useState('');
  const [girlName, setGirlName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [eventType, setEventType] = useState<'REVELACAO' | 'FRALDA' | 'AMBOS'>('REVELACAO');
  const [eventDate, setEventDate] = useState('');
  const verifyDict = authDict[locale].verifyEmail;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationPending, setVerificationPending] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [devVerifyUrl, setDevVerifyUrl] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');

  useEffect(() => {
    if (!slugManuallyEdited) {
      const suggested = generateSuggestedSlug({
        parentsName: name,
        boyName,
        girlName,
        babyName,
        noNameYet,
        eventType,
      });
      setSlug(suggested);
    }
  }, [name, boyName, girlName, babyName, noNameYet, eventType, slugManuallyEdited]);

  const handleSlugInputChange = (val: string) => {
    setSlugManuallyEdited(true);
    setSlug(sanitizeSlug(val));
  };

  const handleResetSlugToAuto = () => {
    setSlugManuallyEdited(false);
    const suggested = generateSuggestedSlug({
      parentsName: name,
      boyName,
      girlName,
      babyName,
      noNameYet,
      eventType,
    });
    setSlug(suggested);
  };

  const getLocalizedSlugError = (val: string): string | null => {
    const clean = val.trim().toLowerCase();
    if (clean.length < 3) return dict.slugMinLengthError;
    if (clean.length > 80) return dict.slugMaxLengthError;
    if (isReservedSlug(clean)) return dict.slugReservedError;
    return validateSlug(clean).valid ? null : dict.slugErrorFallback;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const slugError = getLocalizedSlugError(slug);
    if (slugError) {
      setError(slugError);
      return;
    }

    if (password.length < 6) {
      setError(dict.passwordMinError);
      return;
    }

    if (password !== confirmPassword) {
      setError(dict.passwordMismatchError);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
          slug,
          noNameYet,
          babyName: noNameYet ? null : babyName,
          boyName: noNameYet ? null : boyName,
          girlName: noNameYet ? null : girlName,
          eventType,
          eventDate: eventDate || undefined,
          locale,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || dict.createErrorFallback);
      }

      if (data.requiresEmailVerification) {
        setRegisteredEmail(data.email || email.trim().toLowerCase());
        setDevVerifyUrl(data.devVerifyUrl || null);
        setVerificationPending(true);
        return;
      }

      router.push('/painel');
      router.refresh();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(dict.unexpectedError);
      }
    } finally {
      setLoading(false);
    }
  };

  const inlineSlugError = slug.length > 0 ? getLocalizedSlugError(slug) : null;

  return (
    <>
      <BrandLoader visible={loading} fullScreen minDurationMs={500} />
      <main className="min-h-screen bg-cream-50 text-charcoal-900 flex flex-col justify-center items-center p-6 pt-20 pb-12 sm:py-12 relative">
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2">
          <LanguageSwitcher size="sm" />
          <ThemeToggle size="sm" />
        </div>
        <div className="w-full max-w-lg">
          <div className="text-center mb-8 flex flex-col items-center">
            <Link href="/" className="inline-flex mb-3 group hover:opacity-95 transition">
              <BrandLogo size="md" />
            </Link>
            <p className="t-body mt-1">
              {dict.pageSubtitle}
            </p>
          </div>

          <div className="card p-8">
            {verificationPending ? (
              <div className="text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <Mail className="w-6 h-6" />
                </div>
                <h1 className="t-h1">{verifyDict.pendingTitle}</h1>
                <p className="t-body">
                  {verifyDict.pendingBodyBefore}{' '}
                  <strong className="text-charcoal-900">{registeredEmail}</strong>.
                </p>
                <p className="text-xs text-charcoal-500 leading-relaxed">
                  {verifyDict.pendingHint}
                </p>
                <p className="text-xs text-charcoal-400">
                  {verifyDict.pendingSpamTip}
                </p>

                {resendMessage && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{resendMessage}</span>
                  </div>
                )}

                {devVerifyUrl && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs break-all">
                    <Link href={devVerifyUrl} className="underline font-medium">
                      [DEV] Confirmar e-mail agora
                    </Link>
                  </div>
                )}

                <div className="pt-2 space-y-2.5">
                  <button
                    type="button"
                    disabled={resending}
                    onClick={async () => {
                      setResending(true);
                      setResendMessage('');
                      try {
                        const r = await fetch('/api/auth/resend-verification', {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ email: registeredEmail }),
                        });
                        const d = await r.json();
                        if (d.devVerifyUrl) setDevVerifyUrl(d.devVerifyUrl);
                        setResendMessage(d.message || verifyDict.resendSent);
                      } finally {
                        setResending(false);
                      }
                    }}
                    className="btn btn-md btn-secondary w-full"
                  >
                    {resending ? verifyDict.resendingButton : verifyDict.resendButton}
                  </button>
                  <Link href="/login" className="btn btn-md btn-primary w-full">
                    <span>{verifyDict.goToLogin}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-warm-border/60">
              <h1 className="t-h1">
                {dict.cardTitle}
              </h1>
              <span className="t-hand text-lg sm:text-xl leading-none">
                {dict.freeBadge}
              </span>
            </div>

            {error && (
              <div className="mb-5 p-3 rounded-lg bg-dusty-rose-light border border-dusty-rose/30 text-dusty-rose text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="field-label">
                  {dict.eventTypeLabel}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'REVELACAO', label: eventTypesShort.REVELACAO },
                    { id: 'FRALDA', label: eventTypesShort.FRALDA },
                    { id: 'AMBOS', label: eventTypesShort.AMBOS },
                  ].map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setEventType(type.id as 'REVELACAO' | 'FRALDA' | 'AMBOS')}
                      className={`py-2 px-2 text-xs font-medium rounded-lg border text-center transition ${
                        eventType === type.id
                          ? 'border-charcoal-900 bg-charcoal-900 text-white shadow-subtle'
                          : 'border-warm-border bg-white text-charcoal-600 hover:bg-stone-50'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="field-label">
                  {dict.parentsLabel}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={dict.parentsPlaceholder}
                    className="field-input pl-9"
                  />
                </div>
              </div>

              <div className="bg-cream-50 p-3.5 rounded-xl border border-warm-border">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={noNameYet}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setNoNameYet(checked);
                      if (checked) {
                        setBabyName('');
                        setBoyName('');
                        setGirlName('');
                      }
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-warm-border text-charcoal-900 focus:ring-charcoal-900 cursor-pointer accent-charcoal-900"
                  />
                  <div className="flex-1">
                    <span className="text-sm font-semibold text-charcoal-900 block">
                      {dict.noNameCheckboxTitle}
                    </span>
                    <span className="t-caption block mt-0.5 leading-relaxed">
                      {dict.noNameCheckboxHintBefore}{' '}
                      <em>
                        {dict.noNameCheckboxExamplePrefix} {name || dict.noNameCheckboxDefaultParents}
                      </em>
                      {dict.noNameCheckboxHintAfter}
                    </span>
                  </div>
                </label>
              </div>

              {!noNameYet && (
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="field-label text-dusty-blue font-semibold">
                        {dict.boyNameLabel}
                      </label>
                      <input
                        type="text"
                        value={boyName}
                        onChange={(e) => setBoyName(e.target.value)}
                        placeholder={dict.boyNamePlaceholder}
                        className="field-input border-dusty-blue/30 focus:border-dusty-blue focus:ring-dusty-blue/20"
                      />
                    </div>

                    <div>
                      <label className="field-label text-dusty-rose font-semibold">
                        {dict.girlNameLabel}
                      </label>
                      <input
                        type="text"
                        value={girlName}
                        onChange={(e) => setGirlName(e.target.value)}
                        placeholder={dict.girlNamePlaceholder}
                        className="field-input border-dusty-rose/30 focus:border-dusty-rose focus:ring-dusty-rose/20"
                      />
                    </div>
                  </div>

                  {eventType === 'FRALDA' && (
                    <div>
                      <label className="field-label">
                        {dict.singleBabyNameLabel}
                      </label>
                      <input
                        type="text"
                        value={babyName}
                        onChange={(e) => setBabyName(e.target.value)}
                        placeholder={dict.singleBabyNamePlaceholder}
                        className="field-input"
                      />
                    </div>
                  )}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="field-label mb-0">
                    {dict.slugLabel}
                  </label>
                  {slugManuallyEdited && (
                    <button
                      type="button"
                      onClick={handleResetSlugToAuto}
                      className="inline-flex items-center gap-1 text-xs text-amber-700 hover:text-amber-900 underline"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{dict.suggestSlugButton}</span>
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Link2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => handleSlugInputChange(e.target.value)}
                    placeholder={dict.slugPlaceholder}
                    className="field-input pl-9"
                  />
                </div>
                <p className="t-caption mt-1.5">
                  {dict.slugPreviewPrefix}{' '}
                  <span className="text-charcoal-900 font-medium">
                    fralda.online/{slug || dict.slugPreviewPlaceholder}
                  </span>
                </p>
                {inlineSlugError && (
                  <p className="text-xs text-dusty-rose mt-1">
                    {inlineSlugError}
                  </p>
                )}
              </div>

              <div className="min-w-0">
                <label className="field-label">
                  {dict.eventDateLabel}
                </label>
                <div className="relative w-full min-w-0 overflow-hidden rounded-xl">
                  <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none z-10" />
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="field-input block min-w-0 max-w-full box-border appearance-none pl-9 text-left"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div>
                  <label className="field-label">
                    {dict.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={dict.emailPlaceholder}
                      className="field-input pl-9"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="field-label">
                      {dict.passwordLabel}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={dict.passwordPlaceholder}
                        className="field-input pl-9"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="field-label">
                      {dict.confirmPasswordLabel}
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
                      <input
                        type="password"
                        required
                        minLength={6}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={dict.confirmPasswordPlaceholder}
                        className="field-input pl-9"
                      />
                    </div>
                    {confirmPassword.length > 0 && password !== confirmPassword && (
                      <p className="text-xs text-dusty-rose mt-1">
                        {dict.passwordMismatchInline}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-md btn-primary w-full"
                >
                  {loading ? (
                    <span>{dict.submitting}</span>
                  ) : (
                    <>
                      <span>{dict.submit}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="t-caption text-center mt-3 leading-relaxed">
                  {dict.legalPrefix}{' '}
                  <Link href="/termos" target="_blank" className="underline hover:text-charcoal-900 transition-colors">
                    {dict.terms}
                  </Link>{' '}
                  {dict.legalAnd}{' '}
                  <Link href="/privacidade" target="_blank" className="underline hover:text-charcoal-900 transition-colors">
                    {dict.privacy}
                  </Link>
                  .
                </p>
              </div>
            </form>

            <div className="mt-6 pt-5 border-t border-warm-border/60 text-center">
              <p className="t-body">
                {dict.alreadyHaveAccount}{' '}
                <Link href="/login" className="font-medium text-charcoal-900 underline underline-offset-2">
                  {dict.signInLink}
                </Link>
              </p>
            </div>
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
