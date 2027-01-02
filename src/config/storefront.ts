export const STOREFRONT_CONFIG = {
  brand: {
    name: "KOSHĀR",
    description: "Heritage, woven into contemporary form.",
  },

  header: { scrollThreshold: 24 },

  navigation: [
    { label: "Shop", href: "/shop" },
    { label: "Editorial", href: "/editorial" },
    { label: "Heritage", href: "/heritage" },
    { label: "Atelier", href: "/atelier" },
  ],

  currencies: ["INR", "USD", "EUR", "GBP"],
  defaultCurrency: "INR",
} as const;

export type Currency = (typeof STOREFRONT_CONFIG.currencies)[number];
