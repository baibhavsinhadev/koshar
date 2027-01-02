import type { Currency } from "@/config/storefront";
import { CURRENCY_CONFIG } from "@/config/currency";

function formatCurrency(amount: number, currency: Currency = "INR"): string {
  return new Intl.NumberFormat(CURRENCY_CONFIG[currency].locale, {
    style: "currency",
    currency,
    minimumFractionDigits: currency === "INR" ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export default formatCurrency;
