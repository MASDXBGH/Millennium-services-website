"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { DestinationKey, GoalKey } from "@/data/programs";

export interface ConsultationPrefill {
  goal?: GoalKey;
  destination?: DestinationKey;
  routeTitle?: string;
  source?: string;
}

interface ConsultationContextValue {
  isOpen: boolean;
  prefill: ConsultationPrefill;
  openConsultation: (prefill?: ConsultationPrefill) => void;
  closeConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<ConsultationPrefill>({});

  const openConsultation = useCallback((nextPrefill?: ConsultationPrefill) => {
    setPrefill(nextPrefill ?? {});
    setIsOpen(true);
  }, []);

  const closeConsultation = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ isOpen, prefill, openConsultation, closeConsultation }),
    [isOpen, prefill, openConsultation, closeConsultation]
  );

  return <ConsultationContext.Provider value={value}>{children}</ConsultationContext.Provider>;
}

export function useConsultation(): ConsultationContextValue {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error("useConsultation must be used within ConsultationProvider");
  }
  return ctx;
}
