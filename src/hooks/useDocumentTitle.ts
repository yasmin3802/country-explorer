import { useEffect } from "react";

const SITE_TITLE = "Where in the world?";

// Gives each page its own browser-tab title, e.g. "Ethiopia | Where in the world?"
export function useDocumentTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} | ${SITE_TITLE}` : SITE_TITLE;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [page]);
}
