"use client";

import { useState } from "react";
import { CASE_OUTCOMES, type CaseOutcome } from "@/data/programs";
import { useLanguage } from "@/components/providers/LanguageProvider";

type FilterKey = "all" | CaseOutcome["category"];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "student", label: "Student visas" },
  { key: "work", label: "Work permits" },
  { key: "refusal", label: "Refusals" },
  { key: "business", label: "Business setup" },
];

export function ClientOutcomesSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>("all");

  const visible =
    filter === "all"
      ? CASE_OUTCOMES
      : CASE_OUTCOMES.filter((item) => item.category === filter);

  return (
    <section
      id="outcomes"
      aria-labelledby="outcomes-heading"
      className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[660px]">
          <h2
            id="outcomes-heading"
            className="font-display text-[var(--text-heading)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-primary"
          >
            {t.sections.outcomesTitle}
          </h2>
          <p className="mt-3 text-base text-ink-secondary max-w-[58ch]">
            {t.sections.outcomesLead}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter client outcomes"
          className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1 rounded-xl border border-border-hairline bg-surface-subtle p-1 w-full lg:w-auto shrink-0"
        >
          {FILTERS.map((item) => {
            const active = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.key)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? "bg-white text-ink-primary shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
                    : "text-ink-secondary hover:text-ink-primary"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((record) => (
          <article
            key={record.id}
            className="flex flex-col justify-between rounded-2xl border border-border-hairline bg-white p-6"
          >
            <div>
              <div className="sig-rule mb-4" />
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-medium text-brand-blue">{record.categoryLabel}</span>
                <span className="text-ink-muted tabular shrink-0">{record.timeline}</span>
              </div>

              <h3 className="mt-3 font-display text-[1.125rem] font-semibold tracking-[-0.015em] text-ink-primary">
                {record.corridor}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-primary">
                {record.outcome}
              </p>

              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {record.note}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-border-hairline text-sm text-ink-muted">
              {record.clientProfile}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
