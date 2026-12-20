"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { PROCESS_STEPS } from "@/data/programs";
import { useLanguage } from "@/components/providers/LanguageProvider";

gsap.registerPlugin(ScrollTrigger);

export function AdvisoryProcess() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const stepEls = Array.from(el.querySelectorAll<HTMLElement>("[data-process-step]"));

      const triggers = stepEls.map((stepEl, index) =>
        ScrollTrigger.create({
          trigger: stepEl,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        })
      );

      return () => {
        triggers.forEach((tr) => tr.kill());
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];
  const progressPct = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="max-w-[660px]">
        <h2
          id="process-heading"
          className="font-display text-[var(--text-heading)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-primary"
        >
          {t.sections.processTitle}
        </h2>
        <p className="mt-3 text-base text-ink-secondary max-w-[58ch]">
          {t.sections.processLead}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Pinned Visual Checklist Card (desktop sticky) */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <div className="rounded-2xl border border-border-hairline bg-surface-subtle p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-medium text-brand-blue tabular">
                Step {currentStep.number} of 04
              </span>
              <span className="text-sm text-ink-muted tabular">
                {currentStep.duration}
              </span>
            </div>

            {/* Clean Progress Track */}
            <div className="mt-4 h-1 w-full bg-border-hairline overflow-hidden">
              <div
                className="h-full bg-brand-red transition-[transform] duration-300 ease-out origin-left"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>

            <h3 className="mt-6 font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-ink-primary">
              {currentStep.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              {currentStep.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-border-hairline">
              <p className="text-sm font-semibold text-ink-primary">
                What you provide
              </p>
              <ul className="mt-3 space-y-2">
                {currentStep.clientProvides.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                    <Check className="h-4 w-4 mt-0.5 text-ink-muted shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 pt-5 border-t border-border-hairline">
              <p className="text-sm font-semibold text-ink-primary">
                What Millennium delivers
              </p>
              <ul className="mt-3 space-y-2">
                {currentStep.advisorDelivers.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-primary">
                    <Check className="h-4 w-4 mt-0.5 text-brand-blue shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Scrolling Step List */}
        <div className="lg:col-span-7 divide-y divide-border-hairline border-y border-border-hairline">
          {PROCESS_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={step.number}
                data-process-step={index}
                onClick={() => setActiveIndex(index)}
                className={`py-8 sm:py-10 lg:py-14 px-2 sm:px-4 cursor-pointer transition-colors ${
                  isActive ? "bg-white" : "bg-transparent hover:bg-surface-subtle/40"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-display text-base font-semibold tabular transition-colors ${
                        isActive ? "text-brand-red" : "text-ink-muted"
                      }`}
                    >
                      {step.number}
                    </span>
                    <h3
                      className={`font-display text-[1.375rem] font-semibold tracking-[-0.02em] transition-colors ${
                        isActive ? "text-ink-primary" : "text-ink-secondary"
                      }`}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <span className="text-sm text-ink-muted tabular shrink-0 hidden sm:inline">
                    {step.duration}
                  </span>
                </div>

                <p className="mt-3 pl-9 text-base leading-relaxed text-ink-secondary max-w-[58ch]">
                  {step.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
