"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { LEADERSHIP, SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/ScrollMotion";

export function LeadershipSection() {
  const { t } = useLanguage();

  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="bg-surface-subtle border-y border-border-hairline py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[680px]">
          <h2
            id="leadership-heading"
            className="font-display text-[var(--text-heading)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-primary"
          >
            {t.sections.leadershipTitle}
          </h2>
          <p className="mt-3 text-base text-ink-secondary max-w-[58ch]">
            {t.sections.leadershipLead}
          </p>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {LEADERSHIP.map((leader) => (
            <StaggerItem key={leader.id} className="lg:col-span-4 flex">
              <article className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-border-hairline bg-white transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-brand-blue hover:shadow-[0_14px_34px_-18px_rgba(11,30,74,0.2)]">
              {/* Clean swap-ready 4:5 architectural portrait slot */}
              <div className="relative aspect-[4/4.2] w-full bg-brand-navy overflow-hidden flex flex-col justify-between p-6">
                {leader.portraitSrc ? (
                  <Image
                    src={leader.portraitSrc}
                    alt={`${leader.name}, ${leader.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <>
                    <div className="h-[2px] w-8 bg-brand-red" aria-hidden="true" />
                    <div className="flex items-end justify-between">
                      <span className="font-display text-[3.5rem] font-semibold leading-none tracking-[-0.04em] text-white/90">
                        {leader.initials}
                      </span>
                      <span className="text-sm text-white/60 text-right">
                        Portrait ready
                        <br />
                        Business Bay HQ
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="sig-rule mb-4" />
                <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.015em] text-ink-primary">
                  {leader.name}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-brand-blue">
                  {leader.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {leader.bio}
                </p>
                <ul className="mt-5 pt-4 border-t border-border-hairline space-y-1.5 text-sm text-ink-primary">
                  {leader.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              </article>
            </StaggerItem>
          ))}

          {/* Business Bay HQ Card */}
          <StaggerItem className="lg:col-span-4 flex">
            <aside className="flex flex-1 flex-col justify-between rounded-2xl border border-border-hairline bg-white p-6 sm:p-7">
            <div>
              <div className="sig-rule mb-5" />
              <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.015em] text-ink-primary">
                Dubai Headquarters
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Visit our advisors in person for document verification, program comparison, and direct filing consultations.
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-brand-red shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-ink-primary">Address</dt>
                    <dd className="mt-0.5 text-ink-secondary">{SITE_CONFIG.hqAddress}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 text-brand-blue shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-ink-primary">Telephone</dt>
                    <dd className="mt-0.5">
                      <a href={SITE_CONFIG.phoneHref} className="tabular text-ink-secondary hover:text-brand-blue transition-colors">
                        {SITE_CONFIG.phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 text-brand-blue shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-ink-primary">Email</dt>
                    <dd className="mt-0.5">
                      <a href={`mailto:${SITE_CONFIG.email}`} className="text-ink-secondary hover:text-brand-blue transition-colors break-all">
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-5 border-t border-border-hairline flex flex-col gap-2.5 text-sm">
              <div className="flex items-center justify-between text-ink-secondary">
                <span>Office hours</span>
                <span className="font-medium text-ink-primary tabular">Mon to Sat, 10:00 to 19:00</span>
              </div>
              <Link
                href="/contact"
                className="mt-2 inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-white px-4 font-medium text-ink-primary hover:border-brand-blue hover:text-brand-blue transition-colors"
              >
                <span>Open office directory and map</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
            </aside>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
