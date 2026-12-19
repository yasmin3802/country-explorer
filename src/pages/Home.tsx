import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CountryCard from "../components/CountryCard";
import { useCountries } from "../lib/countries";

// The data calls this region "Americas"; Polar regions only appear under "All"
const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function Home() {
  const { countries, failed } = useCountries();
  const [params, setParams] = useSearchParams();

  // What the user types lives in local state, so the input always reacts instantly.
  // It is copied to the URL a moment later, so "Back" from a detail page keeps the filters.
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [region, setRegion] = useState(params.get("region") ?? "");
  const lastWritten = useRef(params.toString());

  // Write our state to the URL (after a short pause while typing)
  useEffect(() => {
    const timer = setTimeout(() => {
      const next = new URLSearchParams();
      if (query) next.set("q", query);
      if (region) next.set("region", region);
      if (next.toString() !== lastWritten.current) {
        lastWritten.current = next.toString();
        setParams(next, { replace: true });
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [query, region, setParams]);

  // If someone else changes the URL (the logo link, the browser's buttons), follow it
  useEffect(() => {
    if (params.toString() !== lastWritten.current) {
      lastWritten.current = params.toString();
      setQuery(params.get("q") ?? "");
      setRegion(params.get("region") ?? "");
    }
  }, [params]);

  // Filtering 250 cards can wait a tick; typing can't
  const deferredQuery = useDeferredValue(query);
  const visible = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    return (countries ?? []).filter(
      (c) =>
        (!region || c.region === region) && c.name.toLowerCase().includes(term),
    );
  }, [countries, deferredQuery, region]);

  const field =
    "h-12 rounded-md bg-white text-sm shadow-md outline-none focus-visible:outline-2 focus-visible:outline-offset-2 md:h-14 dark:bg-dark-elements";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-20 md:py-12">
      <div className="mb-8 flex flex-col gap-10 md:mb-12 md:flex-row md:items-center md:justify-between">
        <div className="relative md:w-[480px]">
          <label htmlFor="search" className="sr-only">
            Search for a country
          </label>
          <svg
            className="pointer-events-none absolute left-8 top-1/2 -translate-y-1/2 text-input dark:text-white"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M16.5 16.5 21 21" />
          </svg>
          <input
            id="search"
            type="search"
            value={query}
            placeholder="Search for a country..."
            autoComplete="off"
            onChange={(e) => setQuery(e.target.value)}
            className={`${field} w-full pl-20 pr-4 placeholder:text-input dark:placeholder:text-white`}
          />
        </div>

        <div className="relative w-52">
          <label htmlFor="region" className="sr-only">
            Filter by region
          </label>
          <select
            id="region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className={`${field} w-full cursor-pointer appearance-none px-6 pr-10`}
          >
            <option value="">Filter by Region</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <svg
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {countries ? `${visible.length} countries shown` : ""}
      </p>

      {failed && (
        <p className="py-20 text-center text-lg">
          Could not load the countries. Please refresh the page.
        </p>
      )}
      {!countries && !failed && (
        <p className="py-20 text-center text-lg" role="status">
          Loading countries…
        </p>
      )}
      {countries && visible.length === 0 && (
        <p className="py-20 text-center text-lg">
          No countries match your search.
        </p>
      )}

      <ul className="grid grid-cols-1 gap-10 px-6 sm:grid-cols-2 sm:px-0 lg:grid-cols-3 xl:grid-cols-4 xl:gap-[74px]">
        {visible.map((c) => (
          <CountryCard key={c.alpha3Code} country={c} />
        ))}
      </ul>
    </div>
  );
}
