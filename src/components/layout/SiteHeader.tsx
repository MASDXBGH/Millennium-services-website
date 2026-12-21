"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { LOCALES, type Locale } from "@/i18n/dictionaries";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useConsultation } from "@/components/providers/ConsultationProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollMotion";

export function SiteHeader() {
  const pathname = usePathname();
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
    { href: "/contact", label: t.nav.offices },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      <div
        className={`w-full border-b transition-[background-color,border-color,box-shadow] duration-200 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-border-hairline shadow-[0_6px_24px_-12px_rgba(11,30,74,0.14)]"
            : "bg-white border-border-hairline"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:px-8">
          {/* Left: Brand Lockup */}
          <div className="flex items-center justify-self-start">
            <Link
              href="/"
              className="flex items-center shrink-0 focus-visible:outline-2"
              aria-label="Millennium Advisory Services home"
            >
              <Image
                src="/images/logo.png"
                alt="Millennium Advisory"
                width={200}
                height={46}
                priority
                className="h-9 w-auto object-contain sm:h-10"
              />
            </Link>
          </div>

          {/* Center: Mathematically Centered Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-self-center gap-8"
          >
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-ink-primary"
                      : "text-ink-secondary hover:text-brand-blue"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-brand-red"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Language Control + Primary CTA */}
          <div className="hidden lg:flex items-center justify-self-end gap-3 shrink-0">
            <label className="relative inline-flex h-10 items-center rounded-lg border border-border-hairline bg-surface-subtle/60 pl-3 pr-2.5 text-sm text-ink-primary hover:border-border-strong transition-colors cursor-pointer">
              <Globe className="h-4 w-4 text-ink-muted shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">Language</span>
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="appearance-none cursor-pointer bg-transparent pl-2 pr-5 text-sm font-medium text-ink-primary focus:outline-none"
                aria-label="Select website language"
              >
                {LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.nativeLabel}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </label>

            <button
              type="button"
              onClick={() => openConsultation({ source: "Header CTA" })}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-red px-5 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.nav.bookConsultation}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <label className="relative inline-flex h-10 items-center rounded-lg border border-border-hairline bg-surface-subtle/60 pl-2.5 pr-2 text-sm text-ink-primary">
              <Globe className="h-4 w-4 text-ink-muted shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value as Locale)}
                className="appearance-none bg-transparent pl-1.5 pr-4 text-sm font-medium text-ink-primary focus:outline-none"
                aria-label="Select website language"
              >
                {LOCALES.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.code.toUpperCase()}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-1.5 h-3.5 w-3.5 text-ink-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </label>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-hairline text-ink-primary hover:border-border-strong transition-colors"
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
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-surface-subtle text-brand-blue"
                        : "text-ink-primary hover:bg-surface-subtle"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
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
        <ScrollProgressBar />
      </div>
    </header>
  );
}
