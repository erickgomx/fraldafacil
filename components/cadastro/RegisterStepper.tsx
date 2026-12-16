'use client';

import { Check } from 'lucide-react';
import type { RegisterStep } from './registerTypes';

export interface RegisterStepperProps {
  currentStep: RegisterStep;
  maxVisitedStep: RegisterStep;
  steps: readonly [string, string, string, string, string, string];
  stepCounterLabel: string;
  onStepSelect: (step: RegisterStep) => void;
}

const STEP_NUMBERS: readonly RegisterStep[] = [1, 2, 3, 4, 5, 6];

export function RegisterStepper({
  currentStep,
  maxVisitedStep,
  steps,
  stepCounterLabel,
  onStepSelect,
}: RegisterStepperProps) {
  const progressPercent = (currentStep / 6) * 100;

  return (
    <div className="mb-4 sm:mb-6 space-y-2.5 sm:space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 tabular-nums">
          {stepCounterLabel}
        </span>
        <span className="text-xs font-medium text-charcoal-500 tabular-nums">
          {Math.round(progressPercent)}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={6}
        aria-label={stepCounterLabel}
        className="h-1.5 w-full overflow-hidden rounded-full bg-cream-200 dark:bg-[#3A3342]"
      >
        <div
          className="h-full rounded-full bg-terracotta transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <nav aria-label={stepCounterLabel}>
        <ol className="grid grid-cols-6 gap-0.5 sm:gap-1.5">
          {STEP_NUMBERS.map((stepNumber, index) => {
            const label = steps[index];
            const isActive = stepNumber === currentStep;
            const isCompleted = stepNumber < currentStep;
            const isSelectable = stepNumber <= maxVisitedStep;

            return (
              <li key={stepNumber} className="min-w-0">
                <button
                  type="button"
                  disabled={!isSelectable}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => {
                    if (isSelectable) {
                      onStepSelect(stepNumber);
                    }
                  }}
                  className={`group flex w-full flex-col items-center gap-1 rounded-xl px-0.5 py-1.5 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 ${
                    isSelectable
                      ? 'cursor-pointer hover:bg-cream-100/70'
                      : 'cursor-not-allowed opacity-55'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full text-[11px] sm:text-xs font-semibold tabular-nums transition-colors ${
                      isActive
                        ? 'bg-terracotta text-white ring-4 ring-terracotta/15'
                        : isCompleted
                          ? 'border border-sage/30 bg-sage-light text-sage'
                          : isSelectable
                            ? 'border border-warm-border bg-cream-100 text-charcoal-800 group-hover:border-terracotta/50'
                            : 'border border-warm-border/70 bg-cream-50 text-charcoal-400'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" strokeWidth={2.5} aria-hidden="true" />
                    ) : (
                      stepNumber
                    )}
                  </span>
                  <span
                    className={`w-full truncate text-[10px] sm:text-xs leading-tight ${
                      isActive
                        ? 'font-semibold text-charcoal-900'
                        : isSelectable
                          ? 'font-medium text-charcoal-700'
                          : 'text-charcoal-400'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}

export default RegisterStepper;
