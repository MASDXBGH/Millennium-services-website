"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import {
  PATHWAY_ROUTES,
  type DestinationKey,
  type GoalKey,
} from "@/data/programs";
import { buildWhatsAppUrl } from "@/data/site-config";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useConsultation } from "@/components/providers/ConsultationProvider";

const GOAL_KEYS: GoalKey[] = ["study", "work", "residency", "business"];
const DESTINATION_KEYS: DestinationKey[] = ["uae", "europe", "canada", "uk-australia"];

export function PathwayFinder() {
  const { t } = useLanguage();
  const { openConsultation } = useConsultation();
  const prefersReduced = useReducedMotion();

  const [goal, setGoal] = useState<GoalKey>("study");
  const [destination, setDestination] = useState<DestinationKey>("uae");

  const activeRoute = useMemo(() => {
    return (
      PATHWAY_ROUTES.find((r) => r.goal === goal && r.destination === destination) ??
      PATHWAY_ROUTES[0]
    );
  }, [goal, destination]);

  const whatsappHref = useMemo(() => {
    const goalLabel = t.finder.goals[goal];
    const destLabel = t.finder.destinations[destination];
    return buildWhatsAppUrl(
      `Hello Millennium Advisory, I am interested in: ${goalLabel} in ${destLabel} (${activeRoute.title}). Please share eligibility details.`
    );
  }, [goal, destination, activeRoute.title, t.finder.goals, t.finder.destinations]);

  return (
    <section
      id="pathway-finder"
      aria-labelledby="pathway-finder-heading"
      className="relative z-20 mx-auto -mt-12 max-w-[1400px] px-4 sm:px-6 lg:-mt-16 lg:px-8"
    >
      <div className="rounded-2xl border border-border-hairline bg-white shadow-workbench overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-border-hairline">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="pathway-finder-heading"
                className="font-display text-[clamp(1.375rem,1.8vw,1.625rem)] font-semibold tracking-[-0.02em] text-ink-primary"
              >
                {t.finder.title}
              </h2>
            </div>
            <div className="sig-rule mt-4 mb-6" />

            {/* Step 1: Goal */}
            <div>
              <p className="text-sm font-medium text-ink-secondary mb-2.5">
                {t.finder.step1}
              </p>
              <div
                role="tablist"
                aria-label={t.finder.step1}
                className="grid grid-cols-2 sm:grid-cols-4 rounded-xl border border-border-hairline bg-surface-subtle p-1 gap-1"
              >
                {GOAL_KEYS.map((key) => {
                  const selected = goal === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setGoal(key)}
                      className={`relative rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? "bg-white text-ink-primary shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
                          : "text-ink-secondary hover:text-ink-primary"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="finder-goal-indicator"
                          className="absolute inset-x-3 bottom-1 h-[2px] bg-brand-red"
                          transition={{ duration: prefersReduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                      <span className="relative z-10">{t.finder.goals[key]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Destination */}
            <div className="mt-6">
              <p className="text-sm font-medium text-ink-secondary mb-2.5">
                {t.finder.step2}
              </p>
              <div
                role="tablist"
                aria-label={t.finder.step2}
                className="grid grid-cols-2 sm:grid-cols-4 rounded-xl border border-border-hairline bg-surface-subtle p-1 gap-1"
              >
                {DESTINATION_KEYS.map((key) => {
                  const selected = destination === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setDestination(key)}
                      className={`relative rounded-lg px-2 py-2.5 text-sm font-medium transition-colors cursor-pointer leading-tight ${
                        selected
                          ? "bg-white text-ink-primary shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
                          : "text-ink-secondary hover:text-ink-primary"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="finder-dest-indicator"
                          className="absolute inset-x-3 bottom-1 h-[2px] bg-brand-blue"
                          transition={{ duration: prefersReduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                        />
                      )}
                      <span className="relative z-10">
                        {key === "uk-australia" ? "UK & AU" : t.finder.destinations[key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Result Column (fixed min-height to prevent layout shift) */}
          <div className="bg-surface-subtle/60 p-6 sm:p-8 lg:col-span-6 flex flex-col justify-between min-h-[276px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${goal}-${destination}`}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: prefersReduced ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-brand-blue">
                      {t.finder.step3}
                    </span>
                    <Link
                      href={`/services/${activeRoute.serviceSlug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-ink-secondary hover:text-ink-primary transition-colors"
                    >
                      <span>Program details</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>

                  <h3 className="mt-2 font-display text-[1.25rem] font-semibold leading-snug tracking-[-0.01em] text-ink-primary">
                    {activeRoute.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary max-w-[58ch]">
                    {activeRoute.summary}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-4 border-y border-border-hairline py-3">
                    <div>
                      <p className="text-sm text-ink-muted">{t.finder.timelineLabel}</p>
                      <p className="text-sm font-semibold text-ink-primary tabular">
                        {activeRoute.timeline}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-ink-muted">{t.finder.feeLabel}</p>
                      <p className="text-sm font-semibold text-brand-red tabular">
                        {activeRoute.fee}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {activeRoute.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-primary">
                        <Check className="h-4 w-4 mt-0.5 text-brand-blue shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation({
                        goal,
                        destination,
                        routeTitle: activeRoute.title,
                        source: "Pathway Finder",
                      })
                    }
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-red px-5 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors cursor-pointer"
                  >
                    {t.finder.bookCta}
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border-strong bg-white px-4 text-sm font-medium text-ink-primary hover:border-brand-blue hover:text-brand-blue transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>{t.finder.whatsappCta}</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
