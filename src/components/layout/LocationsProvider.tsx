"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { FACTORY_SWITCH_AT, getLocations, type Location } from "@/lib/locations";

const LocationsContext = createContext<Location[]>([]);
export const useLocations = () => useContext(LocationsContext);

/**
 * Starts from the server's render time (so HTML and hydration agree), then follows the visitor's
 * clock. This covers cached pages and tabs left open across the switch date.
 */
export default function LocationsProvider({ renderedAt, children }: { renderedAt: number; children: ReactNode }) {
  const [switched, setSwitched] = useState(renderedAt >= FACTORY_SWITCH_AT);

  useEffect(() => {
    if (switched) return;
    const check = () => {
      if (Date.now() >= FACTORY_SWITCH_AT) setSwitched(true);
    };
    check();
    const timer = setInterval(check, 60_000);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [switched]);

  const locations = useMemo(() => getLocations(switched ? FACTORY_SWITCH_AT : 0), [switched]);
  return <LocationsContext.Provider value={locations}>{children}</LocationsContext.Provider>;
}
