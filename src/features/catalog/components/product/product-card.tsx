import Link from "next/link";
import Image from "next/image";

import { cn } from "@/lib/utils";

import type { Product } from "../../types";

import {
  formatPrice,
  getDisplayVariant,
  getPrimaryImage,
  getProductPriceRange,
  isProductAvailable,
  isProductOnSale,
} from "../../utils";

import { PRODUCT_TYPES } from "../../constants";

interface ProductCardProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

function ProductCard({
  product,
  className,
  priority = false,
}: ProductCardProps) {
  const image = getPrimaryImage(product);
  const variant = getDisplayVariant(product);
  const priceRange = getProductPriceRange(product);

  const isAvailable = isProductAvailable(product);
  const isOnSale = isProductOnSale(product);

  const badge = !isAvailable
    ? "Sold Out"
    : isOnSale
      ? "Sale"
      : product.isNewArrival
        ? "New"
        : null;

  const formattedPrice = priceRange
    ? priceRange.hasRange
      ? `From ${formatPrice(priceRange.min, product.currency)}`
      : formatPrice(priceRange.min, product.currency)
    : "Price Unavailable";

  return (
    <article
      data-slot="product-card"
      data-product-id={product.id}
      data-available={isAvailable}
      className={cn("group min-w-0", className)}
    >
      <Link
        href={`/products/${product.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <div
          data-slot="product-card-media"
          className="relative aspect-4/5 overflow-hidden bg-muted"
        >
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
              className={cn(
                "object-cover transition-transform duration-700 ease-out",
                "motion-safe:group-hover:scale-105",
                !isAvailable && "opacity-70",
              )}
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <span className="text-xs text-muted-foreground">
                Image unavailable
              </span>
            </div>
          )}

          {badge && (
            <span
              data-slot="product-card-badge"
              className={cn(
                "absolute top-3 left-3 z-10",
                "bg-background px-3 py-1.5",
                "text-[10px] font-medium tracking-widest uppercase",
              )}
            >
              {badge}
            </span>
          )}
        </div>

        <div data-slot="product-card-content" className="space-y-2 pt-4">
          <p className="text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
            {PRODUCT_TYPES[product.productType]}
          </p>

          <h3
            className={cn(
              "font-serif text-lg leading-snug",
              "transition-colors duration-300",
              "group-hover:text-muted-foreground",
              "sm:text-xl",
            )}
          >
            {product.name}
          </h3>

          <div
            data-slot="product-card-price"
            className="flex flex-wrap items-center gap-x-2 gap-y-1"
          >
            <span className="text-sm font-medium">{formattedPrice}</span>

            {isOnSale &&
              !priceRange?.hasRange &&
              variant?.compareAtPrice != null && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(variant.compareAtPrice, product.currency)}
                </span>
              )}
          </div>

          {variant && (
            <div
              data-slot="product-card-color"
              className="flex items-center gap-2 pt-1"
            >
              <span
                aria-hidden="true"
                className="size-3.5 rounded-full border border-foreground/10"
                style={{
                  backgroundColor: variant.color.hex,
                }}
              />

              <span className="text-xs text-muted-foreground">
                {variant.color.name}
              </span>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}

export default ProductCard;
