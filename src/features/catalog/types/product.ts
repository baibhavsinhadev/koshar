import type { ProductMedia } from "./product-media";
import type { ProductVariant } from "./product-variant";

export type ProductGender = "women" | "men" | "unisex";
export type ProductDepartment = "clothing" | "accessories" | "home-textiles";

export type ProductType =
  | "saree"
  | "kurta"
  | "kurta-set"
  | "lehenga"
  | "dupatta"
  | "shawl"
  | "dress"
  | "nehru-jacket"
  | "sherwani"
  | "shirt"
  | "dhoti-set"
  | "stole"
  | "scarf"
  | "tote"
  | "pouch"
  | "cushion-cover"
  | "table-runner"
  | "throw";

export type ProductSeason =
  | "spring"
  | "summer"
  | "monsoon"
  | "autumn"
  | "winter";

export type ProductOccasion =
  | "marriage"
  | "diwali"
  | "birthday"
  | "daily-wear"
  | "office"
  | "engagement"
  | "festive";

export type ProductStatus = "draft" | "active" | "archived";
export type ProductCurrency = "INR";

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductTextile {
  materials: string[];
  weave: string | null;
  pattern: string | null;
}

export interface ProductSEO {
  title: string;
  description: string;
}

export interface Product {
  // Identity
  id: string;
  name: string;
  slug: string;

  // Content
  shortDescription: string;
  description: string;

  // Classification
  gender: ProductGender;
  department: ProductDepartment;
  productType: ProductType;

  // Pricing and variants
  currency: ProductCurrency;
  variants: ProductVariant[];

  // Media
  images: ProductMedia[];

  // Textile details
  textile: ProductTextile;
  specifications: ProductSpecification[];
  careInstructions: string[];

  // Merchandising
  seasons: ProductSeason[];
  occasions: ProductOccasion[];
  collections: string[];
  tags: string[];

  // Visibility
  isFeatured: boolean;
  isNewArrival: boolean;
  status: ProductStatus;

  // Search engine optimization
  seo: ProductSEO;

  // Metadata
  createdAt: string;
  updatedAt: string;
}
