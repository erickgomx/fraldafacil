'use client';

import Link from 'next/link';
import { ArrowLeft, FileText, AlertCircle } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import { useI18n } from '@/components/LanguageProvider';
import { legalDict } from '@/lib/i18n/dictionaries/legal';

export default function TermosClient() {
  const { locale } = useI18n();
  const root = legalDict[locale];
  const dict = root.terms;

  return (
    <div className="min-h-screen bg-cream-50 text-charcoal-900 font-sans">
      <header className="border-b border-warm-border bg-white/80 backdrop-blur-md sticky top-0 z-30 px-3.5 sm:px-6 py-3.5 sm:py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          <Link href="/" className="inline-flex items-center gap-2 group shrink-0">
            <BrandLogo size="sm" showTagline={false} className="sm:hidden" />
            <BrandLogo size="sm" className="hidden sm:inline-flex" />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Link
              href="/"
              aria-label={root.backHome}
              title={root.backHome}
              className="btn btn-sm btn-ghost w-9 px-0 sm:w-auto sm:px-4"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{root.backHome}</span>
            </Link>
            <LanguageSwitcher size="sm" />
            <ThemeToggle size="sm" />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 sm:py-16">
        <div className="mb-12">
          <div className="badge bg-cream-100 border border-warm-border text-charcoal-600 gap-1.5 px-3 py-1 mb-4">
            <FileText className="w-3.5 h-3.5 text-charcoal-700" />
            <span>{dict.badge}</span>
          </div>

          <h1 className="t-h1 mb-4">
            {dict.title}
          </h1>

          <p className="t-body max-w-2xl">
            {dict.intro}
          </p>

          <p className="t-caption mt-3">
            {root.lastUpdatedLabel} {root.lastUpdatedValue}
          </p>
        </div>

        <div className="card space-y-10 p-8 sm:p-12 text-charcoal-700 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="t-h3 flex items-center gap-2">
              <span className="text-charcoal-400 tabular-nums text-sm">01.</span>
              <span>{dict.s1Title}</span>
            </h2>
            <p>
              {dict.s1P1Before ? `${dict.s1P1Before} ` : ''}
              <strong>{dict.s1P1Brand}</strong> {dict.s1P1Mid}{' '}
              <a href="https://fralda.online" className="text-charcoal-900 underline font-medium">
                fralda.online
              </a>
              {dict.s1P1After}
            </p>
            <p>{dict.s1P2}</p>
            <p className="text-charcoal-600">{dict.s1Operator}</p>
          </section>

          <section className="space-y-3 pt-6 border-t border-warm-border/60">
            <h2 className="t-h3 flex items-center gap-2">
              <span className="text-charcoal-400 tabular-nums text-sm">02.</span>
              <span>{dict.s2Title}</span>
            </h2>
            <p>
              {dict.s2IntroBefore} <strong>{dict.s2IntroBold}</strong> {dict.s2IntroAfter}
            </p>
            <ul className="list-disc list-inside space-y-1 text-charcoal-600">
              {dict.s2List.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{dict.s2Outro}</p>
          </section>

          <section className="space-y-3 pt-6 border-t border-warm-border/60">
            <h2 className="t-h3 flex items-center gap-2">
              <span className="text-charcoal-400 tabular-nums text-sm">03.</span>
              <span>{dict.s3Title}</span>
            </h2>
            <p>{dict.s3Intro}</p>

            <div className="p-4 rounded-xl bg-cream-50 border border-warm-border/80 space-y-2 mt-2">
              <p className="t-caption font-semibold text-charcoal-900">
                {dict.s3BoxTitle}
              </p>
              <ul className="list-disc list-inside space-y-1 text-charcoal-600 text-sm">
                {dict.s3BoxItems.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong> {item.text}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-3">{dict.s3OptionsIntro}</p>
            <ul className="list-disc list-inside space-y-1 text-charcoal-600">
              {dict.s3Options.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong> {item.text}
                </li>
              ))}
            </ul>
            <p>
              {dict.s3OutroBefore} <strong>{dict.s3OutroMp}</strong> {dict.s3OutroAfter}
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-warm-border/60">
            <h2 className="t-h3 flex items-center gap-2">
              <span className="text-charcoal-400 tabular-nums text-sm">04.</span>
              <span>{dict.s4Title}</span>
            </h2>
            <p>{dict.s4Intro}</p>
            <div className="space-y-2 mt-2">
              {dict.s4Forbidden.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2 p-2.5 rounded-lg bg-dusty-rose-light border border-dusty-rose/20 text-sm text-dusty-rose"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-2">{dict.s4Outro}</p>
          </section>

          <section className="space-y-3 pt-6 border-t border-warm-border/60">
            <h2 className="t-h3 flex items-center gap-2">
              <span className="text-charcoal-400 tabular-nums text-sm">05.</span>
              <span>{dict.s5Title}</span>
            </h2>
            <p>{dict.s5Body}</p>
          </section>

          <section className="space-y-3 pt-6 border-t border-warm-border/60">
            <h2 className="t-h3 flex items-center gap-2">
              <span className="text-charcoal-400 tabular-nums text-sm">06.</span>
              <span>{dict.s6Title}</span>
            </h2>
            <p>
              {dict.s6Body}{' '}
              <strong className="text-charcoal-900">ifraldaonline@gmail.com</strong>.
            </p>
          </section>

          <section className="space-y-3 pt-6 border-t border-warm-border/60">
            <h2 className="t-h3 flex items-center gap-2">
              <span className="text-charcoal-400 tabular-nums text-sm">07.</span>
              <span>{dict.s7Title}</span>
            </h2>
            <p>{dict.s7Body}</p>
          </section>
        </div>

        <div className="mt-12 text-center t-caption">
          <p>
            {dict.footerPrompt}{' '}
            <a href="mailto:ifraldaonline@gmail.com" className="text-charcoal-900 font-medium underline">
              ifraldaonline@gmail.com
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
