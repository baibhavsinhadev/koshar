import { CURRENCY_MINOR_UNIT_FACTOR } from "../constants";

import type { ProductCurrency } from "../types";

export function toMinorUnits(amount: number): number {
  return Math.round(amount * CURRENCY_MINOR_UNIT_FACTOR);
}

export function fromMinorUnits(amount: number): number {
  return amount / CURRENCY_MINOR_UNIT_FACTOR;
}

export function formatPrice(
  amount: number,
  currency: ProductCurrency = "INR",
): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(fromMinorUnits(amount));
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
