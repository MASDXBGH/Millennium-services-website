"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site-config";
import type { DestinationKey, GoalKey } from "@/data/programs";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useConsultation } from "@/components/providers/ConsultationProvider";

export function ConsultationModal() {
  const { t } = useLanguage();
  const { isOpen, prefill, closeConsultation } = useConsultation();
  const prefersReduced = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState<GoalKey>("study");
  const [destination, setDestination] = useState<DestinationKey>("uae");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [refCode, setRefCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) {
      if (prefill.goal) setGoal(prefill.goal);
      if (prefill.destination) setDestination(prefill.destination);
      setStatus("idle");
      setErrorMsg("");
      setRefCode("");
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeConsultation();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeConsultation]);

  const whatsappHref = buildWhatsAppUrl(
    `Hello Millennium Advisory, I am ${name || "inquiring"} regarding ${
      prefill.routeTitle ?? `${t.finder.goals[goal]} in ${t.finder.destinations[destination]}`
    }. ${notes ? `Notes: ${notes}` : ""}`
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          goal,
          destination,
          routeTitle: prefill.routeTitle ?? "",
          source: prefill.source ?? "Consultation Modal",
          notes,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error ?? "Unable to submit request.");
      }
      setRefCode(data.reference ?? "MAS-2026");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try WhatsApp.");
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.16 }}
            onClick={closeConsultation}
            className="absolute inset-0 bg-brand-navy/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-2xl border border-border-hairline bg-white p-6 sm:p-8 shadow-workbench"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-3 h-[2px] w-8 bg-brand-red" aria-hidden="true" />
                <h2
                  id="consultation-modal-title"
                  className="font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-ink-primary"
                >
                  {t.modal.title}
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">{t.modal.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={closeConsultation}
                aria-label={t.modal.close}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-hairline text-ink-secondary hover:text-ink-primary hover:border-border-strong transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {prefill.routeTitle && status !== "success" && (
              <div className="mt-5 rounded-lg bg-surface-subtle border border-border-hairline px-4 py-3 text-sm">
                <span className="text-ink-muted">Selected route: </span>
                <span className="font-medium text-ink-primary">{prefill.routeTitle}</span>
              </div>
            )}

            {status === "success" ? (
              <div className="mt-6 rounded-xl border border-border-hairline bg-surface-subtle p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-white">
                  <Check className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-primary">
                  {t.modal.successTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {t.modal.successBody}
                </p>
                <p className="mt-3 text-sm text-ink-primary tabular">
                  Reference: <span className="font-semibold">{refCode}</span>
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={closeConsultation}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-navy px-5 text-sm font-medium text-white hover:bg-brand-navy-elevated transition-colors cursor-pointer"
                  >
                    {t.modal.close}
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border-strong bg-white px-4 text-sm font-medium text-ink-primary hover:border-brand-blue hover:text-brand-blue transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    <span>{t.finder.whatsappCta}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label>
                    Website
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </label>
                </div>

                <div>
                  <label htmlFor="modal-name" className="block text-sm font-medium text-ink-primary mb-1.5">
                    {t.modal.nameLabel}
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 w-full rounded-lg border border-border-strong bg-white px-3.5 text-sm text-ink-primary focus:border-brand-blue focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="modal-email" className="block text-sm font-medium text-ink-primary mb-1.5">
                      {t.modal.emailLabel}
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-11 w-full rounded-lg border border-border-strong bg-white px-3.5 text-sm text-ink-primary focus:border-brand-blue focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="modal-phone" className="block text-sm font-medium text-ink-primary mb-1.5">
                      {t.modal.phoneLabel}
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 50 000 0000"
                      className="h-11 w-full rounded-lg border border-border-strong bg-white px-3.5 text-sm text-ink-primary tabular focus:border-brand-blue focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="modal-goal" className="block text-sm font-medium text-ink-primary mb-1.5">
                      {t.modal.goalLabel}
                    </label>
                    <select
                      id="modal-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value as GoalKey)}
                      className="h-11 w-full rounded-lg border border-border-strong bg-white px-3 text-sm text-ink-primary focus:border-brand-blue focus:outline-none"
                    >
                      <option value="study">{t.finder.goals.study}</option>
                      <option value="work">{t.finder.goals.work}</option>
                      <option value="residency">{t.finder.goals.residency}</option>
                      <option value="business">{t.finder.goals.business}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="modal-dest" className="block text-sm font-medium text-ink-primary mb-1.5">
                      {t.modal.destinationLabel}
                    </label>
                    <select
                      id="modal-dest"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value as DestinationKey)}
                      className="h-11 w-full rounded-lg border border-border-strong bg-white px-3 text-sm text-ink-primary focus:border-brand-blue focus:outline-none"
                    >
                      <option value="uae">{t.finder.destinations.uae}</option>
                      <option value="europe">{t.finder.destinations.europe}</option>
                      <option value="canada">{t.finder.destinations.canada}</option>
                      <option value="uk-australia">{t.finder.destinations["uk-australia"]}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="modal-notes" className="block text-sm font-medium text-ink-primary mb-1.5">
                    {t.modal.notesLabel}
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-lg border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink-primary focus:border-brand-blue focus:outline-none resize-none"
                  />
                </div>

                {status === "error" && (
                  <p className="text-sm text-brand-red" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-brand-red px-5 text-sm font-medium text-white hover:bg-brand-red-hover disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {status === "submitting" ? t.modal.submitting : t.modal.submit}
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border-strong bg-white px-4 text-sm font-medium text-ink-primary hover:border-brand-blue hover:text-brand-blue transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
