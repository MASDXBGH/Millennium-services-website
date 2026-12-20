"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site-config";
import { useConsultation } from "@/components/providers/ConsultationProvider";

export function ServiceCtaButton({
  label,
  routeTitle,
  goal,
}: {
  label: string;
  routeTitle: string;
  goal: "study" | "work" | "residency" | "business";
}) {
  const { openConsultation } = useConsultation();
  const whatsappHref = buildWhatsAppUrl(
    `Hello Millennium Advisory, I would like an eligibility assessment for: ${routeTitle}.`
  );

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => openConsultation({ goal, routeTitle, source: `Service page: ${routeTitle}` })}
        className="inline-flex h-11 items-center justify-center rounded-lg bg-brand-red px-6 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors cursor-pointer"
      >
        {label}
      </button>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 text-sm font-medium text-white hover:bg-white/20 transition-colors"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        <span>WhatsApp desk</span>
      </a>
    </div>
  );
}
