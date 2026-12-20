"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Globe, Menu, X } from "lucide-react";
import { LOCALES, type Locale } from "@/i18n/dictionaries";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useConsultation } from "@/components/providers/ConsultationProvider";

export function SiteHeader() {
  const { locale, setLocale, t } = useLanguage();
  const { openConsultation } = useConsultation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/services/education", label: t.nav.education },
    { href: "/services/work-permits", label: t.nav.workPermits },
    { href: "/services/residency", label: t.nav.residency },
    { href: "/services/business-setup", label: t.nav.businessSetup },
    { href: "/contact", label: t.nav.offices },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      <div
        className={`w-full border-b transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-border-hairline shadow-[0_4px_20px_-10px_rgba(11,30,74,0.12)]"
            : "bg-white border-border-hairline"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline-2"
            aria-label="Millennium Advisory Services home"
          >
            <Image
              src="/images/logo.png"
              alt="Millennium Advisory"
              width={210}
              height={48}
              priority
              className="h-10 w-auto object-contain sm:h-11"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-ink-secondary hover:text-brand-blue transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <label className="relative flex items-center gap-1.5 text-sm text-ink-secondary">
              <Globe className="h-4 w-4 text-ink-muted shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">Language</span>
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="cursor-pointer bg-transparent py-1 pr-1 text-sm font-medium text-ink-primary focus:outline-none"
                aria-label="Select website language"
              >
                {LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.nativeLabel}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => openConsultation({ source: "Header CTA" })}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-red px-5 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.nav.bookConsultation}
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <label className="flex items-center gap-1 text-sm text-ink-secondary">
              <Globe className="h-4 w-4 text-ink-muted" strokeWidth={1.5} aria-hidden="true" />
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="bg-transparent py-1 text-sm font-medium text-ink-primary focus:outline-none max-w-[78px]"
                aria-label="Select website language"
              >
                {LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.code.toUpperCase()}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-hairline text-ink-primary"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-border-hairline bg-white px-4 py-4 sm:px-6">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-ink-primary hover:bg-surface-subtle transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-border-hairline">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openConsultation({ source: "Mobile Menu CTA" });
                }}
                className="flex h-11 w-full items-center justify-center rounded-lg bg-brand-red px-5 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors"
              >
                {t.nav.bookConsultation}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
