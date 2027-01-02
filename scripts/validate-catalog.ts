import { existsSync } from "node:fs";
import { join } from "node:path";

import { PRODUCTS } from "../src/features/catalog/mocks";
import { PRODUCT_SIZE_OPTIONS } from "../src/features/catalog/constants";

const errors: string[] = [];

const productIds = new Set<string>();
const productSlugs = new Set<string>();
const variantIds = new Set<string>();
const variantSkus = new Set<string>();
const imageIds = new Set<string>();
const imagePaths = new Set<string>();

function assertUnique(set: Set<string>, value: string, label: string) {
  if (set.has(value)) errors.push(`Duplicate ${label}: ${value}`);
  set.add(value);
}

// Validate catalogue size
if (PRODUCTS.length !== 48){
  errors.push(`Expected 48 products, found ${PRODUCTS.length}`);
}

// Validate gender distribution
for (const gender of ["women", "men", "unisex"] as const) {
  const count = PRODUCTS.filter((product) => product.gender === gender).length;

  if (count !== 16) {
    errors.push(`Expected 16 ${gender} products, found ${count}`);
  }
}

for (const product of PRODUCTS) {
  const label = `${product.id} (${product.name})`;

  // Product identity
  assertUnique(productIds, product.id, "product ID");
  assertUnique(productSlugs, product.slug, "product slug");

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.slug)) {
    errors.push(`${label}: Invalid slug`);
  }

  if (!product.name.trim()) {
    errors.push(`${label}: Missing product name`);
  }

  if (!product.description.trim()) {
    errors.push(`${label}: Missing description`);
  }

  if (product.currency !== "INR") {
    errors.push(`${label}: Invalid currency`);
  }

  // Product variants
  if (product.variants.length === 0) {
    errors.push(`${label}: No variants`);
  }

  const sizes = new Set<string>();

  const allowedSizes: readonly string[] =
    PRODUCT_SIZE_OPTIONS[product.productType];

  for (const variant of product.variants) {
    assertUnique(variantIds, variant.id, "variant ID");
    assertUnique(variantSkus, variant.sku, "variant SKU");

    if (sizes.has(variant.size)) {
      errors.push(`${label}: Duplicate size ${variant.size}`);
    }

    sizes.add(variant.size);

    if (!allowedSizes.includes(variant.size)) {
      errors.push(`${label}: Invalid size ${variant.size}`);
    }

    // Prices must be positive integer paise
    if (!Number.isSafeInteger(variant.price) || variant.price <= 0) {
      errors.push(`${variant.sku}: Invalid price`);
    }

    if (
      variant.compareAtPrice !== null &&
      (!Number.isSafeInteger(variant.compareAtPrice) ||
        variant.compareAtPrice <= variant.price)
    ) {
      errors.push(`${variant.sku}: Invalid compare-at price`);
    }

    // Inventory must be a non-negative integer
    if (!Number.isSafeInteger(variant.stock) || variant.stock < 0) {
      errors.push(`${variant.sku}: Invalid stock`);
    }

    // Validate colour
    if (!/^#[0-9A-Fa-f]{6}$/.test(variant.color.hex)) {
      errors.push(`${variant.sku}: Invalid colour hex`);
    }
  }

  // Product images
  if (product.images.length === 0) {
    errors.push(`${label}: Missing product images`);
  }

  const primaryImages = product.images.filter((image) => image.isPrimary);
  if (primaryImages.length !== 1) {
    errors.push(`${label}: Expected exactly one primary image`);
  }

  for (const image of product.images) {
    assertUnique(imageIds, image.id, "image ID");
    assertUnique(imagePaths, image.src, "image path");

    const expectedPath =
      `/images/products/${product.gender}/` +
      `${product.id}-${product.slug}.webp`;

    if (image.isPrimary && image.src !== expectedPath) {
      errors.push(`${label}: Unexpected primary image path`);
    }

    const absolutePath = join(
      process.cwd(),
      "public",
      image.src.replace(/^\/+/, ""),
    );

    if (!existsSync(absolutePath)) {
      errors.push(`${label}: Image not found — ${image.src}`);
    }

    if (!image.alt.trim()) {
      errors.push(`${label}: Missing image alt text`);
    }

    if (
      !Number.isSafeInteger(image.width) ||
      !Number.isSafeInteger(image.height) ||
      image.width <= 0 ||
      image.height <= 0
    ) {
      errors.push(`${label}: Invalid image dimensions`);
    }
  }

  // Product metadata
  if (product.seasons.length === 0) {
    errors.push(`${label}: Missing seasons`);
  }

  if (product.occasions.length === 0) {
    errors.push(`${label}: Missing occasions`);
  }

  if (product.collections.length === 0) {
    errors.push(`${label}: Missing collections`);
  }

  if (product.textile.materials.length === 0) {
    errors.push(`${label}: Missing textile materials`);
  }

  if (!product.seo.title.trim() || !product.seo.description.trim()) {
    errors.push(`${label}: Missing SEO metadata`);
  }
}

// Catalogue statistics
const variants = PRODUCTS.flatMap((product) => product.variants);
const featured = PRODUCTS.filter((product) => product.isFeatured);
const newArrivals = PRODUCTS.filter((product) => product.isNewArrival);

const soldOut = PRODUCTS.filter(
  (product) =>
    !product.variants.some((variant) => variant.isActive && variant.stock > 0),
);

const onSale = PRODUCTS.filter((product) =>
  product.variants.some(
    (variant) =>
      variant.isActive &&
      variant.compareAtPrice !== null &&
      variant.compareAtPrice > variant.price,
  ),
);

console.log("\nKOSHĀR — Catalogue Validation\n");

console.table({
  Products: PRODUCTS.length,
  Womenswear: PRODUCTS.filter((p) => p.gender === "women").length,
  Menswear: PRODUCTS.filter((p) => p.gender === "men").length,
  Unisex: PRODUCTS.filter((p) => p.gender === "unisex").length,
  Variants: variants.length,
  Images: imagePaths.size,
  Featured: featured.length,
  "New arrivals": newArrivals.length,
  "On sale": onSale.length,
  "Sold out": soldOut.length,
  "Total stock": variants.reduce((total, variant) => total + variant.stock, 0),
  Errors: errors.length,
});

if (errors.length > 0) {
  console.error("\nCatalogue validation failed:\n");

  for (const error of errors) {
    console.error(`✗ ${error}`);
  }

  process.exitCode = 1;
} else {
  console.log("\n✓ Catalogue validation passed.");
}
