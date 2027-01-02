import type { ProductType } from "../types";

export const STANDARD_APPAREL_SIZES = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
] as const;

export const ONE_SIZE = ["One Size"] as const;

export const PRODUCT_SIZE_OPTIONS = {
  saree: ONE_SIZE,
  kurta: STANDARD_APPAREL_SIZES,
  "kurta-set": STANDARD_APPAREL_SIZES,
  lehenga: ["XS", "S", "M", "L", "XL"],
  dupatta: ONE_SIZE,
  shawl: ONE_SIZE,
  dress: STANDARD_APPAREL_SIZES,
  "nehru-jacket": ["S", "M", "L", "XL", "XXL"],
  sherwani: ["S", "M", "L", "XL", "XXL"],
  shirt: ["S", "M", "L", "XL", "XXL"],
  "dhoti-set": ["S", "M", "L", "XL", "XXL"],
  stole: ONE_SIZE,
  scarf: ONE_SIZE,
  tote: ONE_SIZE,
  pouch: ONE_SIZE,
  "cushion-cover": ["16 × 16 in", "18 × 18 in"],
  "table-runner": ["72 in", "90 in"],
  throw: ONE_SIZE,
} as const satisfies Record<ProductType, readonly string[]>;
