// Indonesia in Numbers — the figures behind the site.
//
// Every figure below was checked against a named publisher before it was
// put here. Each entry carries its own source and year, and the Sources page
// lists them again. Nothing here is invented: where publishers disagree
// (BPS and the World Bank count population differently), the site says which
// measure it shows.

const STATS = {
  country: "Indonesia",
  tagline: "The world's fourth most populous country, Southeast Asia's largest economy.",
  updated: "November 2026",

  // Headline cards on the overview page.
  headline: [
    { label: "Population", value: "284.4m", note: "4th largest in the world", source: "BPS — Statistics Indonesia", year: "2025" },
    { label: "GDP", value: "$1.40tn", note: "16th largest economy", source: "World Bank", year: "2024" },
    { label: "GDP per person", value: "$4,925", note: "Upper middle income", source: "World Bank", year: "2024" },
    { label: "GDP growth", value: "5.03%", note: "Real, year on year", source: "BPS — Statistics Indonesia", year: "2024" },
    { label: "Inflation", value: "1.57%", note: "Consumer prices, annual average", source: "BPS — Statistics Indonesia", year: "2024" },
    { label: "Life expectancy", value: "71.3 yrs", note: "At birth", source: "World Bank", year: "2024" }
  ],

  // Real GDP growth, annual % (BPS via Indonesia Investments; 2020 from World Bank).
  growth: [
    { year: "2020", value: -2.07 },
    { year: "2021", value: 3.69 },
    { year: "2022", value: 5.31 },
    { year: "2023", value: 5.05 },
    { year: "2024", value: 5.03 }
  ],
  growthSource: "BPS — Statistics Indonesia",

  // Total population, millions (World Bank, World Development Indicators).
  population: [
    { year: "2015", value: 258.4 },
    { year: "2016", value: 261.6 },
    { year: "2017", value: 264.7 },
    { year: "2018", value: 267.7 },
    { year: "2019", value: 270.6 },
    { year: "2020", value: 273.5 },
    { year: "2021", value: 276.4 },
    { year: "2022", value: 279.1 },
    { year: "2023", value: 282.1 },
    { year: "2024", value: 285.1 }
  ],
  populationSource: "World Bank, World Development Indicators",
  populationNote: "BPS, Indonesia's statistics office, puts the 2025 mid-year population at 284.44 million — a projection, not the same measure as the World Bank series above.",

  // Age structure, % of population (UN World Population Prospects 2024, via Worldometer).
  ageGroups: [
    { label: "Aged 0–14", value: 23.9 },
    { label: "Aged 15–64", value: 68.3 },
    { label: "Aged 65+", value: 7.8 }
  ],
  ageSource: "UN World Population Prospects 2024",

  // Economy page figures.
  economy: [
    { label: "GDP (nominal)", value: "$1.396 trillion", source: "World Bank", year: "2024" },
    { label: "GDP (PPP)", value: "$4.67 trillion", source: "World Bank", year: "2024" },
    { label: "GDP per person", value: "$4,925", source: "World Bank", year: "2024" },
    { label: "GDP per person (PPP)", value: "$16,448", source: "World Bank", year: "2024" },
    { label: "GNI per person", value: "$4,910", source: "World Bank", year: "2024" },
    { label: "Foreign direct investment", value: "$24.2 billion", source: "World Bank", year: "2024" },
    { label: "Inflation (CPI, annual average)", value: "1.57%", source: "BPS — Statistics Indonesia", year: "2024" },
    { label: "Open unemployment rate", value: "4.76%", source: "BPS — Statistics Indonesia", year: "Feb 2025" },
    { label: "Poverty rate", value: "8.47%", note: "23.85 million people below the national line", source: "BPS — Statistics Indonesia", year: "Mar 2025" },
    { label: "Extreme poverty", value: "0.85%", note: "2.38 million people", source: "BPS — Statistics Indonesia", year: "Mar 2025" }
  ],

  // People page figures.
  people: [
    { label: "Population", value: "284.44 million", source: "BPS — Statistics Indonesia", year: "2025" },
    { label: "Population growth", value: "0.79%", note: "Year on year", source: "BPS — Statistics Indonesia", year: "2025" },
    { label: "Working-age population (15–64)", value: "199 million", note: "69.0% of the population", source: "Ministry of Home Affairs (Dukcapil)", year: "2025" },
    { label: "Urban population", value: "59.4%", source: "World Bank", year: "2025" },
    { label: "Median age", value: "29.8 years", source: "United Nations", year: "2023" },
    { label: "Fertility rate", value: "2.12", note: "Births per woman", source: "World Bank", year: "2024" },
    { label: "Largest province", value: "West Java", note: "50.8 million people", source: "BPS — Statistics Indonesia", year: "2025" },
    { label: "Population density", value: "150 per km²", source: "World Bank", year: "2024" }
  ],

  // Health and education page figures.
  wellbeing: [
    { label: "Life expectancy at birth", value: "71.3 years", source: "World Bank", year: "2024" },
    { label: "Life expectancy — women", value: "73.4 years", source: "World Bank", year: "2024" },
    { label: "Life expectancy — men", value: "69.2 years", source: "World Bank", year: "2024" },
    { label: "Human Development Index", value: "0.728", note: "High human development", source: "UNDP", year: "2023" },
    { label: "Adult literacy", value: "96%", note: "Aged 15 and over", source: "World Bank", year: "2020" },
    { label: "Tertiary enrolment", value: "44.9%", note: "Share of the usual age group", source: "World Bank", year: "2023" },
    { label: "Internet users", value: "72.8%", note: "Share of the population", source: "World Bank", year: "2024" },
    { label: "Mobile subscriptions", value: "122.5", note: "Per 100 people", source: "World Bank", year: "2024" }
  ],

  // GDP per person, current US$, 2024 (World Bank, World Development Indicators).
  asean: [
    { country: "Singapore", value: 90674 },
    { country: "Malaysia", value: 11874 },
    { country: "Thailand", value: 7347 },
    { country: "Indonesia", value: 4925 },
    { country: "Vietnam", value: 4717 },
    { country: "Philippines", value: 3985 }
  ],
  aseanSource: "World Bank, World Development Indicators",
  aseanNote: "Current US dollars show the raw income gap, not cost-of-living differences. In PPP terms Indonesia's GDP per person is $16,448 (World Bank, 2024)."
};
