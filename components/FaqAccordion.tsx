'use client';

import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  q: string;
  a: string;
}

export default function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openFaq === idx;
        const panelId = `${baseId}-faq-panel-${idx}`;
        const buttonId = `${baseId}-faq-button-${idx}`;

        return (
          <div
            key={item.q}
            className="rounded-2xl bg-white/90 dark:bg-[#201D24] shadow-subtle border border-warm-border/50 dark:border-[#322C38] overflow-hidden transition"
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenFaq(isOpen ? null : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-cream-50/60 transition cursor-pointer"
            >
              <span className="t-h3">
                {item.q}
              </span>
              <span className="w-8 h-8 rounded-full bg-cream-100 dark:bg-[#28242D] text-terracotta dark:text-[#F49D8B] flex items-center justify-center shrink-0">
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 t-body border-t border-warm-border/40 pt-3">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
