'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  q: string;
  a: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openFaq === idx;
        return (
          <div
            key={idx}
            className="rounded-2xl bg-white border border-warm-border overflow-hidden transition shadow-subtle"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenFaq(isOpen ? null : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-cream-50/60 transition cursor-pointer"
            >
              <span className="font-serif text-base sm:text-lg text-charcoal-900">
                {item.q}
              </span>
              <span className="w-8 h-8 rounded-full bg-cream-100 dark:bg-stone-800 text-terracotta dark:text-[#E3A088] flex items-center justify-center shrink-0">
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm text-charcoal-600 leading-relaxed border-t border-warm-border/40 pt-3">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
