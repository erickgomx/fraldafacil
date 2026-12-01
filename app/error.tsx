'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, Home, RotateCcw } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import { useI18n } from '@/components/LanguageProvider';
import { commonDict } from '@/lib/i18n/dictionaries/common';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { locale } = useI18n();
  const dict = commonDict[locale].errorPage;

  useEffect(() => {
    console.error('Erro inesperado na aplicação:', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-cream-50 text-charcoal-900 flex flex-col justify-center items-center p-6 pt-20 sm:pt-12 relative">
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <LanguageSwitcher size="sm" />
        <ThemeToggle size="sm" />
      </div>

      <div className="w-full max-w-md text-center space-y-6">
        <Link href="/" className="inline-flex justify-center group">
          <BrandLogo size="md" />
        </Link>

        <div className="card p-8 sm:p-10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-dusty-rose-light border border-dusty-rose/30 text-dusty-rose mx-auto flex items-center justify-center">
            <AlertCircle className="w-5 h-5" />
          </div>

          <div>
            <span className="t-caption font-semibold block mb-1">
              {dict.eyebrow}
            </span>
            <h1 className="t-h1">
              {dict.title}
            </h1>
            <p className="t-body mt-2">
              {dict.description}
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
            <button
              type="button"
              onClick={reset}
              className="btn btn-md btn-primary"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{dict.retry}</span>
            </button>

            <Link
              href="/"
              className="btn btn-md btn-secondary"
            >
              <Home className="w-4 h-4" />
              <span>{dict.goHome}</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
