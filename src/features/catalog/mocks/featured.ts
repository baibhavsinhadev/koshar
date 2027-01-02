import { PRODUCTS } from "./products";
import { FEATURED_PRODUCT_IDS } from "../constants";
import { isProductAvailable } from "../utils/product";

import type { Product } from "../types";

export const FEATURED_PRODUCTS: readonly Product[] = FEATURED_PRODUCT_IDS.map(
  (id) => PRODUCTS.find((product) => product.id === id),
).filter(
  (product): product is Product =>
    product !== undefined && product.isFeatured && isProductAvailable(product),
);
