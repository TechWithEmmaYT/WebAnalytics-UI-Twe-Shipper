"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { defaultRange, sites, type Range, type Site } from "@/lib/data/account";

interface DashboardState {
  site: Site;
  setSite: (site: Site) => void;
  range: Range;
  setRange: (range: Range) => void;
}

const DashboardContext = createContext<DashboardState | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<Site>(sites[0]);
  const [range, setRange] = useState<Range>(defaultRange);

  return (
    <DashboardContext.Provider value={{ site, setSite, range, setRange }}>{children}</DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) throw new Error("useDashboard must be used inside DashboardProvider");
  return context;
}
