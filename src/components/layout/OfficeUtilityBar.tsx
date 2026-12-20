"use client";

import { useEffect, useState } from "react";
import { OFFICES, type OfficeLocation } from "@/data/site-config";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface ClockSnapshot {
  id: OfficeLocation["id"];
  time: string;
  isOpen: boolean;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function computeOfficeClock(office: OfficeLocation, now: Date): ClockSnapshot {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: office.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
    hour12: false,
  }).formatToParts(now);

  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "00";
  const minuteStr = parts.find((p) => p.type === "minute")?.value ?? "00";
  const secondStr = parts.find((p) => p.type === "second")?.value ?? "00";
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";

  const hour = Number.parseInt(hourStr, 10) % 24;
  const minute = Number.parseInt(minuteStr, 10);
  const decimalHour = hour + minute / 60;
  const dayIndex = WEEKDAY_MAP[weekdayStr] ?? 1;

  const isOpen =
    office.openDays.includes(dayIndex) &&
    decimalHour >= office.openHour &&
    decimalHour < office.closeHour;

  return {
    id: office.id,
    time: `${hourStr === "24" ? "00" : hourStr}:${minuteStr}:${secondStr}`,
    isOpen,
  };
}

export function OfficeUtilityBar() {
  const { t } = useLanguage();
  const [snapshots, setSnapshots] = useState<Record<string, ClockSnapshot>>({});

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const next: Record<string, ClockSnapshot> = {};
      for (const office of OFFICES) {
        next[office.id] = computeOfficeClock(office, now);
      }
      setSnapshots(next);
    };

    update();
    const timer = window.setInterval(update, 1_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bg-brand-navy text-white/90 border-b border-white/10">
      <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-between gap-4 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-max items-center gap-5 sm:gap-6">
          {OFFICES.map((office) => {
            const snap = snapshots[office.id];
            const isOpen = snap?.isOpen ?? false;
            return (
              <div key={office.id} className="flex items-center gap-2 text-[13px] leading-none">
                <span
                  aria-hidden="true"
                  className={`inline-block h-1.5 w-1.5 rounded-full ${
                    snap
                      ? isOpen
                        ? "bg-emerald-400 animate-live-dot"
                        : "bg-slate-400"
                      : "bg-slate-500"
                  }`}
                />
                <span className="font-medium text-white">{office.city}</span>
                <span className="tabular text-white/75">{snap ? snap.time : "--:--:--"}</span>
                {snap && (
                  <span className="hidden xl:inline text-white/60">
                    {isOpen ? t.officeBar.open : t.officeBar.closed}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <a
          href="tel:+97142639065"
          className="hidden md:inline-block shrink-0 text-[13px] tabular text-white/85 hover:text-white transition-colors"
        >
          +971 4 263 9065
        </a>
      </div>
    </div>
  );
}
