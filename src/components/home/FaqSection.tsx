"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/seo";

interface FaqSectionProps {
  title: string;
  lead: string;
  items: FaqItem[];
  id?: string;
}

export function FaqSection({ title, lead, items, id = "faq" }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-surface-subtle border-t border-border-hairline py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sig-rule mb-5" />
            <h2
              id={`${id}-heading`}
              className="font-display text-[var(--text-heading)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-primary"
            >
              {title}
            </h2>
            <p className="mt-3 text-base text-ink-secondary max-w-[44ch]">
              {lead}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-border-hairline border-y border-border-hairline bg-white rounded-2xl border px-6 sm:px-8">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                  >
                    <h3 className="font-display text-base font-semibold text-ink-primary leading-snug">
                      {item.question}
                    </h3>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 mt-0.5 ${
                        isOpen ? "rotate-180 text-brand-red" : ""
                      }`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-ink-secondary max-w-[68ch]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
