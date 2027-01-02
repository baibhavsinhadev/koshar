import { WOMEN_PRODUCTS } from "./women";
import { MEN_PRODUCTS } from "./men";
import { UNISEX_PRODUCTS } from "./unisex";

import type { Product } from "../types";

export const PRODUCTS: readonly Product[] = [
  ...WOMEN_PRODUCTS,
  ...MEN_PRODUCTS,
  ...UNISEX_PRODUCTS,
];
