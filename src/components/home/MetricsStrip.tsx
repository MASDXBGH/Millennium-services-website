"use client";

import { AnimatedCounter, StaggerGroup, StaggerItem } from "@/components/motion/ScrollMotion";

const STATS = [
  { target: 2011, prefix: "", suffix: "", label: "Operating in Dubai since" },
  { target: 1000, prefix: "", suffix: "+", label: "Successful placements & filings" },
  { target: 5, prefix: "", suffix: "", label: "Global offices across 4 continents" },
  { target: 10, prefix: "", suffix: " days", label: "Daytona fast-track processing" },
];

export function MetricsStrip() {
  return (
    <section
      aria-label="Key advisory track record"
      className="mx-auto max-w-[1400px] px-4 pt-14 sm:px-6 lg:px-8"
    >
      <StaggerGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4 border-b border-border-hairline pb-12">
        {STATS.map((stat) => (
          <StaggerItem key={stat.label}>
            <div className="flex flex-col">
              <div className="mb-3 h-[2px] w-7 bg-brand-red" aria-hidden="true" />
              <p className="font-display text-[clamp(1.875rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.03em] text-ink-primary">
                <AnimatedCounter
                  target={stat.target}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </p>
              <p className="mt-2 text-sm text-ink-secondary">{stat.label}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
