import { Link } from "react-router-dom";
import { useTheme } from "../hooks/useTheme";

export default function Header() {
  const { dark, toggle } = useTheme();

  return (
    <header className="bg-white shadow-sm dark:bg-dark-elements">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-8 md:px-20">
        <Link to="/" className="text-sm font-extrabold focus-visible:outline-2 focus-visible:outline-offset-4 md:text-2xl">
          Where in the world?
        </Link>
        <button
          type="button"
          onClick={toggle}
          aria-pressed={dark}
          className="flex cursor-pointer items-center gap-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 md:text-base"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill={dark ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
          Dark Mode
        </button>
      </div>
    </header>
  );
}
