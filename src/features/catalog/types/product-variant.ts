export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: string;
  sku: string;

  size: string;
  color: ProductColor;

  /** Amount in integer minor units (paise). */
  price: number;
  compareAtPrice: number | null;

  stock: number;
  isActive: boolean;
}
