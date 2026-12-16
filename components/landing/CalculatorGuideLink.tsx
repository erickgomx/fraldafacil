'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/components/LanguageProvider';
import { landingDict } from '@/lib/i18n/dictionaries/landing';

export function CalculatorGuideLink() {
  const { locale } = useI18n();
  const label = landingDict[locale].home.calculatorGuideLink;

  return (
    <div className="mt-6 text-center">
      <Link
        href="/calculadora-de-fraldas"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark transition group"
      >
        <span>{label}</span>
        <ArrowRight
          className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}

export default CalculatorGuideLink;
