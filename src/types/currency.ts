import type { Currency } from "@/config/storefront";

export type ExchangeRates = Record<Currency, number>;

export interface ExchangeRateSnapshot {
  base: Currency;
  rates: ExchangeRates;
  dates: Record<Currency, string | null>;
  fetchedAt: string;
}

export interface FrankfurterRate {
  date: string;
  base: string;
  quote: string;
  rate: number;
}

export type ExchangeRateStatus =
  | "idle"
  | "loading"
  | "ready"
  | "stale"
  | "error";
