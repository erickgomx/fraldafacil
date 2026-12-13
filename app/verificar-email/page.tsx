'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle2, AlertCircle, ArrowRight, Mail } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import BrandLoader from '@/components/BrandLoader';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useI18n } from '@/components/LanguageProvider';
import { authDict } from '@/lib/i18n/dictionaries/auth';

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const { locale } = useI18n();
  const dict = authDict[locale].verifyEmail;

  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>(
    token ? 'verifying' : 'error'
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [resendEmail, setResendEmail] = useState('');
  const [resending, setResending] = useState(false);
  const [resendFeedback, setResendFeedback] = useState('');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/auth/verify-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token }),
        });
        const data = await res.json();
        if (cancelled) return;

        if (!res.ok) {
          setErrorMsg(data.error || dict.invalidBody);
          setStatus('error');
          return;
        }

        setStatus('success');
        setTimeout(() => {
          router.push('/painel');
          router.refresh();
        }, 1800);
      } catch {
        if (!cancelled) {
          setErrorMsg(dict.invalidBody);
          setStatus('error');
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token, router, dict.invalidBody]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resendEmail.trim()) return;
    setResending(true);
    setResendFeedback('');
    try {
      const res = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: resendEmail.trim() }),
      });
      const data = await res.json();
      setResendFeedback(data.message || dict.resendSent);
    } finally {
      setResending(false);
    }
  };

  if (status === 'verifying') {
    return (
      <div className="text-center space-y-4">
        <BrandLoader fullScreen={false} />
        <h1 className="t-h1">{dict.verifyingTitle}</h1>
        <p className="t-body">{dict.verifyingBody}</p>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h1 className="t-h1">{dict.successTitle}</h1>
        <p className="t-body">{dict.successBody}</p>
        <div className="pt-2">
          <Link href="/painel" className="btn btn-md btn-primary w-full">
            <span>{dict.goToPanel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center space-y-4">
      <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h1 className="t-h1">{dict.invalidTitle}</h1>
      <p className="t-body">{errorMsg || dict.invalidBody}</p>

      <form onSubmit={handleResend} className="space-y-3 pt-2 text-left">
        <div className="relative">
          <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <input
            type="email"
            required
            value={resendEmail}
            onChange={(e) => setResendEmail(e.target.value)}
            placeholder={dict.resendEmailPlaceholder}
            className="field-input pl-9"
          />
        </div>
        <button
          type="submit"
          disabled={resending}
          className="btn btn-md btn-primary w-full"
        >
          {resending ? dict.resendingButton : dict.resendButton}
        </button>
      </form>

      {resendFeedback && (
        <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
          {resendFeedback}
        </p>
      )}

      <div className="pt-2">
        <Link href="/login" className="text-xs text-charcoal-500 hover:text-charcoal-900 underline">
          {dict.goToLogin}
        </Link>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  const { locale } = useI18n();
  const dict = authDict[locale].verifyEmail;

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
          <p className="t-body mt-2">{dict.pageSubtitle}</p>
        </div>

        <div className="card p-8">
          <Suspense
            fallback={
              <div className="p-6 flex items-center justify-center">
                <BrandLoader fullScreen={false} />
              </div>
            }
          >
            <VerifyEmailContent />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
