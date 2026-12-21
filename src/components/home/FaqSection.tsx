"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/seo";
import { Reveal } from "@/components/motion/ScrollMotion";

interface FaqSectionProps {
  title: string;
  lead: string;
  items: FaqItem[];
  id?: string;
}

export function FaqSection({ title, lead, items, id = "faq" }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-surface-subtle border-t border-border-hairline py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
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
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8 divide-y divide-border-hairline border-y border-border-hairline bg-white rounded-2xl border px-6 sm:px-8">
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
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: prefersReduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="mt-3 pr-8 text-sm leading-relaxed text-ink-secondary max-w-[68ch]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
