# StatNusa — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![make.fun · rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Xcryptoid/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![make.fun · reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Xcryptoid/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

StatNusa is a national statistics site for Indonesia: the headline figures — population, economy, people and provinces — in one place, each with its source and year. It runs entirely from static files with no network request, on a desktop and on a phone.

## What it covers

- **Home** — eight key indicators (population 281.6m, GDP Rp 22,139tn, growth 5.03%, inflation 1.57%, unemployment 4.91%, poverty 9.03%, HDI 75.02), a GDP-growth chart for 2015–2024, population by island, and the latest releases.
- **Population** — population by island and age structure, plus the ten largest provinces.
- **Economy** — real GDP growth, inflation, sector shares of GDP, and 2024 trade (exports US$264.70bn, imports US$233.66bn).
- **People** — life expectancy, schooling, literacy, poverty (urban/rural), unemployment and the Gini ratio.
- **Provinces** — a searchable, sortable table of the twelve largest of Indonesia's 38 provinces.
- **About** — sources and method: what each figure means and where it comes from.

## Figures

Almost every figure comes from Badan Pusat Statistik (BPS), Statistics Indonesia, with 2024 as the reference year. The one exception is the internet-user count, from the APJII 2024 survey. Nothing is estimated by this site and nothing is fetched from the network — every figure sits in the site's own files.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no dependencies.

## Layout

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `app/index.html`, `app/style.css` — the page shell and the site's single stylesheet.
- `app/data.js` — every figure, with source and year.
- `app/charts.js` — small horizontal bar charts, drawn as plain HTML.
- `app/views.js` — the page templates.
- `app/main.js` — the hash router, plus the provinces search and sort wiring.
- `vendor/makefun-frontend.ts` — the kit's copy, unchanged.
- `screenshots/` — four real renders of the site running in a browser.
