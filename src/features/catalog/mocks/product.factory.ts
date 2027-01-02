import {
  PRODUCT_CURRENCY,
  PRODUCT_IMAGE_BASE_PATH,
  PRODUCT_SIZE_OPTIONS,
} from "../constants";

import type {
  Product,
  ProductColor,
  ProductGender,
  ProductMedia,
  ProductType,
  ProductVariant,
} from "../types";

const MOCK_TIMESTAMP = "2027-01-02T00:00:00.000Z";

interface CreateVariantInput {
  productNumber: number;
  productType: ProductType;
  color: ProductColor;
  price: number;
  compareAtPrice?: number | null;
  sizes?: readonly string[];
  stockBySize?: Record<string, number>;
  defaultStock?: number;
}

interface CreateMediaInput {
  productNumber: number;
  gender: ProductGender;
  slug: string;
  alt: string;
}

type CreateProductInput = Omit<
  Product,
  "id" | "currency" | "images" | "variants" | "createdAt" | "updatedAt"
> & {
  productNumber: number;
  imageAlt: string;
  color: ProductColor;
  price: number;
  compareAtPrice?: number | null;
  sizes?: readonly string[];
  stockBySize?: Record<string, number>;
  defaultStock?: number;
};

function formatProductNumber(number: number): string {
  return String(number).padStart(3, "0");
}

function formatSizeCode(size: string): string {
  if (size === "One Size") {
    return "OS";
  }

  return size
    .toUpperCase()
    .replace(/×/g, "X")
    .replace(/[^A-Z0-9]/g, "");
}

export function createProductId(productNumber: number): string {
  return `koshar-${formatProductNumber(productNumber)}`;
}

export function createProductMedia({
  productNumber,
  gender,
  slug,
  alt,
}: CreateMediaInput): ProductMedia[] {
  const productId = createProductId(productNumber);

  return [
    {
      id: `${productId}-image-01`,
      src: `${PRODUCT_IMAGE_BASE_PATH}/${gender}/${productId}-${slug}.webp`,
      alt,
      width: 1200,
      height: 1500,
      isPrimary: true,
    },
  ];
}

export function createProductVariants({
  productNumber,
  productType,
  color,
  price,
  compareAtPrice = null,
  sizes,
  stockBySize = {},
  defaultStock = 10,
}: CreateVariantInput): ProductVariant[] {
  const productId = createProductId(productNumber);
  const number = formatProductNumber(productNumber);

  const availableSizes = sizes ?? PRODUCT_SIZE_OPTIONS[productType];

  return availableSizes.map((size) => {
    const sizeCode = formatSizeCode(size);

    return {
      id: `${productId}-${sizeCode.toLowerCase()}`,
      sku: `KSH-${number}-${sizeCode}`,
      size,
      color: { ...color },
      price,
      compareAtPrice,
      stock: stockBySize[size] ?? defaultStock,
      isActive: true,
    };
  });
}

export function createProduct({
  productNumber,
  imageAlt,
  color,
  price,
  compareAtPrice,
  sizes,
  stockBySize,
  defaultStock,
  ...product
}: CreateProductInput): Product {
  return {
    ...product,

    id: createProductId(productNumber),
    currency: PRODUCT_CURRENCY,

    images: createProductMedia({
      productNumber,
      gender: product.gender,
      slug: product.slug,
      alt: imageAlt,
    }),

    variants: createProductVariants({
      productNumber,
      productType: product.productType,
      color,
      price,
      compareAtPrice,
      sizes,
      stockBySize,
      defaultStock,
    }),

    createdAt: MOCK_TIMESTAMP,
    updatedAt: MOCK_TIMESTAMP,
  };
}
