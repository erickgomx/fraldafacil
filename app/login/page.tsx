'use client';

import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import BrandLoader from '@/components/BrandLoader';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useI18n } from '@/components/LanguageProvider';
import { authDict } from '@/lib/i18n/dictionaries/auth';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { locale } = useI18n();
  const dict = authDict[locale].login;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unverifiedEmail, setUnverifiedEmail] = useState('');
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get('reset') === 'success') {
      setResetSuccess(true);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setUnverifiedEmail('');
    setResendMessage('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 403 && data.code === 'EMAIL_NOT_VERIFIED') {
          setUnverifiedEmail(data.email || email.trim().toLowerCase());
        }
        throw new Error(data.error || dict.errorFallback);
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

  return (
    <>
      <BrandLoader visible={loading} fullScreen minDurationMs={500} />
      <div className="card p-8">
        <h1 className="t-h1 mb-6">
          {dict.cardTitle}
        </h1>

        {resetSuccess && (
          <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>{dict.resetSuccess}</span>
          </div>
        )}

        {error && (
          <div className="mb-5 p-3 rounded-lg bg-dusty-rose-light border border-dusty-rose/30 text-dusty-rose text-sm space-y-2">
            <p>{error}</p>
            {unverifiedEmail && (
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
                      body: JSON.stringify({ email: unverifiedEmail }),
                    });
                    const d = await r.json();
                    setResendMessage(d.message || dict.resendSuccess);
                  } finally {
                    setResending(false);
                  }
                }}
                className="text-xs font-semibold underline underline-offset-2 text-charcoal-900 hover:opacity-80"
              >
                {resending ? dict.resending : dict.resendPrompt}
              </button>
            )}
          </div>
        )}

        {resendMessage && (
          <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
            {resendMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="field-label mb-0">
                {dict.passwordLabel}
              </label>
              <Link
                href="/recuperar-senha"
                className="text-xs text-charcoal-500 hover:text-charcoal-900 underline underline-offset-2 transition"
              >
                {dict.forgotPassword}
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="field-input pl-9"
              />
            </div>
          </div>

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
        </form>

        <div className="mt-6 pt-5 border-t border-warm-border/60 text-center">
          <p className="t-body">
            {dict.noAccountPrompt}{' '}
            <Link href="/cadastro" className="font-medium text-charcoal-900 underline underline-offset-2">
              {dict.createAccountLink}
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default function LoginPage() {
  const { locale } = useI18n();
  const dict = authDict[locale].login;

  return (
    <main className="min-h-screen bg-cream-50 text-charcoal-900 flex flex-col justify-center items-center p-6 pt-20 sm:pt-12 relative">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2">
        <LanguageSwitcher size="sm" />
        <ThemeToggle size="sm" />
      </div>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-2 group">
            <BrandLogo size="md" />
          </Link>
          <p className="t-body mt-2">
            {dict.pageSubtitle}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="card p-12 flex items-center justify-center">
              <BrandLoader fullScreen={false} />
            </div>
          }
        >
          <LoginForm />
        </Suspense>

        <div className="mt-8 text-center text-xs text-charcoal-400 space-x-3">
          <Link href="/termos" className="hover:text-charcoal-700 transition-colors">
            {dict.terms}
          </Link>
          <span>·</span>
          <Link href="/privacidade" className="hover:text-charcoal-700 transition-colors">
            {dict.privacy}
          </Link>
        </div>
      </div>
    </main>
  );
}
