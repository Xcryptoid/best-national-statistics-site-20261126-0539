// HTML for each page, built from the figures in data.js. Every value is escaped
// before it goes into the page, and every figure carries its source and year.

import { barChart } from './charts.js';
import {
  ageStructure,
  country,
  gdpGrowth,
  indicators,
  inflation,
  people,
  populationByIsland,
  provinces,
  releases,
  sectorShares,
  trade,
} from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function indicatorCards() {
  return `<div class="cards">${indicators
    .map(
      (i) => `<div class="card">
  <div class="label">${escape(i.label)}</div>
  <div class="value">${escape(i.value)}</div>
  <div class="note">${escape(i.note)}</div>
  <div class="src">Source: ${escape(i.source)}</div>
</div>`,
    )
    .join('')}</div>`;
}

function sourceLine(text) {
  return `<p class="src">Source: ${escape(text)}</p>`;
}

export function home() {
  return `<section class="hero">
  <h1>${escape(country.name)} in numbers</h1>
  <p>The headline figures for the world's fourth most populous country, each with its source and year. Explore the population, the economy, the people and the provinces.</p>
  <div class="facts"><span><b>${country.provinces}</b> provinces</span><span><b>${country.islands.toLocaleString('en-US')}</b> islands</span><span>Capital: <b>${escape(country.capital)}</b></span><span>Currency: <b>${escape(country.currency)}</b></span></div>
</section>
${indicatorCards()}
<div class="grid-two">
  <section class="panel">
    <h2>Economic growth, 2015–2024</h2>
    ${barChart(gdpGrowth, { unit: '%' })}
    ${sourceLine('Badan Pusat Statistik (BPS), real GDP growth. The 2020 bar is negative: the economy shrank 2.07% in the first pandemic year.')}
  </section>
  <section class="panel">
    <h2>Where people live</h2>
    ${barChart(populationByIsland, { unit: 'm' })}
    ${sourceLine('BPS mid-2024 estimate, millions. Java alone holds 156.9 million people — more than half the country.')}
  </section>
</div>
<section class="panel">
  <h2>Latest releases</h2>
  <ul class="releases">${releases
    .map(
      (r) => `<li><span class="date">${escape(r.date)} · ${escape(r.source)}</span><br>${escape(r.title)}</li>`,
    )
    .join('')}</ul>
</section>
<div class="explore">
  <a href="#/population">Population →</a>
  <a href="#/economy">Economy →</a>
  <a href="#/people">People →</a>
  <a href="#/provinces">Provinces →</a>
</div>`;
}

export function population() {
  return `<p class="breadcrumb"><a href="#/">Home</a> / Population</p>
<h1>Population</h1>
<p class="lede">Indonesia is the world's fourth most populous country. Most people live on Java, and the working-age share is still rising — a demographic dividend that peaks in the 2030s.</p>
${indicatorCards()}
<div class="grid-two">
  <section class="panel">
    <h2>Population by island</h2>
    ${barChart(populationByIsland, { unit: 'm' })}
    ${sourceLine('BPS mid-2024 estimate, millions.')}
  </section>
  <section class="panel">
    <h2>Age structure</h2>
    ${barChart(ageStructure, { unit: '%' })}
    ${sourceLine('BPS, 2024, share of population. Almost seven in ten Indonesians are of working age (15–64).')}
  </section>
</div>
<h2>Largest provinces</h2>
<p>Population in millions, mid-2024 estimate (BPS). <a href="#/provinces">See the full table, with search →</a></p>
<table>
  <thead><tr><th>Province</th><th>Island</th><th>Capital</th><th class="num">Population (m)</th></tr></thead>
  <tbody>${provinces
    .slice(0, 10)
    .map(
      (p) => `<tr><td>${escape(p.name)}</td><td>${escape(p.island)}</td><td>${escape(p.capital)}</td><td class="num">${p.population.toFixed(2)}</td></tr>`,
    )
    .join('')}</tbody>
</table>
<div class="callout"><p><b>Density:</b> about 147 people per km² of land nationwide — but Java averages over 1,100 per km², while Papua averages under 10.</p></div>`;
}

export function economy() {
  return `<p class="breadcrumb"><a href="#/">Home</a> / Economy</p>
<h1>Economy</h1>
<p class="lede">Southeast Asia's largest economy: Rp 22,139 trillion of GDP in 2024, growing 5.03%. Manufacturing is the biggest sector, and the trade balance has been in surplus since 2020.</p>
<div class="grid-two">
  <section class="panel">
    <h2>Real GDP growth, 2015–2024</h2>
    ${barChart(gdpGrowth, { unit: '%' })}
    ${sourceLine('BPS, percent per year.')}
  </section>
  <section class="panel">
    <h2>Inflation, December year on year</h2>
    ${barChart(inflation, { unit: '%' })}
    ${sourceLine('BPS, percent. Inflation spiked to 5.51% in 2022 after fuel-subsidy cuts, then eased to 1.57% by December 2024.')}
  </section>
</div>
<h2>What the economy is made of</h2>
${barChart(sectorShares, { unit: '%' })}
${sourceLine('Share of GDP by sector, BPS 2024. Manufacturing, trade and agriculture together are about 45% of output.')}
<h2>Trade in 2024</h2>
<div class="cards">${trade
  .map(
    (t) => `<div class="card">
  <div class="label">${escape(t.label)}</div>
  <div class="value">${escape(t.value)}</div>
  <div class="src">Source: ${escape(t.source)}</div>
</div>`,
  )
  .join('')}</div>
<div class="callout"><p><b>GDP per capita</b> reached Rp 78.62 million in 2024 (about US$4,900) — up from Rp 71.0 million in 2022. Source: BPS.</p></div>`;
}

export function peoplePage() {
  return `<p class="breadcrumb"><a href="#/">Home</a> / People</p>
<h1>People</h1>
<p class="lede">Health, schooling and welfare: Indonesians live longer and study longer than a generation ago, and poverty has fallen by more than half since 2000 — but one person in eleven still lives below the poverty line.</p>
<div class="cards">${people
  .map(
    (p) => `<div class="card">
  <div class="label">${escape(p.label)}</div>
  <div class="value">${escape(p.value)}</div>
  <div class="src">Source: ${escape(p.source)}</div>
</div>`,
  )
  .join('')}</div>
<h2>Poverty and work</h2>
<p>The poverty rate was <b>9.03%</b> in March 2024 — 25.22 million people — down from 9.36% six months earlier. Rural poverty (11.79%) runs well above urban poverty (7.09%). Open unemployment was <b>4.91%</b> in August 2024, or 7.47 million people. Source: BPS.</p>
<div class="callout"><p><b>Human Development Index:</b> 75.02 in 2024, up from 74.39 in 2023 and 68.69 in 2010. Jakarta scores highest (84.15); Papua lowest (63.01). Source: BPS.</p></div>`;
}

// The provinces page keeps its own state in the module so the search box and
// the sort buttons re-render the same table without a page reload.
let provinceQuery = '';
let provinceSort = { key: 'population', dir: -1 };

export function provincesPage() {
  const rows = provinces
    .filter((p) => p.name.toLowerCase().includes(provinceQuery.toLowerCase()))
    .sort((a, b) => {
      const k = provinceSort.key;
      const d = provinceSort.dir;
      if (k === 'name' || k === 'island' || k === 'capital') {
        return a[k].localeCompare(b[k]) * d;
      }
      return (a[k] - b[k]) * d;
    });
  const sortMark = (key) =>
    provinceSort.key === key ? (provinceSort.dir === 1 ? ' ▲' : ' ▼') : '';
  return `<p class="breadcrumb"><a href="#/">Home</a> / Provinces</p>
<h1>Provinces</h1>
<p class="lede">Indonesia has 38 provinces. These are the twelve largest by population — together they hold about 246 million people, nearly nine in ten Indonesians.</p>
<div class="toolbar">
  <label for="q">Search provinces</label>
  <input type="search" id="q" placeholder="Type a province name…" value="${escape(provinceQuery)}">
  <span class="count">${rows.length} of ${provinces.length} shown</span>
</div>
<table>
  <thead><tr>
    <th><button data-sort="name" type="button">Province${sortMark('name')}</button></th>
    <th><button data-sort="island" type="button">Island${sortMark('island')}</button></th>
    <th><button data-sort="capital" type="button">Capital${sortMark('capital')}</button></th>
    <th class="num"><button data-sort="population" type="button">Population (m)${sortMark('population')}</button></th>
  </tr></thead>
  <tbody>${rows
    .map(
      (p) => `<tr><td>${escape(p.name)}</td><td>${escape(p.island)}</td><td>${escape(p.capital)}</td><td class="num">${p.population.toFixed(2)}</td></tr>`,
    )
    .join('') || `<tr><td colspan="4" class="empty">No province matches “${escape(provinceQuery)}”. Try another name.</td></tr>`}</tbody>
</table>
${sourceLine('Population in millions, BPS mid-2024 estimate. The four newest provinces — South Papua, Central Papua, Highland Papua and Southwest Papua, all created in 2022 — are the smallest and sit outside this top twelve.')}
<div class="callout"><p><b>New provinces:</b> Indonesia had 34 provinces until 2022, when four new ones were carved out of Papua, bringing the total to 38.</p></div>`;
}

export function setProvinceQuery(q) {
  provinceQuery = q;
}

export function setProvinceSort(key) {
  if (provinceSort.key === key) {
    provinceSort.dir = -provinceSort.dir;
  } else {
    provinceSort = { key, dir: key === 'population' ? -1 : 1 };
  }
}

export function about() {
  return `<p class="breadcrumb"><a href="#/">Home</a> / About</p>
<h1>About StatNusa</h1>
<p class="lede">StatNusa gathers the headline national statistics of Indonesia in one place, in plain language, with the source and year of every figure.</p>
<h2>Sources</h2>
<p>Almost every figure here comes from <b>Badan Pusat Statistik (BPS)</b> — Statistics Indonesia — the government agency that runs the census, the national accounts and the labour-force survey. The reference year is <b>2024</b> throughout. The one exception is the internet-user count, which comes from the <b>APJII 2024 survey</b> (Asosiasi Penyelenggara Jasa Internet Indonesia), because BPS does not publish that series.</p>
<h2>What the numbers mean</h2>
<ul>
  <li><b>GDP</b> is gross domestic product at current prices; growth is in real (constant-price) terms.</li>
  <li><b>Inflation</b> is the consumer price index, year on year in December.</li>
  <li><b>Poverty</b> counts people below the national poverty line, measured each March and September.</li>
  <li><b>Unemployment</b> is the open unemployment rate from the August labour-force survey (Sakernas).</li>
  <li><b>HDI (IPM)</b> is the Human Development Index on BPS's 0–100 scale.</li>
</ul>
<h2>Method</h2>
<p>Figures are rounded as published: population to one decimal place in millions, money to the nearest trillion or billion rupiah, rates to two decimals. Where BPS revised a series, the latest published value is used. Nothing on this site is estimated by us, and nothing is fetched from the network — every figure sits in the site's own files, so the site works fully offline.</p>
<p>Updated 26 November 2026. StatNusa is an independent reference site and is not affiliated with BPS.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the home page</a>.</p>`;
}
