"use client";

import { useState, type FormEvent } from "react";
import { Check, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site-config";
import type { DestinationKey, GoalKey } from "@/data/programs";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState<GoalKey>("study");
  const [destination, setDestination] = useState<DestinationKey>("uae");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [refCode, setRefCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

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
          source: "Contact Page Form",
          notes,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Unable to submit request.");
      setRefCode(data.reference ?? "MAS-2026");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Unable to submit right now.");
    }
  }

  const whatsappHref = buildWhatsAppUrl(
    `Hello Millennium Advisory, I am ${name || "inquiring"} regarding ${goal} in ${destination}.`
  );

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-border-hairline bg-surface-subtle p-8">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-white">
          <Check className="h-5 w-5" strokeWidth={2} />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-ink-primary">
          Consultation request received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          Our Business Bay advisory desk will contact you within one business day. Reference:{" "}
          <span className="font-semibold text-ink-primary tabular">{refCode}</span>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-ink-primary mb-1.5">
          Full name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-11 w-full rounded-lg border border-border-strong bg-white px-3.5 text-sm text-ink-primary focus:border-brand-blue focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink-primary mb-1.5">
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 w-full rounded-lg border border-border-strong bg-white px-3.5 text-sm text-ink-primary focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-ink-primary mb-1.5">
            Phone or WhatsApp
          </label>
          <input
            id="contact-phone"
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
          <label htmlFor="contact-goal" className="block text-sm font-medium text-ink-primary mb-1.5">
            Primary goal
          </label>
          <select
            id="contact-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value as GoalKey)}
            className="h-11 w-full rounded-lg border border-border-strong bg-white px-3 text-sm text-ink-primary focus:border-brand-blue focus:outline-none"
          >
            <option value="study">Study</option>
            <option value="work">Work</option>
            <option value="residency">Residency</option>
            <option value="business">Business setup</option>
          </select>
        </div>
        <div>
          <label htmlFor="contact-dest" className="block text-sm font-medium text-ink-primary mb-1.5">
            Preferred destination
          </label>
          <select
            id="contact-dest"
            value={destination}
            onChange={(e) => setDestination(e.target.value as DestinationKey)}
            className="h-11 w-full rounded-lg border border-border-strong bg-white px-3 text-sm text-ink-primary focus:border-brand-blue focus:outline-none"
          >
            <option value="uae">UAE</option>
            <option value="europe">Europe</option>
            <option value="canada">Canada</option>
            <option value="uk-australia">UK and Australia</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-notes" className="block text-sm font-medium text-ink-primary mb-1.5">
          Background or questions
        </label>
        <textarea
          id="contact-notes"
          rows={4}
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

      <div className="pt-2 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 items-center justify-center rounded-lg bg-brand-red px-6 text-sm font-medium text-white hover:bg-brand-red-hover disabled:opacity-60 transition-colors cursor-pointer"
        >
          {status === "submitting" ? "Submitting..." : "Send consultation request"}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border-strong bg-white px-5 text-sm font-medium text-ink-primary hover:border-brand-blue hover:text-brand-blue transition-colors"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>WhatsApp desk</span>
        </a>
      </div>
    </form>
  );
}
