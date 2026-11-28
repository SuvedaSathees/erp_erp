import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import { company, recentFiscalYears } from "@/lib/companyConfig";

export type FiscalYear = string;

const FISCAL_YEARS: { label: string; value: FiscalYear }[] = recentFiscalYears(3).map((fy) => ({ label: fy, value: fy }));

/* The chosen fiscal year lives outside React so query-option factories (which are not hooks) can read it.
   Components that fetch by fiscal year call useSelectedFiscalYear() so they re-render when it changes. */
let selectedFiscalYear: FiscalYear = company.fiscalYear;
const listeners = new Set<() => void>();

export function getSelectedFiscalYear(): FiscalYear {
  return selectedFiscalYear;
}

function setSelectedFiscalYear(fy: FiscalYear) {
  if (fy === selectedFiscalYear) return;
  selectedFiscalYear = fy;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSelectedFiscalYear(): FiscalYear {
  return useSyncExternalStore(subscribe, getSelectedFiscalYear, () => company.fiscalYear);
}

type GlobalFiltersContextValue = {
  fiscalYear: FiscalYear;
  setFiscalYear: (fy: FiscalYear) => void;
  fiscalYears: typeof FISCAL_YEARS;
};

const GlobalFiltersContext = createContext<GlobalFiltersContextValue | null>(null);

export function GlobalFiltersProvider({ children }: { children: ReactNode }) {
  const fiscalYear = useSelectedFiscalYear();
  return (
    <GlobalFiltersContext.Provider
      value={{ fiscalYear, setFiscalYear: setSelectedFiscalYear, fiscalYears: FISCAL_YEARS }}
    >
      {children}
    </GlobalFiltersContext.Provider>
  );
}

export function useGlobalFilters() {
  const ctx = useContext(GlobalFiltersContext);
  if (!ctx) throw new Error("useGlobalFilters must be used within GlobalFiltersProvider");
  return ctx;
}
