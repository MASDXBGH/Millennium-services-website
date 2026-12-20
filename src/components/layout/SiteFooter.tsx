"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl, OFFICES, SITE_CONFIG } from "@/data/site-config";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function SiteFooter() {
  const { t } = useLanguage();

  const serviceLinks = [
    { href: "/services/education", label: t.nav.education },
    { href: "/services/work-permits", label: t.nav.workPermits },
    { href: "/services/residency", label: t.nav.residency },
    { href: "/services/business-setup", label: t.nav.businessSetup },
  ];

  return (
    <footer className="bg-brand-navy text-white border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="sig-rule-dark mb-12" />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="inline-flex rounded-lg bg-white px-4 py-2.5">
              <Image
                src="/images/logo.png"
                alt="Millennium Advisory"
                width={176}
                height={40}
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="mt-5 max-w-[36ch] text-sm leading-relaxed text-white/75">
              {t.footer.summary}
            </p>
            <div className="mt-6 flex flex-col gap-1.5 text-sm text-white/85">
              <a href={SITE_CONFIG.phoneHref} className="tabular hover:text-white transition-colors w-fit">
                {SITE_CONFIG.phone}
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors w-fit">
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.servicesHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.officesHeading}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {OFFICES.map((office) => (
                <li key={office.id} className="flex items-baseline justify-between gap-2 max-w-[260px]">
                  <span className="text-white">{office.city}</span>
                  <span className="text-white/60">{office.country}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {t.footer.contactHeading}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              {SITE_CONFIG.hqAddress}
            </p>
            <div className="mt-5 flex flex-col gap-2.5 text-sm">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-white/80 transition-colors w-fit"
              >
                <span>WhatsApp Business Desk</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors w-fit"
              >
                <span>View office hours and map</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm text-white/60">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <p>{SITE_CONFIG.domain}</p>
        </div>
      </div>
    </footer>
  );
}
