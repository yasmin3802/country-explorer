import { useEffect, useMemo, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { formatPopulation, orDash, useCountries } from "../lib/countries";

const button =
  "inline-flex cursor-pointer items-center gap-2 rounded-sm bg-white px-6 py-2 text-sm font-light shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 dark:bg-dark-elements";

export default function Detail() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { countries, failed } = useCountries();

  const byCode = useMemo(
    () => new Map((countries ?? []).map((c) => [c.alpha3Code, c])),
    [countries],
  );
  const country = code ? byCode.get(code.toUpperCase()) : undefined;

  useDocumentTitle(country?.name);

  // After moving to a new country, put keyboard / screen-reader focus on its heading
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (country) headingRef.current?.focus({ preventScroll: true });
  }, [country]);

  // Go back in history when there is some (keeps the home filters), otherwise go home
  const goBack = () =>
    window.history.state?.idx > 0 ? navigate(-1) : navigate("/");

  const fact = (label: string, value: string) => (
    <p className="mb-2">
      <strong className="font-semibold">{label}:</strong>{" "}
      <span className="font-light">{value}</span>
    </p>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-20 md:py-20">
      <button type="button" onClick={goBack} className={button}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        Back
      </button>

      {failed && (
        <p className="py-20 text-center text-lg">
          Could not load the country. Please refresh the page.
        </p>
      )}
      {!countries && !failed && (
        <p className="py-20 text-center text-lg" role="status">
          Loading…
        </p>
      )}
      {countries && !country && (
        <div className="py-20 text-center">
          <p className="mb-6 text-lg">We couldn't find that country.</p>
          <Link to="/" className={button}>
            Go to all countries
          </Link>
        </div>
      )}

      {country && (
        <article className="mt-16 grid items-center gap-12 md:grid-cols-2 xl:gap-32">
          <img
            src={country.flags.svg}
            alt={`Flag of ${country.name}`}
            className="w-full shadow-md"
          />

          <div>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="mb-6 text-3xl font-extrabold outline-none"
            >
              {country.name}
            </h1>
            <div className="grid gap-x-8 text-base lg:grid-cols-2">
              <div>
                {fact("Native Name", country.nativeName)}
                {fact("Population", formatPopulation(country.population))}
                {fact("Region", country.region)}
                {fact("Sub Region", orDash(country.subregion))}
                {fact("Capital", orDash(country.capital))}
              </div>
              <div className="mt-8 lg:mt-0">
                {fact(
                  "Top Level Domain",
                  orDash(country.topLevelDomain.join(", ")),
                )}
                {fact(
                  "Currencies",
                  orDash(country.currencies?.map((c) => c.name).join(", ")),
                )}
                {fact(
                  "Languages",
                  orDash(country.languages.map((l) => l.name).join(", ")),
                )}
              </div>
            </div>

            {country.borders && country.borders.length > 0 && (
              <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-baseline">
                <h2 className="shrink-0 font-semibold">Border Countries:</h2>
                <ul className="flex flex-wrap gap-2">
                  {country.borders.map((b) => (
                    <li key={b}>
                      <Link
                        to={`/country/${b}`}
                        className={`${button} px-8 py-1 text-xs`}
                      >
                        {byCode.get(b)?.name ?? b}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      )}
    </div>
  );
}
