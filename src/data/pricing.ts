// Single source of truth for pricing copy (used by /pricing, structured data,
// /llms.txt, the regional price switcher and the project intake budget field).
//
// International prices are set per market from local freelance benchmarks — not
// converted from ZAR. Each package is an indicative range: the lower number is
// the "from" price and the upper number is the top of the typical range for the
// agreed scope. The final quote is fixed in writing after a scope call.

export type RegionId = "za" | "us" | "uk" | "eu";
export type CurrencyCode = "ZAR" | "USD" | "GBP" | "EUR";

export interface PriceRange {
  from: number;
  to: number;
}

export interface PricingRegion {
  id: RegionId;
  label: string;
  currency: CurrencyCode;
  locale: string;
}

export interface PricingPackage {
  name: string;
  popular: boolean;
  tagline: string;
  features: string[];
  prices: Record<RegionId, PriceRange>;
}

export interface BudgetOption {
  value: string;
  label: string;
}

export const regions: PricingRegion[] = [
  { id: "za", label: "South Africa & rest of world", currency: "ZAR", locale: "en-ZA" },
  { id: "us", label: "United States", currency: "USD", locale: "en-US" },
  { id: "uk", label: "United Kingdom", currency: "GBP", locale: "en-GB" },
  { id: "eu", label: "European Union", currency: "EUR", locale: "en-IE" },
];

export const defaultRegion: RegionId = "za";

export const regionById = Object.fromEntries(
  regions.map((region) => [region.id, region])
) as Record<RegionId, PricingRegion>;

export const isRegionId = (value: unknown): value is RegionId =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(regionById, value);

/** Accepts the canonical ids plus friendly aliases used in links and storage. */
export const parseRegionId = (value: string | null | undefined): RegionId | null => {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (["za", "zar", "row", "global", "world"].includes(normalized)) return "za";
  if (["us", "usa", "usd"].includes(normalized)) return "us";
  if (["uk", "gb", "gbr", "gbp"].includes(normalized)) return "uk";
  if (["eu", "eur"].includes(normalized)) return "eu";
  return null;
};

// EU-27 country codes. US pricing is for the United States; UK pricing is for
// Great Britain and Northern Ireland (ISO "GB"); everywhere else uses ZAR.
const US_COUNTRY_CODES = new Set(["US"]);
const UK_COUNTRY_CODES = new Set(["GB", "UK"]);
const EU_COUNTRY_CODES = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE",
]);

export const regionForCountry = (countryCode: string | null | undefined): RegionId => {
  const code = countryCode?.trim().toUpperCase();
  if (!code) return defaultRegion;
  if (US_COUNTRY_CODES.has(code)) return "us";
  if (UK_COUNTRY_CODES.has(code)) return "uk";
  if (EU_COUNTRY_CODES.has(code)) return "eu";
  return defaultRegion;
};

export const instalments = [3, 6, 12];

export const packages: PricingPackage[] = [
  {
    name: "Launch",
    popular: false,
    tagline: "A clean, fast, lightweight website or blog you can update yourself.",
    features: [
      "Up to 5 pages or posts",
      "Custom design using a proven design system",
      "Content setup and basic SEO",
      "Handover doc and onboarding walkthrough",
      "Deployed to hosting you control",
    ],
    prices: {
      za: { from: 12500, to: 16500 },
      us: { from: 1900, to: 2600 },
      uk: { from: 1500, to: 2000 },
      eu: { from: 1750, to: 2300 },
    },
  },
  {
    name: "Commerce",
    popular: true,
    tagline: "A self-hosted shop that takes payments and stays yours.",
    features: [
      "Everything in Launch",
      "Product catalogue, cart, and checkout",
      "Payments and shipping setup",
      "Order notifications and admin flow",
      "Handover doc and onboarding walkthrough",
    ],
    prices: {
      za: { from: 24000, to: 32000 },
      us: { from: 5900, to: 8000 },
      uk: { from: 4600, to: 6500 },
      eu: { from: 5500, to: 7500 },
    },
  },
  {
    name: "Full build",
    popular: false,
    tagline: "Custom functionality, migrations, and integrations.",
    features: [
      "Everything in Commerce",
      "Custom features and third-party integrations",
      "Content migration from your existing site",
      "Performance and accessibility pass",
      "Priority timeline",
    ],
    prices: {
      za: { from: 40000, to: 75000 },
      us: { from: 8000, to: 14000 },
      uk: { from: 6500, to: 11000 },
      eu: { from: 7500, to: 12500 },
    },
  },
];

export const included = [
  "Plain-language scope and fixed price before we start",
  "Mobile-first, accessible build",
  "Privacy-respecting pages",
  "Fast, lightweight static pages",
  "Source code and content in your ownership",
  "Handover documentation and walkthrough",
];

const zarFormatter = (amount: number) =>
  "R" + Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** Formats a whole amount in the region's currency, e.g. R12,500 or $1,900. */
export const formatMoney = (amount: number, regionId: RegionId): string => {
  if (regionId === "za") return zarFormatter(amount);
  const region = regionById[regionId];
  return new Intl.NumberFormat(region.locale, {
    style: "currency",
    currency: region.currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
};

/** Formats an indicative range, e.g. "R12,500 – R16,500". */
export const formatRange = (range: PriceRange, regionId: RegionId): string => {
  const low = formatMoney(range.from, regionId);
  if (range.to <= range.from) return low;
  return `${low} – ${formatMoney(range.to, regionId)}`;
};

/** Monthly instalment shown in the comparison table, rounded up to a whole unit. */
export const monthlyInstalment = (entryPrice: number, months: number): number =>
  Math.ceil(entryPrice / months);

export const formatZar = (amount: number) => zarFormatter(amount);

/**
 * Budget choices for the project intake form. Values are self-describing so a
 * submission from a US, UK or EU visitor is not misread as a ZAR budget.
 */
export const budgetOptionsByRegion: Record<RegionId, BudgetOption[]> = {
  za: [
    { value: "ZAR under R15,000", label: "Under R15,000" },
    { value: "ZAR R15,000 - R30,000", label: "R15,000 – R30,000" },
    { value: "ZAR R30,000 - R60,000", label: "R30,000 – R60,000" },
    { value: "ZAR R60,000+", label: "R60,000+" },
  ],
  us: [
    { value: "USD under $2,000", label: "Under $2,000" },
    { value: "USD $2,000 - $5,000", label: "$2,000 – $5,000" },
    { value: "USD $5,000 - $8,000", label: "$5,000 – $8,000" },
    { value: "USD $8,000+", label: "$8,000+" },
  ],
  uk: [
    { value: "GBP under £1,500", label: "Under £1,500" },
    { value: "GBP £1,500 - £4,500", label: "£1,500 – £4,500" },
    { value: "GBP £4,500 - £6,500", label: "£4,500 – £6,500" },
    { value: "GBP £6,500+", label: "£6,500+" },
  ],
  eu: [
    { value: "EUR under €1,750", label: "Under €1,750" },
    { value: "EUR €1,750 - €5,500", label: "€1,750 – €5,500" },
    { value: "EUR €5,500 - €7,500", label: "€5,500 – €7,500" },
    { value: "EUR €7,500+", label: "€7,500+" },
  ],
};
