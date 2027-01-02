import { CURRENCY_MINOR_UNIT_FACTOR } from "../constants";

import type { Currency } from "@/config/storefront";
import type { ExchangeRateSnapshot } from "@/types/currency";

import convertCurrency from "@/lib/currency/convert-currency";
import formatCurrency from "@/lib/currency/format-currency";

export interface DisplayPrice {
  amount: number;
  currency: Currency;
  formatted: string;
  isFallback: boolean;
}

export function toMinorUnits(amount: number): number {
  return Math.round(amount * CURRENCY_MINOR_UNIT_FACTOR);
}

export function fromMinorUnits(amount: number): number {
  return amount / CURRENCY_MINOR_UNIT_FACTOR;
}

export function formatPrice(
  amount: number,
  currency: Currency = "INR",
): string {
  return formatCurrency(fromMinorUnits(amount), currency);
}

export function getDisplayPrice(
  amount: number,
  targetCurrency: Currency,
  snapshot: ExchangeRateSnapshot | null,
): DisplayPrice {
  const baseAmount = fromMinorUnits(amount);

  const converted = convertCurrency(baseAmount, targetCurrency, snapshot);

  return {
    ...converted,
    formatted: formatCurrency(converted.amount, converted.currency),
  };
}

export function calculateDiscountPercentage(
  price: number,
  compareAtPrice: number | null,
): number {
  if (
    compareAtPrice === null ||
    compareAtPrice <= price ||
    compareAtPrice <= 0
  ) {
    return 0;
  }

  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
