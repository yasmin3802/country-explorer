import { useEffect, useState } from "react";
import type { Country } from "../types";

// The data is loaded once, on demand, and kept in memory.
// A dynamic import keeps the 395 KB file out of the main bundle.
let loaded: Country[] | null = null;
let pending: Promise<Country[]> | null = null;

function loadCountries(): Promise<Country[]> {
  pending ??= import("../data.json")
    .then((module) => (loaded = module.default as unknown as Country[]))
    .catch((error) => {
      pending = null; // allow another try after a failure
      throw error;
    });
  return pending;
}

export function useCountries() {
  // Start from the data we already have, so moving between pages never flashes "Loading…"
  const [countries, setCountries] = useState<Country[] | null>(loaded);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (loaded) return;
    let active = true; // ignore the result if the page was left in the meantime
    loadCountries()
      .then((data) => active && setCountries(data))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  return { countries, failed };
}

export const formatPopulation = (n: number) => n.toLocaleString("en-US");
export const orDash = (value?: string) => value || "—";
