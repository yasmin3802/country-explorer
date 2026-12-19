import { Link } from "react-router-dom";
import type { Country } from "../types";
import { formatPopulation, orDash } from "../lib/countries";

export default function CountryCard({ country }: { country: Country }) {
  return (
    <li>
      <Link
        to={`/country/${country.alpha3Code}`}
        className="group block h-full overflow-hidden rounded-md bg-white shadow-md transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none dark:bg-dark-elements"
      >
        <img
          src={country.flags.svg}
          alt={`Flag of ${country.name}`}
          width="320"
          height="213"
          loading="lazy"
          className="aspect-[3/2] w-full bg-black/5 object-cover"
        />
        <div className="px-6 pb-10 pt-6 text-sm">
          <h2 className="mb-4 text-lg font-extrabold">{country.name}</h2>
          <p className="mb-1"><strong className="font-semibold">Population:</strong> <span className="font-light">{formatPopulation(country.population)}</span></p>
          <p className="mb-1"><strong className="font-semibold">Region:</strong> <span className="font-light">{country.region}</span></p>
          <p><strong className="font-semibold">Capital:</strong> <span className="font-light">{orDash(country.capital)}</span></p>
        </div>
      </Link>
    </li>
  );
}
