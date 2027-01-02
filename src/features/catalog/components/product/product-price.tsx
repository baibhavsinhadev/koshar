"use client";

import { cn } from "@/lib/utils";
import useCurrencyStore from "@/stores/currency-store";

import { getDisplayPrice } from "@/features/catalog/utils";

interface ProductPriceProps {
  price: number | null;
  compareAtPrice?: number | null;
  hasRange?: boolean;
  className?: string;
}

function ProductPrice({
  price,
  compareAtPrice = null,
  hasRange = false,
  className,
}: ProductPriceProps) {
  const currency = useCurrencyStore((state) => state.currency);
  const snapshot = useCurrencyStore((state) => state.snapshot);
  const status = useCurrencyStore((state) => state.status);

  if (price === null) {
    return (
      <span
        data-slot="product-price"
        className={cn("text-sm text-muted-foreground", className)}
      >
        Price Unavailable
      </span>
    );
  }

  const displayPrice = getDisplayPrice(price, currency, snapshot);

  const displayCompareAtPrice =
    compareAtPrice !== null && compareAtPrice > price && !hasRange
      ? getDisplayPrice(compareAtPrice, currency, snapshot)
      : null;

  const isFallback = displayPrice.isFallback;

  const isLoading = status === "loading" && isFallback;
  const isStale = status === "stale" && currency !== "INR" && !isFallback;

  const priceNote = isLoading
    ? "Updating exchange rates"
    : isFallback
      ? "Exchange rates unavailable. Showing INR."
      : isStale
        ? "Using last available exchange rates."
        : undefined;

  return (
    <div
      data-slot="product-price"
      data-currency={displayPrice.currency}
      data-fallback={isFallback}
      data-loading={isLoading}
      data-stale={isStale}
      title={priceNote}
      className={cn("flex flex-wrap items-center gap-x-2 gap-y-1", className)}
    >
      <span
        className={cn(
          "text-sm font-medium tabular-nums",
          isLoading && "opacity-60",
        )}
      >
        {hasRange && "From "}
        {displayPrice.formatted}
      </span>

      {displayCompareAtPrice && (
        <span className="text-xs text-muted-foreground line-through tabular-nums">
          {displayCompareAtPrice.formatted}
        </span>
      )}

      {isFallback && (
        <span className="text-[10px] text-muted-foreground">
          {isLoading ? "Updating…" : "INR"}
        </span>
      )}

      {isStale && (
        <span className="text-[10px] text-muted-foreground">Est.</span>
      )}
    </div>
  );
}

export default ProductPrice;
