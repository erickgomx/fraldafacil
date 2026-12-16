'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Link2,
  Lock,
  Mail,
  RotateCcw,
  User,
} from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import BrandLoader from '@/components/BrandLoader';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useI18n } from '@/components/LanguageProvider';
import RegisterStepper from '@/components/cadastro/RegisterStepper';
import RegisterReviewStep from '@/components/cadastro/RegisterReviewStep';
import {
  generateSuggestedSlug,
  type RegisterEventType,
  type RegisterStep,
} from '@/components/cadastro/registerTypes';
import { authDict } from '@/lib/i18n/dictionaries/auth';
import { commonDict } from '@/lib/i18n/dictionaries/common';
import { interpolate } from '@/lib/i18n/types';
import { isReservedSlug, isValidEmail, sanitizeSlug, validateSlug } from '@/lib/validation';

const EVENT_TYPES: readonly RegisterEventType[] = ['REVELACAO', 'FRALDA', 'AMBOS'];

export default function RegisterPage() {
  const router = useRouter();
  const { locale } = useI18n();
  const dict = authDict[locale].register;
  const verifyDict = authDict[locale].verifyEmail;
  const eventTypesFull = commonDict[locale].eventTypes;
  const eventTypesShort = eventTypesFull.short;

  const [step, setStep] = useState<RegisterStep>(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState<RegisterStep>(1);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [noNameYet, setNoNameYet] = useState(false);
  const [babyName, setBabyName] = useState('');
  const [boyName, setBoyName] = useState('');
  const [girlName, setGirlName] = useState('');
  const [slug, setSlug] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [eventType, setEventType] = useState<RegisterEventType>('REVELACAO');
  const [eventDate, setEventDate] = useState('');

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

  const validateStep = (targetStep: RegisterStep): string | null => {
    if (targetStep === 2) {
      if (name.trim().length === 0) {
        return dict.wizard.nameRequiredError;
      }
      return null;
    }

    if (targetStep === 4) {
      return getLocalizedSlugError(slug);
    }

    if (targetStep === 5) {
      if (!isValidEmail(email.trim().toLowerCase())) {
        return dict.wizard.emailInvalidError;
      }
      if (password.length < 6) {
        return dict.passwordMinError;
      }
      if (password !== confirmPassword) {
        return dict.passwordMismatchError;
      }
      return null;
    }

    return null;
  };

  const goToStep = (nextStep: RegisterStep) => {
    setError('');
    setStep(nextStep);
    setMaxVisitedStep((prev) => (nextStep > prev ? nextStep : prev));
  };

  const handleNextStep = () => {
    const stepError = validateStep(step);
    if (stepError) {
      setError(stepError);
      return;
    }

    if (step < 6) {
      goToStep((step + 1) as RegisterStep);
    }
  };

  const handlePreviousStep = () => {
    if (step > 1) {
      goToStep((step - 1) as RegisterStep);
    }
  };

  const handleStepSelect = (targetStep: RegisterStep) => {
    if (targetStep === step || targetStep > maxVisitedStep) return;

    if (targetStep < step) {
      goToStep(targetStep);
      return;
    }

    for (let s = step; s < targetStep; s++) {
      const stepError = validateStep(s as RegisterStep);
      if (stepError) {
        setStep(s as RegisterStep);
        setError(stepError);
        return;
      }
    }

    goToStep(targetStep);
  };

  const handleEditStep = (targetStep: RegisterStep) => {
    goToStep(targetStep);
  };

  const submitRegistration = async () => {
    setError('');

    for (const s of [2, 4, 5] as const) {
      const stepError = validateStep(s);
      if (stepError) {
        setStep(s);
        setError(stepError);
        return;
      }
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

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 6) {
      handleNextStep();
      return;
    }
    await submitRegistration();
  };

  const inlineSlugError = slug.length > 0 ? getLocalizedSlugError(slug) : null;
  const hasMinLength = password.length >= 6;
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const stepHeaders: Record<RegisterStep, { title: string; subtitle: string }> = {
    1: { title: dict.wizard.step1Title, subtitle: dict.wizard.step1Subtitle },
    2: { title: dict.wizard.step2Title, subtitle: dict.wizard.step2Subtitle },
    3: { title: dict.wizard.step3Title, subtitle: dict.wizard.step3Subtitle },
    4: { title: dict.wizard.step4Title, subtitle: dict.wizard.step4Subtitle },
    5: { title: dict.wizard.step5Title, subtitle: dict.wizard.step5Subtitle },
    6: { title: dict.wizard.step6Title, subtitle: dict.wizard.step6Subtitle },
  };

  return (
    <>
      <BrandLoader visible={loading} fullScreen minDurationMs={500} />
      <main className="min-h-screen bg-cream-50 text-charcoal-900 flex flex-col sm:justify-center items-center px-3.5 py-4 sm:p-6 sm:py-12 relative">
        <div className="hidden sm:flex absolute top-6 right-6 items-center gap-2">
          <LanguageSwitcher size="sm" />
          <ThemeToggle size="sm" />
        </div>
        <div className="w-full max-w-xl">
          <div className="sm:hidden flex items-center justify-between gap-2 mb-2.5">
            <Link href="/" className="inline-flex shrink-0 group hover:opacity-95 transition">
              <BrandLogo size="sm" showTagline={false} />
            </Link>
            <div className="flex items-center gap-1.5 shrink-0">
              <LanguageSwitcher size="sm" />
              <ThemeToggle size="sm" />
            </div>
          </div>
          <p className="sm:hidden text-xs text-charcoal-600 mb-3 leading-relaxed">
            {dict.pageSubtitle}
          </p>

          <div className="hidden sm:flex text-center mb-8 flex-col items-center">
            <Link href="/" className="inline-flex mb-3 group hover:opacity-95 transition">
              <BrandLogo size="md" />
            </Link>
            <p className="t-body mt-1">{dict.pageSubtitle}</p>
          </div>

          <div className="card p-4 sm:p-8">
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
                <p className="text-xs text-charcoal-400">{verifyDict.pendingSpamTip}</p>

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
                <div className="flex items-center justify-between gap-2 mb-3.5 pb-3 sm:mb-5 sm:pb-4 border-b border-warm-border/60">
                  <h1 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal-900 whitespace-nowrap">
                    {dict.cardTitle}
                  </h1>
                  <span className="t-hand text-base sm:text-xl leading-none shrink-0">
                    {dict.freeBadge}
                  </span>
                </div>

                <RegisterStepper
                  currentStep={step}
                  maxVisitedStep={maxVisitedStep}
                  steps={dict.wizard.steps}
                  stepCounterLabel={interpolate(dict.wizard.stepCounter, {
                    current: step,
                    total: 6,
                  })}
                  onStepSelect={handleStepSelect}
                />

                <div className="mb-3.5 sm:mb-5">
                  <h2 className="font-serif text-lg sm:text-xl font-semibold text-charcoal-900">
                    {stepHeaders[step].title}
                  </h2>
                  <p className="t-body mt-0.5">{stepHeaders[step].subtitle}</p>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="mb-5 p-3.5 rounded-xl bg-dusty-rose-light border border-dusty-rose/30 text-dusty-rose text-sm"
                  >
                    {error}
                  </div>
                )}

                <form noValidate onSubmit={handleFormSubmit} className="space-y-4">
                  <div key={step} className="animate-step-enter space-y-4">
                  {/* ETAPA 1: Tipo do evento */}
                  {step === 1 && (
                    <div className="space-y-2 sm:space-y-2.5">
                      <span className="field-label">{dict.eventTypeLabel}</span>
                      {EVENT_TYPES.map((type) => {
                        const isSelected = eventType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setEventType(type)}
                            className={`w-full flex items-start justify-between gap-3 p-3 sm:p-3.5 rounded-xl border text-left transition active:scale-[0.99] ${
                              isSelected
                                ? 'border-terracotta bg-terracotta-light/70 ring-2 ring-terracotta/20'
                                : 'border-warm-border bg-white hover:bg-cream-50'
                            }`}
                          >
                            <div className="min-w-0">
                              <span className="block text-sm font-semibold text-charcoal-900">
                                {eventTypesShort[type]}
                              </span>
                              <span className="block text-xs text-charcoal-600 mt-0.5 leading-relaxed">
                                {dict.wizard.eventTypeHints[type]}
                              </span>
                            </div>
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-colors ${
                                isSelected
                                  ? 'bg-terracotta text-white'
                                  : 'border border-warm-border bg-cream-50'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* ETAPA 2: Nome dos pais */}
                  {step === 2 && (
                    <div>
                      <label htmlFor="register-parents-name" className="field-label">
                        {dict.parentsLabel}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
                        <input
                          id="register-parents-name"
                          type="text"
                          required
                          autoFocus
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (error) setError('');
                          }}
                          placeholder={dict.parentsPlaceholder}
                          className="field-input pl-9"
                        />
                      </div>
                    </div>
                  )}

                  {/* ETAPA 3: Nome do bebê */}
                  {step === 3 && (
                    <div className="space-y-4">
                      <div className="bg-cream-50 p-3.5 rounded-xl border border-warm-border">
                        <label
                          htmlFor="register-no-name-yet"
                          className="flex items-start gap-3 cursor-pointer select-none"
                        >
                          <input
                            id="register-no-name-yet"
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
                            className="mt-0.5 h-4 w-4 rounded border-warm-border text-terracotta focus:ring-terracotta cursor-pointer accent-terracotta"
                          />
                          <div className="flex-1">
                            <span className="text-sm font-semibold text-charcoal-900 block">
                              {dict.noNameCheckboxTitle}
                            </span>
                            <span className="t-caption block mt-0.5 leading-relaxed">
                              {dict.noNameCheckboxHintBefore}{' '}
                              <em>
                                {dict.noNameCheckboxExamplePrefix}{' '}
                                {name || dict.noNameCheckboxDefaultParents}
                              </em>
                              {dict.noNameCheckboxHintAfter}
                            </span>
                          </div>
                        </label>
                      </div>

                      {!noNameYet && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor="register-boy-name"
                                className="field-label text-dusty-blue font-semibold"
                              >
                                {dict.boyNameLabel}
                              </label>
                              <input
                                id="register-boy-name"
                                type="text"
                                value={boyName}
                                onChange={(e) => setBoyName(e.target.value)}
                                placeholder={dict.boyNamePlaceholder}
                                className="field-input border-dusty-blue/30 focus:border-dusty-blue focus:ring-dusty-blue/20"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="register-girl-name"
                                className="field-label text-dusty-rose font-semibold"
                              >
                                {dict.girlNameLabel}
                              </label>
                              <input
                                id="register-girl-name"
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
                              <label htmlFor="register-baby-name" className="field-label">
                                {dict.singleBabyNameLabel}
                              </label>
                              <input
                                id="register-baby-name"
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
                    </div>
                  )}

                  {/* ETAPA 4: Link público e data */}
                  {step === 4 && (
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <label htmlFor="register-slug" className="field-label mb-0">
                            {dict.slugLabel}
                          </label>
                          {slugManuallyEdited && (
                            <button
                              type="button"
                              onClick={handleResetSlugToAuto}
                              className="inline-flex items-center gap-1 text-xs font-medium text-terracotta hover:text-terracotta-dark underline"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>{dict.suggestSlugButton}</span>
                            </button>
                          )}
                        </div>
                        <div className="relative">
                          <Link2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
                          <input
                            id="register-slug"
                            type="text"
                            required
                            value={slug}
                            onChange={(e) => {
                              handleSlugInputChange(e.target.value);
                              if (error) setError('');
                            }}
                            placeholder={dict.slugPlaceholder}
                            className="field-input pl-9"
                          />
                        </div>
                        <div className="mt-2 rounded-xl border border-warm-border bg-cream-50 px-3.5 py-2.5">
                          <p className="t-caption">
                            {dict.slugPreviewPrefix}{' '}
                            <span className="text-charcoal-900 font-semibold break-all">
                              fralda.online/{slug || dict.slugPreviewPlaceholder}
                            </span>
                          </p>
                        </div>
                        {inlineSlugError && (
                          <p className="text-xs text-dusty-rose mt-1.5">{inlineSlugError}</p>
                        )}
                      </div>

                      <div className="min-w-0">
                        <label htmlFor="register-event-date" className="field-label">
                          {dict.eventDateLabel}
                        </label>
                        <div className="relative w-full min-w-0 overflow-hidden rounded-xl">
                          <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none z-10" />
                          <input
                            id="register-event-date"
                            type="date"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            className="field-input block min-w-0 max-w-full box-border appearance-none pl-9 text-left"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ETAPA 5: E-mail e senha */}
                  {step === 5 && (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="register-email" className="field-label">
                          {dict.emailLabel}
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
                          <input
                            id="register-email"
                            type="email"
                            required
                            autoFocus
                            autoComplete="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (error) setError('');
                            }}
                            placeholder={dict.emailPlaceholder}
                            className="field-input pl-9"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="register-password" className="field-label">
                            {dict.passwordLabel}
                          </label>
                          <div className="relative">
                            <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
                            <input
                              id="register-password"
                              type={showPassword ? 'text' : 'password'}
                              required
                              minLength={6}
                              autoComplete="new-password"
                              value={password}
                              onChange={(e) => {
                                setPassword(e.target.value);
                                if (error) setError('');
                              }}
                              placeholder={dict.passwordPlaceholder}
                              className="field-input pl-9 pr-10"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword((prev) => !prev)}
                              aria-label={
                                showPassword ? dict.wizard.hidePassword : dict.wizard.showPassword
                              }
                              aria-pressed={showPassword}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-charcoal-400 hover:text-charcoal-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
                            >
                              {showPassword ? (
                                <EyeOff className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <Eye className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="register-confirm-password" className="field-label">
                            {dict.confirmPasswordLabel}
                          </label>
                          <div className="relative">
                            <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 pointer-events-none" />
                            <input
                              id="register-confirm-password"
                              type={showConfirmPassword ? 'text' : 'password'}
                              required
                              minLength={6}
                              autoComplete="new-password"
                              value={confirmPassword}
                              onChange={(e) => {
                                setConfirmPassword(e.target.value);
                                if (error) setError('');
                              }}
                              placeholder={dict.confirmPasswordPlaceholder}
                              className="field-input pl-9 pr-10"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword((prev) => !prev)}
                              aria-label={
                                showConfirmPassword
                                  ? dict.wizard.hidePassword
                                  : dict.wizard.showPassword
                              }
                              aria-pressed={showConfirmPassword}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-charcoal-400 hover:text-charcoal-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <Eye className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                          {confirmPassword.length > 0 && password !== confirmPassword && (
                            <p className="text-xs text-dusty-rose mt-1">
                              {dict.passwordMismatchInline}
                            </p>
                          )}
                        </div>
                      </div>

                      <ul className="rounded-xl border border-warm-border bg-cream-50/70 p-3 space-y-1.5">
                        <li className="flex items-center gap-2 text-xs">
                          <span
                            aria-hidden="true"
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              hasMinLength
                                ? 'bg-sage-light text-sage'
                                : 'border border-warm-border bg-white text-charcoal-400'
                            }`}
                          >
                            {hasMinLength && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                          </span>
                          <span
                            className={
                              hasMinLength
                                ? 'font-medium text-charcoal-900'
                                : 'text-charcoal-500'
                            }
                          >
                            {dict.wizard.passwordMinOk}
                          </span>
                        </li>
                        <li className="flex items-center gap-2 text-xs">
                          <span
                            aria-hidden="true"
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              passwordsMatch
                                ? 'bg-sage-light text-sage'
                                : 'border border-warm-border bg-white text-charcoal-400'
                            }`}
                          >
                            {passwordsMatch && <Check className="w-2.5 h-2.5" strokeWidth={3} />}
                          </span>
                          <span
                            className={
                              passwordsMatch
                                ? 'font-medium text-charcoal-900'
                                : 'text-charcoal-500'
                            }
                          >
                            {dict.wizard.passwordMatchOk}
                          </span>
                        </li>
                      </ul>
                    </div>
                  )}

                  {/* ETAPA 6: Revisão Completa */}
                  {step === 6 && (
                    <div className="space-y-4">
                      <RegisterReviewStep
                        form={{
                          eventType,
                          name,
                          noNameYet,
                          babyName,
                          boyName,
                          girlName,
                          slug,
                          eventDate,
                          email,
                          password,
                          confirmPassword,
                        }}
                        locale={locale}
                        eventTypeLabel={eventTypesFull[eventType]}
                        wizard={dict.wizard}
                        error={error}
                        onEditStep={handleEditStep}
                      />

                      <p className="t-caption text-center leading-relaxed pt-1">
                        {dict.legalPrefix}{' '}
                        <Link
                          href="/termos"
                          target="_blank"
                          className="underline hover:text-charcoal-900 transition-colors"
                        >
                          {dict.terms}
                        </Link>{' '}
                        {dict.legalAnd}{' '}
                        <Link
                          href="/privacidade"
                          target="_blank"
                          className="underline hover:text-charcoal-900 transition-colors"
                        >
                          {dict.privacy}
                        </Link>
                        .
                      </p>
                    </div>
                  )}
                  </div>

                  <div className="pt-3 flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3">
                    {step > 1 && (
                      <button
                        type="button"
                        disabled={loading}
                        onClick={handlePreviousStep}
                        className={`btn btn-secondary w-full sm:w-auto px-5 ${
                          step === 6 ? 'min-h-[52px]' : 'min-h-[46px]'
                        }`}
                      >
                        <ArrowLeft className="w-4 h-4 shrink-0" />
                        <span>{dict.wizard.backButton}</span>
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className={
                        step === 6
                          ? 'btn btn-lg btn-primary w-full sm:flex-1 min-h-[52px] px-4 sm:px-6 text-[15px] sm:text-base font-semibold shadow-[0_12px_28px_-8px_rgba(232,122,100,0.55)] hover:-translate-y-0.5 active:scale-[0.98] transition-all group'
                          : 'btn btn-md btn-primary w-full sm:flex-1 min-h-[46px] active:scale-[0.98] transition-all group'
                      }
                    >
                      {step < 6 ? (
                        <>
                          <span>
                            {step === 5 ? dict.wizard.reviewButton : dict.wizard.nextButton}
                          </span>
                          <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                        </>
                      ) : loading ? (
                        <span>{dict.submitting}</span>
                      ) : (
                        <>
                          <span>{dict.wizard.reviewConfirmCta}</span>
                          <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-warm-border/60 text-center">
                  <p className="t-body">
                    {dict.alreadyHaveAccount}{' '}
                    <Link
                      href="/login"
                      className="inline-flex items-center py-2 px-2 -my-1 font-semibold text-charcoal-900 hover:text-terracotta underline underline-offset-4 transition-colors"
                    >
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
