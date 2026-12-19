# Where in the world? | Country Explorer

Browse, search and filter every country in the world, open a country to see its details, and jump between neighbouring countries. Available in light and dark themes. Built with **React, TypeScript and Tailwind CSS**.

**Live demo:** https://country-explorer-yasmin19.vercel.app

| Light theme                                      | Dark theme                                     |
| ------------------------------------------------ | ---------------------------------------------- |
| ![Home page in light theme](docs/home-light.png) | ![Home page in dark theme](docs/home-dark.png) |

| Country details                         | Mobile                            |
| --------------------------------------- | --------------------------------- |
| ![Country detail page](docs/detail.png) | ![Mobile layout](docs/mobile.png) |

## Features

- **250 countries** shown as cards with flag, population, region and capital
- **Search** by country name and **filter** by region
- **Shareable links**: the search and filter are kept in the URL (`/?q=ken&region=Africa`), so _Back_ from a country page returns you to the same results
- **Country page** with native name, population, region, sub region, capital, top-level domain, currencies and languages
- **Border countries** are links, so you can travel from one country to its neighbours
- **Light and dark theme**: follows your system setting the first time, then remembers your choice, with no flash on page load
- **Responsive** from small phones to wide desktops (1 to 4 card columns)
- **Friendly states** for loading, loading failure, no search results and an unknown country

### Accessibility

- "Skip to content" link, labelled search and filter controls, and visible keyboard focus
- Screen readers hear how many countries match after each search
- The theme button announces its state (`aria-pressed`)
- Each page has its own browser-tab title, and focus moves to the country name when you open a country
- Hover animations are switched off for users who prefer reduced motion

## Built with

|                     |                                                                         |
| ------------------- | ----------------------------------------------------------------------- |
| **React 19**        | UI, with hooks (`useState`, `useEffect`, `useMemo`, `useDeferredValue`) |
| **TypeScript**      | Strict mode, typed data model                                           |
| **React Router 7**  | Pages, URL parameters and search params                                 |
| **Tailwind CSS v4** | Styling, dark mode and design tokens                                    |
| **Vite 7**          | Dev server and build                                                    |

## How it's organised

```
src/
├── components/   Header, CountryCard
├── pages/        Home (search + list), Detail (one country)
├── hooks/        useTheme, useDocumentTitle
├── lib/          countries.ts (data loading + formatting)
├── data.json     country data
└── types.ts      Country type
```

## Decisions worth mentioning

- **Typing never lags.** The search text lives in local state, and is copied to the URL a short moment later. Keeping the text only in the URL made the input drop letters on slower phones, because the router updates the URL as a low-priority change.
- **Filtering stays smooth.** `useDeferredValue` lets React keep the input responsive while it re-filters 250 cards.
- **Fast first load.** The 395 KB country data is loaded with a dynamic `import()`, so it becomes its own bundle (about 59 KB gzipped) instead of slowing down the first paint.
- **No loading flicker.** Once the data has loaded it is kept in memory, so moving between pages shows content straight away.
- **No theme flash.** A tiny script in `index.html` applies the saved theme before the first paint.

## Run it locally

```bash
pnpm install
pnpm dev
```

Other scripts:

```bash
pnpm build       # type-check and build for production
pnpm preview     # preview the production build
pnpm typecheck   # TypeScript only
```

## Deployment

Deployed on **Vercel**. `vercel.json` rewrites every path to `index.html`, so links like `/country/ETH` work when opened directly or refreshed.

## Credits

- Challenge by [Frontend Mentor](https://www.frontendmentor.io), "REST Countries API with color theme switcher"
- Country data from the challenge starter files, flags from [flagcdn.com](https://flagcdn.com)

## Author

**Yasmin Sherefa**
GitHub: [@yasmin3802](https://github.com/yasmin3802)
