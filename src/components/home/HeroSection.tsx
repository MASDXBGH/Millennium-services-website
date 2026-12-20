"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useConsultation } from "@/components/providers/ConsultationProvider";

export function HeroSection() {
  const { t } = useLanguage();
  const { openConsultation } = useConsultation();
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden bg-brand-navy text-white">
      <div className="absolute inset-0 overflow-hidden">
        {/* Static skyline fallback visible instantly while the live video buffers */}
        <Image
          src="/images/hero-dubai.jpg"
          alt="Sheikh Zayed Road and Downtown Dubai skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_45%]"
        />
        {!prefersReduced && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-dubai.jpg"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        )}
        {/* Subtle live architectural corridor arcs on the skyline */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30 hidden sm:block"
        >
          <path
            d="M 760 560 Q 1020 120 1420 280"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.2"
            strokeDasharray="6 10"
            className="animate-corridor-flow"
          />
          <path
            d="M 880 610 Q 1160 220 1460 150"
            fill="none"
            stroke="rgba(200,20,68,0.85)"
            strokeWidth="1.4"
            strokeDasharray="5 12"
            className="animate-corridor-flow"
          />
        </svg>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(11, 30, 74, 0.94) 0%, rgba(11, 30, 74, 0.80) 46%, rgba(11, 30, 74, 0.34) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 30, 74, 0) 0%, rgba(11, 30, 74, 0.72) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 pt-16 pb-24 sm:px-6 sm:pt-20 sm:pb-28 lg:px-8 lg:pt-24 lg:pb-32">
        <motion.div
          initial={prefersReduced ? false : { y: 14, opacity: 0.92 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[700px]"
        >
          <div className="mb-6 h-[2px] w-10 bg-brand-red" aria-hidden="true" />

          <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.25rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-white">
            {t.hero.headline}
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-white/85">
            {t.hero.subtitle}
          </p>

          <p className="mt-4 text-sm text-white/70">
            {t.hero.trustLine}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => openConsultation({ source: "Hero primary CTA" })}
              className="inline-flex h-12 items-center justify-center rounded-lg bg-brand-red px-7 text-sm font-medium text-white hover:bg-brand-red-hover transition-colors cursor-pointer"
            >
              {t.hero.primaryCta}
            </button>

            <a
              href="#pathway-finder"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-white transition-colors"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
