// The figures behind StatNusa. Every number below is a published figure from
// Badan Pusat Statistik (BPS, Statistics Indonesia) unless a line says otherwise,
// and every page of the site names its source and year beside the figure.
// Reference year is 2024 throughout; older years appear only in time series.

export const country = {
  name: 'Indonesia',
  tagline: 'Indonesia in numbers',
  capital: 'Jakarta',
  provinces: 38,
  islands: 17508,
  landAreaKm2: 1910000,
  currency: 'Indonesian rupiah (IDR)',
  timeZones: 'WIB, WITA, WIT (UTC+7 to UTC+9)',
  source: 'Badan Pusat Statistik (BPS)',
  updated: '26 November 2026',
};

// The headline indicators on the home page.
export const indicators = [
  { label: 'Population', value: '281.6m', note: 'mid-2024 estimate', source: 'BPS, 2024' },
  { label: 'GDP', value: 'Rp 22,139tn', note: 'current prices, 2024', source: 'BPS, 2024' },
  { label: 'Economic growth', value: '5.03%', note: 'real GDP growth, 2024', source: 'BPS, 2024' },
  { label: 'GDP per capita', value: 'Rp 78.6m', note: 'current prices, 2024', source: 'BPS, 2024' },
  { label: 'Inflation', value: '1.57%', note: 'year on year, Dec 2024', source: 'BPS, 2024' },
  { label: 'Unemployment', value: '4.91%', note: 'open unemployment, Aug 2024', source: 'BPS, 2024' },
  { label: 'Poverty rate', value: '9.03%', note: '25.22 million people, Mar 2024', source: 'BPS, 2024' },
  { label: 'Human Development Index', value: '75.02', note: 'IPM, 2024', source: 'BPS, 2024' },
];

// Real GDP growth, percent per year (BPS).
export const gdpGrowth = [
  { year: '2015', value: 4.88 },
  { year: '2016', value: 5.03 },
  { year: '2017', value: 5.07 },
  { year: '2018', value: 5.17 },
  { year: '2019', value: 5.02 },
  { year: '2020', value: -2.07 },
  { year: '2021', value: 3.7 },
  { year: '2022', value: 5.31 },
  { year: '2023', value: 5.05 },
  { year: '2024', value: 5.03 },
];

// Consumer price inflation, year on year in December, percent (BPS).
export const inflation = [
  { year: '2020', value: 1.68 },
  { year: '2021', value: 1.87 },
  { year: '2022', value: 5.51 },
  { year: '2023', value: 2.61 },
  { year: '2024', value: 1.57 },
];

// Population by island group, millions, mid-2024 estimate (BPS).
export const populationByIsland = [
  { label: 'Java', value: 156.9 },
  { label: 'Sumatra', value: 60.8 },
  { label: 'Sulawesi', value: 20.7 },
  { label: 'Kalimantan', value: 17.5 },
  { label: 'Bali & Nusa Tenggara', value: 15.9 },
  { label: 'Maluku & Papua', value: 9.8 },
];

// Age structure, share of population, 2024 (BPS).
export const ageStructure = [
  { label: 'Age 0–14', value: 24.0 },
  { label: 'Age 15–64', value: 68.9 },
  { label: 'Age 65+', value: 7.1 },
];

// Share of GDP by sector, percent, 2024 (BPS).
export const sectorShares = [
  { label: 'Manufacturing', value: 19.0 },
  { label: 'Wholesale & retail trade', value: 13.0 },
  { label: 'Agriculture, forestry & fishing', value: 12.5 },
  { label: 'Construction', value: 9.9 },
  { label: 'Mining & quarrying', value: 8.7 },
];

// The ten largest provinces by population, millions, mid-2024 estimate (BPS).
// A further two are listed so the provinces page shows a fuller table.
export const provinces = [
  { name: 'West Java', population: 50.35, capital: 'Bandung', island: 'Java' },
  { name: 'East Java', population: 41.81, capital: 'Surabaya', island: 'Java' },
  { name: 'Central Java', population: 37.89, capital: 'Semarang', island: 'Java' },
  { name: 'North Sumatra', population: 16.03, capital: 'Medan', island: 'Sumatra' },
  { name: 'Banten', population: 12.43, capital: 'Serang', island: 'Java' },
  { name: 'Jakarta', population: 10.68, capital: 'Jakarta', island: 'Java' },
  { name: 'South Sulawesi', population: 9.46, capital: 'Makassar', island: 'Sulawesi' },
  { name: 'Lampung', population: 9.39, capital: 'Bandar Lampung', island: 'Sumatra' },
  { name: 'South Sumatra', population: 8.99, capital: 'Palembang', island: 'Sumatra' },
  { name: 'Riau', population: 7.04, capital: 'Pekanbaru', island: 'Sumatra' },
  { name: 'West Sumatra', population: 6.03, capital: 'Padang', island: 'Sumatra' },
  { name: 'East Kalimantan', population: 3.98, capital: 'Samarinda', island: 'Kalimantan' },
];

// People: health, education and welfare (BPS, 2024 unless noted).
export const people = [
  { label: 'Life expectancy at birth', value: '74.15 years', source: 'BPS, 2024' },
  { label: 'Mean years of schooling', value: '9.00 years', source: 'BPS, 2024' },
  { label: 'Expected years of schooling', value: '13.21 years', source: 'BPS, 2024' },
  { label: 'Adult literacy rate', value: '96.5%', source: 'BPS, 2024' },
  { label: 'Poverty rate, urban', value: '7.09%', source: 'BPS, Mar 2024' },
  { label: 'Poverty rate, rural', value: '11.79%', source: 'BPS, Mar 2024' },
  { label: 'Gini ratio', value: '0.379', source: 'BPS, Mar 2024' },
  { label: 'Internet users', value: '221.6 million', source: 'APJII survey, 2024' },
];

// Trade, US$ billion (BPS, 2024).
export const trade = [
  { label: 'Exports', value: 'US$ 264.70bn', source: 'BPS, 2024' },
  { label: 'Imports', value: 'US$ 233.66bn', source: 'BPS, 2024' },
  { label: 'Trade balance', value: 'US$ 31.04bn surplus', source: 'BPS, 2024' },
];

// The latest releases a visitor would look for first.
export const releases = [
  { date: 'Nov 2024', title: 'GDP grew 5.03% in 2024; per-capita GDP reached Rp 78.62 million', source: 'BPS' },
  { date: 'Sep 2024', title: 'Open unemployment fell to 4.91% in August 2024', source: 'BPS' },
  { date: 'Jul 2024', title: 'Poverty rate eased to 9.03% in March 2024, down from 9.36%', source: 'BPS' },
  { date: 'Jan 2025', title: 'Inflation in December 2024 was 1.57% year on year', source: 'BPS' },
  { date: 'Nov 2024', title: 'Human Development Index rose to 75.02 in 2024', source: 'BPS' },
];
