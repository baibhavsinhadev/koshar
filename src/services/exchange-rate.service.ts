import axios from "axios";
import { unstable_cache } from "next/cache";

import { EXCHANGE_RATE_CONFIG, SUPPORTED_CURRENCIES } from "@/config/currency";

import type { Currency } from "@/config/storefront";

import type {
  ExchangeRates,
  ExchangeRateSnapshot,
  FrankfurterRate,
} from "@/types/currency";

const exchangeRateClient = axios.create({
  baseURL: EXCHANGE_RATE_CONFIG.endpoint,
  timeout: EXCHANGE_RATE_CONFIG.requestTimeout,
  headers: { Accept: "application/json" },
});

function isFrankfurterRate(value: unknown): value is FrankfurterRate {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;

  return (
    typeof item.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
    typeof item.base === "string" &&
    typeof item.quote === "string" &&
    typeof item.rate === "number" &&
    Number.isFinite(item.rate) &&
    item.rate > 0
  );
}

async function requestExchangeRates(): Promise<ExchangeRateSnapshot> {
  const { baseCurrency } = EXCHANGE_RATE_CONFIG;

  const quoteCurrencies = SUPPORTED_CURRENCIES.filter(
    (currency) => currency !== baseCurrency,
  );

  const { data } = await exchangeRateClient.get<unknown>("", {
    params: { base: baseCurrency, quotes: quoteCurrencies.join(",") },
  });

  if (!Array.isArray(data) || !data.every(isFrankfurterRate)) {
    throw new Error("Invalid exchange rate provider response");
  }

  const rates: Partial<ExchangeRates> = { [baseCurrency]: 1 };
  const dates: Partial<Record<Currency, string | null>> = {
    [baseCurrency]: null,
  };

  for (const item of data) {
    if (item.base !== baseCurrency) continue;

    const currency = quoteCurrencies.find((code) => code === item.quote);
    if (!currency) continue;

    rates[currency] = item.rate;
    dates[currency] = item.date;
  }

  const hasAllRates = SUPPORTED_CURRENCIES.every((currency) => {
    const rate = rates[currency];
    return typeof rate === "number" && Number.isFinite(rate) && rate > 0;
  });

  if (!hasAllRates) throw new Error("One or more exchange rates are missing");

  return {
    base: baseCurrency,
    rates: rates as ExchangeRates,
    dates: dates as Record<Currency, string | null>,
    fetchedAt: new Date().toISOString(),
  };
}

export const getExchangeRates = unstable_cache(
  requestExchangeRates,
  [
    "exchange-rates",
    EXCHANGE_RATE_CONFIG.provider,
    EXCHANGE_RATE_CONFIG.baseCurrency,
    SUPPORTED_CURRENCIES.join(","),
  ],
  { revalidate: EXCHANGE_RATE_CONFIG.cacheDuration, tags: ["exchange-rates"] },
);
