'use client';

import { Calendar, Check, Globe, Link2, Mail, Pencil, ShieldCheck, User } from 'lucide-react';
import { formatEventDateByLocale, type Locale } from '@/lib/i18n/types';
import {
  formatBabySummary,
  type RegisterFormState,
  type RegisterStep,
} from './registerTypes';

export interface RegisterReviewWizardLabels {
  reviewEventSection: string;
  reviewPageSection: string;
  reviewAccountSection: string;
  reviewEventTypeLabel: string;
  reviewParentsLabel: string;
  reviewBabyLabel: string;
  reviewBabyPending: string;
  reviewLinkLabel: string;
  reviewDateLabel: string;
  reviewDateOptional: string;
  reviewEmailLabel: string;
  reviewPasswordLabel: string;
  reviewPasswordReady: string;
  editButton: string;
  fixLinkAction: string;
  fixEmailAction: string;
}

export interface RegisterReviewStepProps {
  form: RegisterFormState;
  locale: Locale;
  eventTypeLabel: string;
  wizard: RegisterReviewWizardLabels;
  error: string;
  onEditStep: (step: RegisterStep) => void;
}

const BABY_JOINER_BY_LOCALE: Record<Locale, string> = {
  pt: 'ou',
  en: 'or',
  es: 'o',
};

export function RegisterReviewStep({
  form,
  locale,
  eventTypeLabel,
  wizard,
  error,
  onEditStep,
}: RegisterReviewStepProps) {
  const babySummary = formatBabySummary({
    noNameYet: form.noNameYet,
    babyName: form.babyName,
    boyName: form.boyName,
    girlName: form.girlName,
    pendingLabel: wizard.reviewBabyPending,
    joiner: BABY_JOINER_BY_LOCALE[locale],
  });

  const formattedDate = form.eventDate.trim()
    ? formatEventDateByLocale(`${form.eventDate.trim()}T12:00:00.000Z`, locale)
    : '';
  const displayDate = formattedDate || wizard.reviewDateOptional;

  const normalizedError = error.toLowerCase();
  const hasLinkError =
    normalizedError.includes('link') ||
    normalizedError.includes('slug') ||
    normalizedError.includes('enlace');
  const hasEmailError =
    normalizedError.includes('e-mail') ||
    normalizedError.includes('email') ||
    normalizedError.includes('correo');

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-warm-border bg-cream-100 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-terracotta-light text-terracotta">
            <Globe className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-charcoal-500">
              {wizard.reviewLinkLabel}
            </p>
            <p className="mt-0.5 break-all font-serif text-base font-semibold text-charcoal-900 sm:text-lg">
              fralda.online/{form.slug}
            </p>
          </div>
        </div>
      </div>

      {(hasLinkError || hasEmailError) && (
        <div className="flex flex-wrap gap-2">
          {hasLinkError && (
            <button
              type="button"
              onClick={() => onEditStep(4)}
              className="btn btn-sm btn-secondary text-xs"
            >
              <Link2 className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>{wizard.fixLinkAction}</span>
            </button>
          )}
          {hasEmailError && (
            <button
              type="button"
              onClick={() => onEditStep(5)}
              className="btn btn-sm btn-secondary text-xs"
            >
              <Mail className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>{wizard.fixEmailAction}</span>
            </button>
          )}
        </div>
      )}

      {/* Bloco 1: Sobre o Chá (Modalidade = etapa 1, Pais = etapa 2, Bebê = etapa 3) */}
      <section className="rounded-xl border border-warm-border bg-cream-50/70 p-4">
        <div className="mb-3 flex items-center gap-2 border-b border-warm-border/60 pb-2.5">
          <User className="h-4 w-4 text-charcoal-500" aria-hidden="true" />
          <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-600">
            {wizard.reviewEventSection}
          </h2>
        </div>

        <dl className="space-y-2.5 text-sm">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <dt className="text-xs text-charcoal-500">{wizard.reviewEventTypeLabel}</dt>
            <dd className="flex items-center justify-between gap-2 sm:justify-end">
              <span className="font-medium text-charcoal-900">{eventTypeLabel}</span>
              <button
                type="button"
                onClick={() => onEditStep(1)}
                aria-label={`${wizard.editButton} - ${wizard.reviewEventTypeLabel}`}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta-light/70 hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 shrink-0"
              >
                <Pencil className="h-3 w-3" aria-hidden="true" />
                <span>{wizard.editButton}</span>
              </button>
            </dd>
          </div>

          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <dt className="text-xs text-charcoal-500">{wizard.reviewParentsLabel}</dt>
            <dd className="flex items-center justify-between gap-2 sm:justify-end min-w-0">
              <span className="break-words font-medium text-charcoal-900">
                {form.name.trim()}
              </span>
              <button
                type="button"
                onClick={() => onEditStep(2)}
                aria-label={`${wizard.editButton} - ${wizard.reviewParentsLabel}`}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta-light/70 hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 shrink-0"
              >
                <Pencil className="h-3 w-3" aria-hidden="true" />
                <span>{wizard.editButton}</span>
              </button>
            </dd>
          </div>

          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <dt className="text-xs text-charcoal-500">{wizard.reviewBabyLabel}</dt>
            <dd className="flex items-center justify-between gap-2 sm:justify-end min-w-0">
              <span className="break-words font-medium text-charcoal-900">
                {babySummary}
              </span>
              <button
                type="button"
                onClick={() => onEditStep(3)}
                aria-label={`${wizard.editButton} - ${wizard.reviewBabyLabel}`}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta-light/70 hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 shrink-0"
              >
                <Pencil className="h-3 w-3" aria-hidden="true" />
                <span>{wizard.editButton}</span>
              </button>
            </dd>
          </div>
        </dl>
      </section>

      {/* Bloco 2: Sua Página Pública (etapa 4) */}
      <section className="rounded-xl border border-warm-border bg-cream-50/70 p-4">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-warm-border/60 pb-2.5">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-charcoal-500" aria-hidden="true" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-600">
              {wizard.reviewPageSection}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onEditStep(4)}
            aria-label={`${wizard.editButton} - ${wizard.reviewPageSection}`}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta-light/70 hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
          >
            <Pencil className="h-3 w-3" aria-hidden="true" />
            <span>{wizard.editButton}</span>
          </button>
        </div>

        <dl className="space-y-2 text-sm">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <dt className="text-xs text-charcoal-500">{wizard.reviewLinkLabel}</dt>
            <dd className="break-all font-medium text-charcoal-900 sm:text-right">
              fralda.online/{form.slug}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <dt className="text-xs text-charcoal-500">{wizard.reviewDateLabel}</dt>
            <dd className="font-medium tabular-nums text-charcoal-900 sm:text-right">
              {displayDate}
            </dd>
          </div>
        </dl>
      </section>

      {/* Bloco 3: Dados de Acesso (etapa 5) */}
      <section className="rounded-xl border border-warm-border bg-cream-50/70 p-4">
        <div className="mb-3 flex items-center justify-between gap-2 border-b border-warm-border/60 pb-2.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-charcoal-500" aria-hidden="true" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal-600">
              {wizard.reviewAccountSection}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onEditStep(5)}
            aria-label={`${wizard.editButton} - ${wizard.reviewAccountSection}`}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta-light/70 hover:text-terracotta-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40"
          >
            <Pencil className="h-3 w-3" aria-hidden="true" />
            <span>{wizard.editButton}</span>
          </button>
        </div>

        <dl className="space-y-2 text-sm">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <dt className="text-xs text-charcoal-500">{wizard.reviewEmailLabel}</dt>
            <dd className="break-all font-medium text-charcoal-900 sm:text-right">
              {form.email.trim()}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <dt className="text-xs text-charcoal-500">{wizard.reviewPasswordLabel}</dt>
            <dd className="sm:text-right">
              <span className="inline-flex items-center gap-1 rounded-full bg-sage-light px-2.5 py-0.5 text-xs font-semibold text-sage">
                <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                <span>{wizard.reviewPasswordReady}</span>
              </span>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

export default RegisterReviewStep;
