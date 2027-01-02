import { Currency } from "@/config/storefront";

import { ExchangeRateSnapshot } from "@/types/currency";

export interface ConvertedAmount {
  amount: number;
  currency: Currency;
  isFallback: boolean;
}

function convertCurrency(
  amount: number,
  targetCurrency: Currency,
  snapshot: ExchangeRateSnapshot | null,
): ConvertedAmount {
  if (!Number.isFinite(amount)) throw new Error("Invalid currency amount");

  if (targetCurrency === "INR") {
    return {
      amount,
      currency: "INR",
      isFallback: false,
    };
  }

  const rate =
    snapshot?.base === "INR" ? snapshot.rates[targetCurrency] : undefined;

  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) {
    return {
      amount,
      currency: "INR",
      isFallback: true,
    };
  }

  return {
    amount: amount * rate,
    currency: targetCurrency,
    isFallback: false,
  };
}

export default convertCurrency;
