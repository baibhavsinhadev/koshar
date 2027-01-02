import type {
  ProductGender,
  ProductDepartment,
  ProductType,
  ProductSeason,
  ProductOccasion,
  ProductStatus,
  ProductCurrency,
} from "../types";

export const PRODUCT_GENDERS = {
  women: "Women",
  men: "Men",
  unisex: "Unisex",
} as const satisfies Record<ProductGender, string>;

export const PRODUCT_DEPARTMENTS = {
  clothing: "Clothing",
  accessories: "Accessories",
  "home-textiles": "Home Textiles",
} as const satisfies Record<ProductDepartment, string>;

export const PRODUCT_TYPES = {
  saree: "Sarees",
  kurta: "Kurtas",
  "kurta-set": "Kurta Sets",
  lehenga: "Lehengas",
  dupatta: "Dupattas",
  shawl: "Shawls",
  dress: "Dresses",
  "nehru-jacket": "Nehru Jackets",
  sherwani: "Sherwanis",
  shirt: "Shirts",
  "dhoti-set": "Dhoti Sets",
  stole: "Stoles",
  scarf: "Scarves",
  tote: "Totes",
  pouch: "Pouches",
  "cushion-cover": "Cushion Covers",
  "table-runner": "Table Runners",
  throw: "Throws",
} as const satisfies Record<ProductType, string>;

export const PRODUCT_SEASONS = {
  spring: "Spring",
  summer: "Summer",
  monsoon: "Monsoon",
  autumn: "Autumn",
  winter: "Winter",
} as const satisfies Record<ProductSeason, string>;

export const PRODUCT_OCCASIONS = {
  marriage: "Wedding",
  diwali: "Diwali",
  birthday: "Birthday",
  "daily-wear": "Daily Wear",
  office: "Office Wear",
  engagement: "Engagement",
  festive: "Festive Wear",
} as const satisfies Record<ProductOccasion, string>;

export const PRODUCT_STATUSES = {
  draft: "Draft",
  active: "Active",
  archived: "Archived",
} as const satisfies Record<ProductStatus, string>;

export const PRODUCT_CURRENCY: ProductCurrency = "INR";
export const PRODUCT_IMAGE_BASE_PATH = "/images/products";
export const CURRENCY_MINOR_UNIT_FACTOR = 100;
