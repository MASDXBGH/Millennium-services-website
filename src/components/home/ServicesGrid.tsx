"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_PILLARS } from "@/data/programs";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/ScrollMotion";

export function ServicesGrid() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal className="max-w-[680px]">
        <h2
          id="services-heading"
          className="font-display text-[var(--text-heading)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-primary"
        >
          {t.sections.servicesTitle}
        </h2>
        <p className="mt-3 text-base text-ink-secondary max-w-[58ch]">
          {t.sections.servicesLead}
        </p>
      </Reveal>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICE_PILLARS.map((pillar) => (
          <StaggerItem key={pillar.slug} className="flex">
            <Link
              href={`/services/${pillar.slug}`}
              className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-border-hairline bg-white transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-brand-blue hover:shadow-[0_16px_36px_-18px_rgba(24,68,176,0.24)]"
            >
            <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-surface-subtle">
              <Image
                src={pillar.image}
                alt={pillar.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="sig-rule mb-5" />
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.015em] text-ink-primary group-hover:text-brand-blue transition-colors">
                    {pillar.title}
                  </h3>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-ink-muted transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-red"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary max-w-[60ch]">
                  {pillar.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-border-hairline flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-ink-primary">
                {pillar.highlights.map((item, i) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    {i > 0 && (
                      <span aria-hidden="true" className="text-border-strong">
                        ·
                      </span>
                    )}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
