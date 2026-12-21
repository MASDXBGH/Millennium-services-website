"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, MessageCircle, Minus } from "lucide-react";
import { UAE_PACKAGES, type UaePackage } from "@/data/programs";
import { buildWhatsAppUrl } from "@/data/site-config";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { Reveal } from "@/components/motion/ScrollMotion";

function UaeCreditCardVisual() {
  return (
    <div className="relative overflow-hidden rounded-xl bg-[#0e1422] p-5 text-white border border-white/10 shadow-[0_18px_36px_-18px_rgba(11,30,74,0.45)] max-w-[360px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-card-sheen"
      />
      <div className="relative z-10 flex items-center justify-between">
        <div className="h-7 w-10 rounded-[4px] border border-amber-200/40 bg-gradient-to-br from-amber-100/80 to-amber-300/40" />
        <span className="text-sm font-medium text-white/80">UAE Platinum</span>
      </div>
      <p className="relative z-10 mt-7 font-display text-lg font-medium tracking-[0.14em] text-white/95 tabular">
        4532 ···· ···· 9065
      </p>
      <div className="relative z-10 mt-6 flex items-end justify-between">
        <div>
          <p className="text-[13px] text-white/55">Cardholder</p>
          <p className="text-sm font-medium text-white">Daytona Member</p>
        </div>
        <div className="text-right">
          <p className="text-[13px] font-semibold tracking-wider text-white/90">UAE</p>
        </div>
      </div>
    </div>
  );
}

export function UaePackagesSection() {
  const { t } = useLanguage();
  const { openConsultation } = useConsultation();
  const prefersReduced = useReducedMotion();

  const [selectedId, setSelectedId] = useState<UaePackage["id"]>("daytona");
  const active = UAE_PACKAGES.find((p) => p.id === selectedId) ?? UAE_PACKAGES[2];

  const whatsappHref = buildWhatsAppUrl(
    `Hello Millennium Advisory, I would like details about the UAE ${active.name} Package (${active.price}).`
  );

  return (
    <section
      id="uae-packages"
      aria-labelledby="uae-packages-heading"
      className="bg-surface-subtle border-y border-border-hairline py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <h2
              id="uae-packages-heading"
              className="font-display text-[var(--text-heading)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-primary"
            >
              {t.sections.packagesTitle}
            </h2>
            <p className="mt-3 text-base text-ink-secondary max-w-[58ch]">
              {t.sections.packagesLead}
            </p>
          </div>

          {/* Sliding Tab Switcher */}
          <div
            role="tablist"
            aria-label="UAE Study and Career Packages"
            className="inline-grid grid-cols-3 rounded-xl border border-border-hairline bg-white p-1 w-full sm:w-auto sm:min-w-[360px]"
          >
            {UAE_PACKAGES.map((pkg) => {
              const isSelected = pkg.id === selectedId;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(pkg.id)}
                  className={`relative rounded-lg px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isSelected ? "text-white" : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-uae-package"
                      transition={{ duration: prefersReduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-lg bg-brand-navy"
                    />
                  )}
                  <span className="relative z-10">{pkg.name}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Package Card */}
        <div className="mt-10 rounded-2xl border border-border-hairline bg-white p-6 sm:p-8 lg:p-10 min-h-[380px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: prefersReduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-10 lg:grid-cols-12"
            >
              {/* Left Summary & Price */}
              <div className="lg:col-span-5 flex flex-col justify-start">
                <div>
                  <div className="sig-rule mb-5" />
                  <h3 className="font-display text-[1.75rem] font-semibold tracking-[-0.02em] text-ink-primary">
                    {active.name} Package
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-blue">
                    {active.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary max-w-[46ch]">
                    {active.summary}
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border-hairline pt-6">
                    <div>
                      <p className="text-sm text-ink-muted">Package fee</p>
                      <p className="mt-0.5 font-display text-[1.625rem] font-semibold text-brand-red tabular">
                        {active.price}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-ink-muted">Processing time</p>
                      <p className="mt-1.5 text-base font-semibold text-ink-primary tabular">
                        {active.processingTime}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-ink-muted">Residency visa</p>
                      <p className="mt-1 text-sm font-medium text-ink-primary">
                        {active.visaType}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-ink-muted">Scholarship ceiling</p>
                      <p className="mt-1 text-sm font-medium text-ink-primary tabular">
                        {active.scholarship}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-border-hairline">
                  <p className="text-sm text-ink-muted">Payment schedule</p>
                  <p className="mt-1 text-sm font-medium text-ink-primary tabular">
                    {active.paymentPlan}
                  </p>
                </div>
              </div>

              {/* Right Deliverables (+ Signature Card Visual on Daytona) */}
              <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-border-hairline flex flex-col justify-between">
                <div>
                  {active.id === "daytona" && (
                    <div className="mb-8 rounded-xl bg-surface-subtle p-5 sm:p-6 border border-border-hairline grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-7">
                        <UaeCreditCardVisual />
                      </div>
                      <div className="md:col-span-5">
                        <p className="text-sm font-semibold text-brand-red">
                          Daytona signature benefit
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          Dedicated end-to-end assistance with obtaining a UAE Credit Card upon arrival to establish local credit standing.
                        </p>
                      </div>
                    </div>
                  )}

                  <h4 className="font-display text-base font-semibold text-ink-primary">
                    Included deliverables
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {active.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-primary">
                        <Check className="h-4 w-4 mt-1 text-brand-blue shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation({
                        goal: "study",
                        destination: "uae",
                        routeTitle: `UAE ${active.name} Package (${active.price})`,
                        source: `UAE Package: ${active.name}`,
                      })
                    }
                    className="inline-flex h-11 items-center justify-center rounded-lg bg-brand-red px-6 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors cursor-pointer"
                  >
                    Apply for {active.name}
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border-strong bg-white px-5 text-sm font-medium text-ink-primary hover:border-brand-blue hover:text-brand-blue transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>Ask on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tiered Comparison Table with clear Alpha -> Titan -> Daytona visual hierarchy */}
        <div className="mt-8 overflow-x-auto rounded-2xl border border-border-hairline bg-white">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-hairline">
                <th className="w-[26%] px-6 py-5 align-bottom font-medium text-ink-muted bg-white">
                  Tier comparison
                </th>

                {/* Tier 1: Alpha (Entry) */}
                <th
                  onClick={() => setSelectedId("alpha")}
                  className="w-[23%] px-6 py-5 align-bottom border-l border-border-hairline bg-white cursor-pointer hover:bg-surface-subtle/40 transition-colors"
                >
                  <p className="font-display text-base font-semibold text-ink-primary">Alpha</p>
                  <p className="mt-0.5 font-normal text-ink-muted">Student residency</p>
                </th>

                {/* Tier 2: Titan (Career + Study) */}
                <th
                  onClick={() => setSelectedId("titan")}
                  className="w-[24%] px-6 py-5 align-bottom border-l border-border-hairline border-t-[2px] border-t-brand-blue bg-surface-subtle/70 cursor-pointer hover:bg-surface-subtle transition-colors"
                >
                  <p className="font-display text-base font-semibold text-brand-blue">Titan</p>
                  <p className="mt-0.5 font-normal text-ink-secondary">Study + 2-year work</p>
                </th>

                {/* Tier 3: Daytona (Flagship) */}
                <th
                  onClick={() => setSelectedId("daytona")}
                  className="w-[27%] px-6 py-5 align-bottom border-l border-brand-navy border-t-[3px] border-t-brand-red bg-brand-navy text-white cursor-pointer"
                >
                  <p className="font-display text-base font-semibold text-white">Daytona</p>
                  <p className="mt-0.5 font-normal text-white/75">Flagship · 10-day fast track</p>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              <tr>
                <td className="px-6 py-4 text-ink-secondary">Package price</td>
                <td className="px-6 py-4 border-l border-border-hairline font-medium text-ink-primary tabular">
                  AED 7,000
                </td>
                <td className="px-6 py-4 border-l border-border-hairline bg-surface-subtle/50 font-semibold text-ink-primary tabular">
                  AED 10,000
                </td>
                <td className="px-6 py-4 border-l border-brand-navy/15 bg-[#f4f7fc] font-display text-base font-semibold text-brand-red tabular">
                  AED 15,000
                </td>
              </tr>

              <tr>
                <td className="px-6 py-4 text-ink-secondary">Processing time</td>
                <td className="px-6 py-4 border-l border-border-hairline text-ink-secondary tabular">
                  30 days
                </td>
                <td className="px-6 py-4 border-l border-border-hairline bg-surface-subtle/50 text-ink-primary tabular">
                  30 days
                </td>
                <td className="px-6 py-4 border-l border-brand-navy/15 bg-[#f4f7fc] font-semibold text-ink-primary tabular">
                  10 days (fast track)
                </td>
              </tr>

              <tr>
                <td className="px-6 py-4 text-ink-secondary">Visa category</td>
                <td className="px-6 py-4 border-l border-border-hairline text-ink-secondary">
                  1-year UAE student visa
                </td>
                <td className="px-6 py-4 border-l border-border-hairline bg-surface-subtle/50 font-medium text-ink-primary">
                  2-year employment visa
                </td>
                <td className="px-6 py-4 border-l border-brand-navy/15 bg-[#f4f7fc] font-semibold text-ink-primary">
                  2-year employment visa
                </td>
              </tr>

              <tr>
                <td className="px-6 py-4 text-ink-secondary">Scholarship ceiling</td>
                <td className="px-6 py-4 border-l border-border-hairline text-ink-secondary tabular">
                  Up to 25%
                </td>
                <td className="px-6 py-4 border-l border-border-hairline bg-surface-subtle/50 font-medium text-brand-blue tabular">
                  Up to 35%
                </td>
                <td className="px-6 py-4 border-l border-brand-navy/15 bg-[#f4f7fc] font-semibold text-brand-blue tabular">
                  Up to 50%
                </td>
              </tr>

              <tr>
                <td className="px-6 py-4 text-ink-secondary">Arrival flight &amp; 1-month housing</td>
                <td className="px-6 py-4 border-l border-border-hairline text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Minus className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Not included</span>
                  </span>
                </td>
                <td className="px-6 py-4 border-l border-border-hairline bg-surface-subtle/50 text-ink-primary">
                  Pickup, SIM &amp; NOL card
                </td>
                <td className="px-6 py-4 border-l border-brand-navy/15 bg-[#f4f7fc] font-semibold text-brand-blue">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>Flight + 1-month stay</span>
                  </span>
                </td>
              </tr>

              <tr>
                <td className="px-6 py-4 text-ink-secondary">UAE Credit Card assistance</td>
                <td className="px-6 py-4 border-l border-border-hairline text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Minus className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Not included</span>
                  </span>
                </td>
                <td className="px-6 py-4 border-l border-border-hairline bg-surface-subtle/50 text-ink-secondary">
                  UAE bank account only
                </td>
                <td className="px-6 py-4 border-l border-brand-navy/15 bg-[#f4f7fc] font-semibold text-brand-red">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span>Included</span>
                  </span>
                </td>
              </tr>

              <tr>
                <td className="px-6 py-4 text-ink-muted">Select tier</td>
                <td className="px-6 py-4 border-l border-border-hairline">
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation({
                        goal: "study",
                        destination: "uae",
                        routeTitle: "UAE Alpha Package (AED 7,000)",
                        source: "Comparison Table: Alpha",
                      })
                    }
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-border-strong bg-white px-4 text-sm font-medium text-ink-primary hover:border-brand-blue hover:text-brand-blue transition-colors cursor-pointer"
                  >
                    Choose Alpha
                  </button>
                </td>
                <td className="px-6 py-4 border-l border-border-hairline bg-surface-subtle/50">
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation({
                        goal: "study",
                        destination: "uae",
                        routeTitle: "UAE Titan Package (AED 10,000)",
                        source: "Comparison Table: Titan",
                      })
                    }
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-brand-blue bg-white px-4 text-sm font-medium text-brand-blue hover:bg-brand-blue hover:text-white transition-colors cursor-pointer"
                  >
                    Choose Titan
                  </button>
                </td>
                <td className="px-6 py-4 border-l border-brand-navy/15 bg-[#f4f7fc]">
                  <button
                    type="button"
                    onClick={() =>
                      openConsultation({
                        goal: "study",
                        destination: "uae",
                        routeTitle: "UAE Daytona Package (AED 15,000)",
                        source: "Comparison Table: Daytona",
                      })
                    }
                    className="inline-flex h-9 items-center justify-center rounded-lg bg-brand-red px-4 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors cursor-pointer"
                  >
                    Choose Daytona
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
