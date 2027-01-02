import type { Currency } from "./storefront";

interface CurrencyDefinition {
  symbol: string;
  name: string;
  locale: string;
}

export const CURRENCY_CONFIG = {
  INR: {
    symbol: "₹",
    name: "Indian Rupee",
    locale: "en-IN",
  },

  USD: {
    symbol: "$",
    name: "US Dollar",
    locale: "en-US",
  },

  EUR: {
    symbol: "€",
    name: "Euro",
    locale: "en-IE",
  },

  GBP: {
    symbol: "£",
    name: "British Pound",
    locale: "en-GB",
  },
} as const satisfies Record<Currency, CurrencyDefinition>;

export const EXCHANGE_RATE_CONFIG = {
  provider: "frankfurter",
  endpoint: "https://api.frankfurter.dev/v2/rates",
  baseCurrency: "INR",
  cacheDuration: 60 * 60 * 24,
  requestTimeout: 8000,
} as const;

export const SUPPORTED_CURRENCIES = Object.keys(CURRENCY_CONFIG) as Currency[];
