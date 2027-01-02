import { createProduct } from "./product.factory";
import { toMinorUnits } from "../utils/pricing";

import type { Product } from "../types";

type FactoryInput = Parameters<typeof createProduct>[0];

type MenswearInput = Omit<
  FactoryInput,
  "gender" | "status" | "seo" | "price" | "compareAtPrice"
> & {
  price: number;
  compareAtPrice?: number;
};

function createMenswearProduct({
  price,
  compareAtPrice,
  ...input
}: MenswearInput): Product {
  return createProduct({
    ...input,
    gender: "men",
    status: "active",
    price: toMinorUnits(price),
    compareAtPrice:
      compareAtPrice === undefined ? null : toMinorUnits(compareAtPrice),
    seo: {
      title: `${input.name} | KOSHĀR`,
      description: input.shortDescription,
    },
  });
}

export const MEN_PRODUCTS: Product[] = [
  // 017 — Ivory Khadi
  createMenswearProduct({
    productNumber: 17,
    name: "Ivory Khadi",
    slug: "ivory-khadi",
    shortDescription: "Naturally textured ivory cotton with wooden buttons.",
    description:
      "An understated ivory kurta with subtle cotton slubs and warm wooden buttons. A timeless silhouette designed for comfortable everyday dressing.",
    department: "clothing",
    productType: "kurta",
    price: 3499,
    color: { name: "Ivory", hex: "#E8DFCE" },
    imageAlt: "Ivory cotton kurta with wooden buttons and beige trousers",
    textile: {
      materials: ["Cotton"],
      weave: "Khadi-inspired plain weave",
      pattern: "Solid textured",
    },
    specifications: [
      { label: "Fit", value: "Regular" },
      { label: "Collar", value: "Band collar" },
      { label: "Closure", value: "Wooden buttons" },
      { label: "Includes", value: "Kurta only" },
    ],
    careInstructions: [
      "Gentle cold hand wash",
      "Use mild detergent",
      "Dry in shade",
    ],
    seasons: ["summer", "spring"],
    occasions: ["daily-wear", "office"],
    collections: ["everyday-loom", "summer-edit"],
    tags: ["ivory", "cotton", "khadi", "minimal"],
    stockBySize: {
      XS: 5,
      S: 12,
      M: 20,
      L: 18,
      XL: 10,
      XXL: 6,
    },
    isFeatured: true,
    isNewArrival: false,
  }),

  // 018 — Saffron Silk
  createMenswearProduct({
    productNumber: 18,
    name: "Saffron Silk",
    slug: "saffron-silk",
    shortDescription: "Warm saffron silk-cotton with tonal woven stripes.",
    description:
      "A luminous saffron kurta with subtle woven stripes and a refined band collar. Its warm palette brings a distinctive character to festive gatherings.",
    department: "clothing",
    productType: "kurta",
    price: 6499,
    compareAtPrice: 7999,
    color: { name: "Saffron", hex: "#C98530" },
    imageAlt: "Saffron silk-cotton kurta with tonal woven stripes",
    textile: {
      materials: ["Silk", "Cotton"],
      weave: "Decorative plain weave",
      pattern: "Tonal stripes",
    },
    specifications: [
      { label: "Fit", value: "Regular" },
      { label: "Collar", value: "Band collar" },
      { label: "Sleeves", value: "Full length" },
      { label: "Includes", value: "Kurta only" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Steam gently",
      "Avoid direct sunlight",
    ],
    seasons: ["autumn", "winter"],
    occasions: ["diwali", "festive", "engagement"],
    collections: ["festive-edit", "heritage-silks"],
    tags: ["saffron", "silk-cotton", "stripes"],
    stockBySize: {
      XS: 3,
      S: 8,
      M: 14,
      L: 12,
      XL: 7,
      XXL: 4,
    },
    isFeatured: true,
    isNewArrival: false,
  }),

  // 019 — Mint Cotton
  createMenswearProduct({
    productNumber: 19,
    name: "Mint Cotton",
    slug: "mint-cotton",
    shortDescription: "Fresh mint cotton with delicate white checks.",
    description:
      "A lightweight mint kurta featuring fine white checks and practical side slits. An effortless addition to a warm-weather wardrobe.",
    department: "clothing",
    productType: "kurta",
    price: 2999,
    color: { name: "Mint", hex: "#A5C9B4" },
    imageAlt: "Mint green cotton kurta with fine white checks",
    textile: {
      materials: ["Cotton"],
      weave: "Plain weave",
      pattern: "Fine checks",
    },
    specifications: [
      { label: "Fit", value: "Relaxed" },
      { label: "Hem", value: "Side slits" },
      { label: "Includes", value: "Kurta only" },
    ],
    careInstructions: [
      "Gentle cold wash",
      "Wash similar colours together",
      "Dry in shade",
    ],
    seasons: ["spring", "summer"],
    occasions: ["birthday", "daily-wear"],
    collections: ["spring-bloom", "summer-edit"],
    tags: ["mint", "cotton", "checks"],
    stockBySize: {
      XS: 8,
      S: 16,
      M: 24,
      L: 20,
      XL: 12,
      XXL: 6,
    },
    isFeatured: false,
    isNewArrival: true,
  }),

  // 020 — Slate Ikat
  createMenswearProduct({
    productNumber: 20,
    name: "Slate Ikat",
    slug: "slate-ikat",
    shortDescription: "Slate blue cotton with cream arrow motifs.",
    description:
      "A contemporary cotton kurta inspired by traditional ikat geometry. Small cream arrow motifs lend rhythm to its muted slate-blue palette.",
    department: "clothing",
    productType: "kurta",
    price: 4499,
    color: { name: "Slate Blue", hex: "#536A80" },
    imageAlt: "Slate blue ikat-style kurta with cream arrow motifs",
    textile: {
      materials: ["Cotton"],
      weave: "Ikat-inspired",
      pattern: "Geometric arrows",
    },
    specifications: [
      { label: "Fit", value: "Regular" },
      { label: "Sleeves", value: "Full length" },
      { label: "Includes", value: "Kurta only" },
    ],
    careInstructions: ["Cold hand wash", "Wash separately", "Dry in shade"],
    seasons: ["monsoon", "summer"],
    occasions: ["daily-wear", "birthday"],
    collections: ["monsoon-edit", "everyday-loom"],
    tags: ["slate", "ikat", "cotton", "geometric"],
    stockBySize: {
      XS: 4,
      S: 9,
      M: 15,
      L: 12,
      XL: 6,
      XXL: 0,
    },
    isFeatured: false,
    isNewArrival: false,
  }),

  // 021 — Wine Brocade
  createMenswearProduct({
    productNumber: 21,
    name: "Wine Brocade",
    slug: "wine-brocade",
    shortDescription: "Deep wine silk with understated gold motifs.",
    description:
      "A ceremonial silk kurta with subtle gold woven motifs and a concealed placket. Its rich wine palette offers an elegant foundation for occasion dressing.",
    department: "clothing",
    productType: "kurta",
    price: 8999,
    color: { name: "Wine", hex: "#652B3F" },
    imageAlt: "Wine silk kurta with understated gold woven motifs",
    textile: {
      materials: ["Silk"],
      weave: "Brocade",
      pattern: "Gold motifs",
    },
    specifications: [
      { label: "Fit", value: "Regular" },
      { label: "Closure", value: "Concealed placket" },
      { label: "Includes", value: "Kurta only" },
    ],
    careInstructions: [
      "Dry clean only",
      "Avoid direct perfume application",
      "Store in a breathable garment bag",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["marriage", "festive", "engagement"],
    collections: ["ceremonial-edit", "heritage-silks"],
    tags: ["wine", "silk", "brocade", "ceremonial"],
    stockBySize: {
      XS: 2,
      S: 5,
      M: 10,
      L: 8,
      XL: 4,
      XXL: 2,
    },
    isFeatured: false,
    isNewArrival: false,
  }),

  // 022 — Midnight Jacquard
  createMenswearProduct({
    productNumber: 22,
    name: "Midnight Jacquard",
    slug: "midnight-jacquard",
    shortDescription: "Midnight navy with tonal geometric jacquard.",
    description:
      "A refined Nehru jacket combining a structured silhouette with subtle geometric texture. Designed to complement both neutral and festive ensembles.",
    department: "clothing",
    productType: "nehru-jacket",
    price: 7499,
    compareAtPrice: 8999,
    color: { name: "Midnight Navy", hex: "#26354D" },
    imageAlt: "Midnight navy jacquard Nehru jacket over an ivory kurta",
    textile: {
      materials: ["Silk", "Cotton"],
      weave: "Jacquard",
      pattern: "Tonal geometric",
    },
    specifications: [
      { label: "Fit", value: "Tailored" },
      { label: "Collar", value: "Mandarin collar" },
      { label: "Sleeves", value: "Sleeveless" },
      { label: "Includes", value: "Jacket only" },
    ],
    careInstructions: [
      "Dry clean only",
      "Store on a padded hanger",
      "Steam on low heat",
    ],
    seasons: ["autumn", "winter"],
    occasions: ["diwali", "festive", "engagement"],
    collections: ["festive-edit", "heritage-silks"],
    tags: ["navy", "jacquard", "nehru-jacket"],
    stockBySize: {
      S: 6,
      M: 12,
      L: 10,
      XL: 5,
      XXL: 2,
    },
    isFeatured: true,
    isNewArrival: false,
  }),

  // 023 — Sand Linen
  createMenswearProduct({
    productNumber: 23,
    name: "Sand Linen",
    slug: "sand-linen",
    shortDescription: "Naturally textured sand linen with matte buttons.",
    description:
      "A lightweight Nehru jacket in a warm sand palette. Its clean construction and restrained detailing make it a versatile layering piece.",
    department: "clothing",
    productType: "nehru-jacket",
    price: 5999,
    color: { name: "Sand", hex: "#C6B297" },
    imageAlt: "Sand linen Nehru jacket over a pale blue kurta",
    textile: {
      materials: ["Linen"],
      weave: "Plain weave",
      pattern: "Solid textured",
    },
    specifications: [
      { label: "Fit", value: "Tailored" },
      { label: "Collar", value: "Mandarin collar" },
      { label: "Closure", value: "Matte buttons" },
      { label: "Includes", value: "Jacket only" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Steam gently",
      "Store on a hanger",
    ],
    seasons: ["spring", "summer"],
    occasions: ["engagement", "birthday", "festive"],
    collections: ["spring-bloom", "summer-edit"],
    tags: ["sand", "linen", "minimal", "layering"],
    stockBySize: {
      S: 8,
      M: 14,
      L: 12,
      XL: 7,
      XXL: 3,
    },
    isFeatured: false,
    isNewArrival: true,
  }),

  // 024 — Forest Brocade
  createMenswearProduct({
    productNumber: 24,
    name: "Forest Brocade",
    slug: "forest-brocade",
    shortDescription: "Forest green brocade with antique gold florals.",
    description:
      "A richly patterned Nehru jacket in deep forest green. Antique gold floral motifs create a ceremonial finish without overwhelming its structured silhouette.",
    department: "clothing",
    productType: "nehru-jacket",
    price: 9499,
    color: { name: "Forest Green", hex: "#304D3C" },
    imageAlt: "Forest green brocade Nehru jacket with gold floral motifs",
    textile: {
      materials: ["Silk", "Cotton"],
      weave: "Brocade",
      pattern: "Antique gold floral",
    },
    specifications: [
      { label: "Fit", value: "Tailored" },
      { label: "Collar", value: "Mandarin collar" },
      { label: "Includes", value: "Jacket only" },
    ],
    careInstructions: [
      "Dry clean only",
      "Store in a garment bag",
      "Avoid prolonged sunlight",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["marriage", "diwali", "festive"],
    collections: ["ceremonial-edit", "heritage-silks"],
    tags: ["forest-green", "brocade", "floral"],
    stockBySize: {
      S: 4,
      M: 8,
      L: 7,
      XL: 3,
      XXL: 0,
    },
    isFeatured: false,
    isNewArrival: false,
  }),

  // 025 — Pearl Ceremony
  createMenswearProduct({
    productNumber: 25,
    name: "Pearl Ceremony",
    slug: "pearl-ceremony",
    shortDescription: "Pearl ivory silk with delicate gold floral detailing.",
    description:
      "A ceremonial sherwani defined by its luminous ivory palette, subtle gold floral motifs and refined covered buttons. An ensemble designed for memorable celebrations.",
    department: "clothing",
    productType: "sherwani",
    price: 29999,
    color: { name: "Pearl Ivory", hex: "#EEE5D4" },
    imageAlt: "Pearl ivory silk sherwani with subtle gold floral motifs",
    textile: {
      materials: ["Silk"],
      weave: "Decorative brocade",
      pattern: "Gold floral",
    },
    specifications: [
      { label: "Set includes", value: "Sherwani, trousers" },
      { label: "Fit", value: "Tailored" },
      { label: "Closure", value: "Covered buttons" },
      { label: "Collar", value: "Mandarin collar" },
    ],
    careInstructions: [
      "Specialist dry clean only",
      "Store in a protective garment bag",
      "Avoid folding decorative areas tightly",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["marriage", "engagement"],
    collections: ["ceremonial-edit", "heritage-silks"],
    tags: ["pearl", "ivory", "silk", "wedding"],
    stockBySize: {
      S: 2,
      M: 5,
      L: 4,
      XL: 2,
      XXL: 0,
    },
    isFeatured: true,
    isNewArrival: false,
  }),

  // 026 — Champagne Loom
  createMenswearProduct({
    productNumber: 26,
    name: "Champagne Loom",
    slug: "champagne-loom",
    shortDescription: "Champagne silk with understated geometric detailing.",
    description:
      "A softly luminous sherwani with narrow woven borders and restrained geometric motifs. Its neutral palette offers a contemporary interpretation of ceremonial dressing.",
    department: "clothing",
    productType: "sherwani",
    price: 24999,
    compareAtPrice: 29999,
    color: { name: "Champagne", hex: "#D6C19A" },
    imageAlt: "Champagne silk sherwani with subtle geometric motifs",
    textile: {
      materials: ["Silk"],
      weave: "Decorative woven fabric",
      pattern: "Geometric",
    },
    specifications: [
      { label: "Set includes", value: "Sherwani, trousers" },
      { label: "Fit", value: "Tailored" },
      { label: "Collar", value: "Mandarin collar" },
    ],
    careInstructions: [
      "Specialist dry clean only",
      "Store on a padded hanger",
      "Avoid direct sunlight",
    ],
    seasons: ["spring", "winter"],
    occasions: ["marriage", "engagement"],
    collections: ["ceremonial-edit", "heritage-silks"],
    tags: ["champagne", "silk", "geometric", "wedding"],
    stockBySize: {
      S: 3,
      M: 6,
      L: 5,
      XL: 3,
      XXL: 1,
    },
    isFeatured: false,
    isNewArrival: true,
  }),

  // 027 — Blue Handloom
  createMenswearProduct({
    productNumber: 27,
    name: "Blue Handloom",
    slug: "blue-handloom",
    shortDescription: "Light blue cotton with fine vertical stripes.",
    description:
      "A classic cotton shirt with fine vertical stripes and a naturally textured finish. Designed for versatile professional and everyday wardrobes.",
    department: "clothing",
    productType: "shirt",
    price: 2999,
    color: { name: "Light Blue", hex: "#A2BACD" },
    imageAlt: "Light blue cotton shirt with fine vertical stripes",
    textile: {
      materials: ["Cotton"],
      weave: "Handloom-inspired plain weave",
      pattern: "Vertical stripes",
    },
    specifications: [
      { label: "Fit", value: "Regular" },
      { label: "Collar", value: "Classic collar" },
      { label: "Sleeves", value: "Full length" },
    ],
    careInstructions: [
      "Gentle cold machine wash",
      "Wash similar colours together",
      "Iron on medium heat",
    ],
    seasons: ["summer", "spring"],
    occasions: ["office", "daily-wear"],
    collections: ["everyday-loom", "summer-edit"],
    tags: ["blue", "cotton", "stripes", "office"],
    stockBySize: {
      S: 12,
      M: 22,
      L: 20,
      XL: 12,
      XXL: 6,
    },
    isFeatured: false,
    isNewArrival: false,
  }),

  // 028 — Rust Ikat
  createMenswearProduct({
    productNumber: 28,
    name: "Rust Ikat",
    slug: "rust-ikat",
    shortDescription: "Rust and cream cotton with angular ikat motifs.",
    description:
      "A short-sleeve cotton shirt featuring expressive angular motifs in earthy rust and cream. A relaxed contemporary silhouette with traditional textile influences.",
    department: "clothing",
    productType: "shirt",
    price: 3499,
    compareAtPrice: 4299,
    color: { name: "Rust", hex: "#A65B40" },
    imageAlt: "Rust and cream ikat-style short-sleeve cotton shirt",
    textile: {
      materials: ["Cotton"],
      weave: "Ikat-inspired",
      pattern: "Angular geometric",
    },
    specifications: [
      { label: "Fit", value: "Relaxed" },
      { label: "Sleeves", value: "Short" },
      { label: "Collar", value: "Classic collar" },
    ],
    careInstructions: ["Gentle cold wash", "Wash separately", "Dry in shade"],
    seasons: ["monsoon", "summer"],
    occasions: ["birthday", "daily-wear"],
    collections: ["monsoon-edit", "everyday-loom"],
    tags: ["rust", "ikat", "cotton", "geometric"],
    stockBySize: {
      S: 8,
      M: 16,
      L: 14,
      XL: 7,
      XXL: 3,
    },
    isFeatured: false,
    isNewArrival: true,
  }),

  // 029 — Temple Ivory
  createMenswearProduct({
    productNumber: 29,
    name: "Temple Ivory",
    slug: "temple-ivory",
    shortDescription: "Ivory cotton dhoti set with a restrained gold border.",
    description:
      "A coordinated ivory dhoti and short kurta ensemble with a narrow gold border. A traditional silhouette expressed through a clean and understated palette.",
    department: "clothing",
    productType: "dhoti-set",
    price: 5499,
    color: { name: "Ivory", hex: "#EDE4D2" },
    imageAlt: "Ivory cotton dhoti and short kurta with gold border",
    textile: {
      materials: ["Cotton"],
      weave: "Plain weave",
      pattern: "Gold contrast border",
    },
    specifications: [
      { label: "Set includes", value: "Dhoti, kurta" },
      { label: "Fit", value: "Relaxed" },
      { label: "Dhoti length", value: "4 m" },
    ],
    careInstructions: ["Gentle cold hand wash", "Avoid bleach", "Dry in shade"],
    seasons: ["summer", "spring"],
    occasions: ["festive", "marriage", "diwali"],
    collections: ["festive-edit", "ceremonial-edit"],
    tags: ["ivory", "cotton", "dhoti", "traditional"],
    stockBySize: {
      S: 5,
      M: 10,
      L: 9,
      XL: 5,
      XXL: 2,
    },
    isFeatured: false,
    isNewArrival: false,
  }),

  // 030 — Graphite Wool
  createMenswearProduct({
    productNumber: 30,
    name: "Graphite Wool",
    slug: "graphite-wool",
    shortDescription: "Graphite wool with fine ivory stripes.",
    description:
      "A versatile wool stole with narrow ivory stripes and softly fringed ends. Its neutral palette complements understated winter ensembles.",
    department: "accessories",
    productType: "stole",
    price: 3999,
    color: { name: "Graphite", hex: "#4B4D50" },
    imageAlt: "Graphite wool stole with ivory stripes and fringed ends",
    textile: {
      materials: ["Wool"],
      weave: "Plain weave",
      pattern: "Fine stripes",
    },
    specifications: [
      { label: "Length", value: "180 cm" },
      { label: "Width", value: "50 cm" },
      { label: "Finish", value: "Fringed ends" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Do not tumble dry",
      "Store folded",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["daily-wear", "office"],
    collections: ["winter-edit", "woven-accents"],
    tags: ["graphite", "wool", "stripes", "winter"],
    defaultStock: 20,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 031 — Walnut Paisley
  createMenswearProduct({
    productNumber: 31,
    name: "Walnut Paisley",
    slug: "walnut-paisley",
    shortDescription: "Warm walnut wool with a muted paisley border.",
    description:
      "A generously proportioned wool shawl featuring a decorative paisley border in warm earthy tones. An elegant layer for cold-weather celebrations.",
    department: "accessories",
    productType: "shawl",
    price: 6499,
    color: { name: "Walnut", hex: "#72503C" },
    imageAlt: "Walnut brown wool shawl with muted paisley border",
    textile: {
      materials: ["Wool"],
      weave: "Decorative woven fabric",
      pattern: "Paisley border",
    },
    specifications: [
      { label: "Length", value: "210 cm" },
      { label: "Width", value: "80 cm" },
      { label: "Finish", value: "Decorative border" },
    ],
    careInstructions: [
      "Dry clean only",
      "Store folded in breathable fabric",
      "Avoid prolonged moisture",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["festive", "marriage"],
    collections: ["winter-edit", "woven-accents"],
    tags: ["walnut", "wool", "paisley"],
    defaultStock: 0,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 032 — Olive Linen
  createMenswearProduct({
    productNumber: 32,
    name: "Olive Linen",
    slug: "olive-linen",
    shortDescription:
      "A coordinated olive linen ensemble with clean detailing.",
    description:
      "A naturally textured linen kurta paired with matching straight trousers. Its earthy olive palette and restrained stitching create a versatile contemporary ensemble.",
    department: "clothing",
    productType: "kurta-set",
    price: 6999,
    color: { name: "Olive", hex: "#777D50" },
    imageAlt: "Olive linen kurta with matching straight trousers",
    textile: {
      materials: ["Linen"],
      weave: "Plain weave",
      pattern: "Solid textured",
    },
    specifications: [
      { label: "Set includes", value: "Kurta, trousers" },
      { label: "Fit", value: "Relaxed" },
      { label: "Trouser style", value: "Straight" },
    ],
    careInstructions: [
      "Gentle cold wash",
      "Dry in shade",
      "Steam iron when slightly damp",
    ],
    seasons: ["autumn", "spring", "summer"],
    occasions: ["birthday", "daily-wear", "office"],
    collections: ["everyday-loom", "summer-edit"],
    tags: ["olive", "linen", "minimal", "kurta-set"],
    stockBySize: {
      XS: 4,
      S: 10,
      M: 16,
      L: 14,
      XL: 8,
      XXL: 4,
    },
    isFeatured: true,
    isNewArrival: true,
  }),
];
