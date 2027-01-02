import type { Product, ProductVariant } from "../types";

export function getPrimaryImage(product: Product) {
  return (
    product.images.find((image) => image.isPrimary) ?? product.images[0] ?? null
  );
}

export function getActiveVariants(product: Product): ProductVariant[] {
  return product.variants.filter((variant) => variant.isActive);
}

export function getAvailableVariants(product: Product): ProductVariant[] {
  return getActiveVariants(product).filter((variant) => variant.stock > 0);
}

export function isProductAvailable(product: Product): boolean {
  return (
    product.status === "active" && getAvailableVariants(product).length > 0
  );
}

export function getProductPriceRange(product: Product) {
  const variants = getActiveVariants(product);

  if (variants.length === 0) {
    return null;
  }

  const prices = variants.map((variant) => variant.price);

  const min = Math.min(...prices);
  const max = Math.max(...prices);

  return {
    min,
    max,
    hasRange: min !== max,
  };
}

export function getDisplayVariant(product: Product): ProductVariant | null {
  const available = getAvailableVariants(product);

  const variants =
    available.length > 0 ? available : getActiveVariants(product);

  return variants.reduce<ProductVariant | null>(
    (lowest, variant) =>
      lowest === null || variant.price < lowest.price ? variant : lowest,
    null,
  );
}

export function isProductOnSale(product: Product): boolean {
  const variant = getDisplayVariant(product);

  return (
    variant !== null &&
    variant.compareAtPrice !== null &&
    variant.compareAtPrice > variant.price
  );
}

export function getProductStock(product: Product): number {
  return getActiveVariants(product).reduce(
    (total, variant) => total + variant.stock,
    0,
  );
}
