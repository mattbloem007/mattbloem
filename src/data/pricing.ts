// Single source of truth for pricing copy (used by /pricing, structured data and llms.txt).

export interface PricingPackage {
  name: string;
  price: number;
  from: boolean;
  popular: boolean;
  tagline: string;
  features: string[];
}

export const formatZar = (amount: number) =>
  "R" + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export const instalments = [3, 6, 12];

export const packages: PricingPackage[] = [
  {
    name: "Launch",
    price: 12500,
    from: false,
    popular: false,
    tagline: "A clean, fast, lightweight website or blog you can update yourself.",
    features: [
      "Up to 5 pages or posts",
      "Custom design using a proven design system",
      "Content setup and basic SEO",
      "Handover doc and onboarding walkthrough",
      "Deployed to hosting you control",
    ],
  },
  {
    name: "Commerce",
    price: 24000,
    from: false,
    popular: true,
    tagline: "A self-hosted shop that takes payments and stays yours.",
    features: [
      "Everything in Launch",
      "Product catalogue, cart, and checkout",
      "Payments and shipping setup",
      "Order notifications and admin flow",
      "Handover doc and onboarding walkthrough",
    ],
  },
  {
    name: "Full build",
    price: 40000,
    from: true,
    popular: false,
    tagline: "Custom functionality, migrations, and integrations.",
    features: [
      "Everything in Commerce",
      "Custom features and third-party integrations",
      "Content migration from your existing site",
      "Performance and accessibility pass",
      "Priority timeline",
    ],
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
