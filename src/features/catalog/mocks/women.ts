import { createProduct } from "./product.factory";
import { toMinorUnits } from "../utils/pricing";

import type { Product } from "../types";

type FactoryInput = Parameters<typeof createProduct>[0];

type WomenswearInput = Omit<
  FactoryInput,
  "gender" | "status" | "seo" | "price" | "compareAtPrice"
> & {
  price: number;
  compareAtPrice?: number;
};

function createWomenswearProduct({
  price,
  compareAtPrice,
  ...input
}: WomenswearInput): Product {
  return createProduct({
    ...input,
    gender: "women",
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

export const WOMEN_PRODUCTS: Product[] = [
  // 001 — Crimson Banarasi
  createWomenswearProduct({
    productNumber: 1,
    name: "Crimson Banarasi",
    slug: "crimson-banarasi",
    shortDescription: "Crimson silk with antique gold floral zari.",
    description:
      "A ceremonial crimson saree defined by intricate floral zari, a generous brocade border and a richly patterned pallu. Designed for moments that become memories.",
    department: "clothing",
    productType: "saree",
    price: 18499,
    compareAtPrice: 22999,
    color: { name: "Crimson", hex: "#921F32" },
    imageAlt: "Crimson silk saree with antique gold floral motifs",
    textile: {
      materials: ["Silk"],
      weave: "Banarasi-style brocade",
      pattern: "Floral zari",
    },
    specifications: [
      { label: "Length", value: "5.5 m" },
      { label: "Width", value: "1.15 m" },
      { label: "Blouse piece", value: "0.8 m" },
    ],
    careInstructions: [
      "Dry clean only",
      "Store in a breathable cotton bag",
      "Avoid direct sunlight",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["marriage", "diwali", "festive"],
    collections: ["ceremonial-edit", "heritage-silks"],
    tags: ["silk", "zari", "brocade", "crimson"],
    defaultStock: 12,
    isFeatured: true,
    isNewArrival: false,
  }),

  // 002 — Indigo Jamdani
  createWomenswearProduct({
    productNumber: 2,
    name: "Indigo Jamdani",
    slug: "indigo-jamdani",
    shortDescription: "Airy indigo cotton with delicate geometric motifs.",
    description:
      "A lightweight cotton saree with understated white geometric motifs and a narrow border. Its effortless drape brings quiet refinement to everyday dressing.",
    department: "clothing",
    productType: "saree",
    price: 6499,
    color: { name: "Indigo", hex: "#354B72" },
    imageAlt: "Indigo cotton saree with white geometric motifs",
    textile: {
      materials: ["Cotton"],
      weave: "Jamdani-inspired",
      pattern: "Geometric",
    },
    specifications: [
      { label: "Length", value: "5.5 m" },
      { label: "Width", value: "1.15 m" },
    ],
    careInstructions: [
      "Gentle cold hand wash",
      "Dry in shade",
      "Iron on low heat",
    ],
    seasons: ["summer", "spring"],
    occasions: ["daily-wear", "office"],
    collections: ["everyday-loom", "summer-edit"],
    tags: ["cotton", "indigo", "lightweight"],
    defaultStock: 24,
    isFeatured: true,
    isNewArrival: false,
  }),

  // 003 — Rose Chanderi
  createWomenswearProduct({
    productNumber: 3,
    name: "Rose Chanderi",
    slug: "rose-chanderi",
    shortDescription: "Dusty rose silk-cotton with delicate gold butis.",
    description:
      "A soft rose saree with a luminous silk-cotton finish, delicate gold motifs and an airy translucent pallu. A graceful expression of understated celebration.",
    department: "clothing",
    productType: "saree",
    price: 8499,
    color: { name: "Dusty Rose", hex: "#C58D95" },
    imageAlt: "Dusty rose Chanderi-style saree with gold butis",
    textile: {
      materials: ["Silk", "Cotton"],
      weave: "Chanderi-inspired",
      pattern: "Gold butis",
    },
    specifications: [
      { label: "Length", value: "5.5 m" },
      { label: "Width", value: "1.15 m" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Avoid wringing",
      "Store folded in cotton fabric",
    ],
    seasons: ["spring", "summer"],
    occasions: ["birthday", "engagement", "festive"],
    collections: ["spring-bloom", "heritage-silks"],
    tags: ["rose", "silk-cotton", "buti"],
    defaultStock: 16,
    isFeatured: false,
    isNewArrival: true,
  }),

  // 004 — Emerald Kanjivaram
  createWomenswearProduct({
    productNumber: 4,
    name: "Emerald Kanjivaram",
    slug: "emerald-kanjivaram",
    shortDescription: "Emerald silk with plum borders and gold temple motifs.",
    description:
      "Rich emerald tones meet a contrasting plum border and traditional temple-inspired gold motifs. A striking ceremonial silhouette with a structured silk drape.",
    department: "clothing",
    productType: "saree",
    price: 24999,
    color: { name: "Emerald", hex: "#17634D" },
    imageAlt: "Emerald silk saree with plum and gold temple border",
    textile: {
      materials: ["Silk"],
      weave: "Kanjivaram-inspired",
      pattern: "Temple motifs",
    },
    specifications: [
      { label: "Length", value: "5.5 m" },
      { label: "Width", value: "1.2 m" },
      { label: "Blouse piece", value: "0.8 m" },
    ],
    careInstructions: [
      "Dry clean only",
      "Avoid direct perfume application",
      "Store in a breathable cotton bag",
    ],
    seasons: ["autumn", "winter"],
    occasions: ["diwali", "marriage", "festive"],
    collections: ["ceremonial-edit", "heritage-silks"],
    tags: ["emerald", "silk", "temple-motifs"],
    defaultStock: 8,
    isFeatured: true,
    isNewArrival: false,
  }),

  // 005 — Ivory Linen
  createWomenswearProduct({
    productNumber: 5,
    name: "Ivory Linen",
    slug: "ivory-linen",
    shortDescription: "Minimal ivory linen with charcoal pinstripes.",
    description:
      "Clean charcoal pinstripes lend definition to a naturally textured ivory linen saree. A versatile piece for considered everyday and professional dressing.",
    department: "clothing",
    productType: "saree",
    price: 5999,
    color: { name: "Ivory", hex: "#E9E1D0" },
    imageAlt: "Ivory linen saree with fine charcoal pinstripes",
    textile: {
      materials: ["Linen"],
      weave: "Plain weave",
      pattern: "Pinstripe",
    },
    specifications: [
      { label: "Length", value: "5.5 m" },
      { label: "Width", value: "1.15 m" },
    ],
    careInstructions: [
      "Gentle cold wash",
      "Dry in shade",
      "Steam iron when slightly damp",
    ],
    seasons: ["summer", "spring"],
    occasions: ["office", "daily-wear"],
    collections: ["everyday-loom", "summer-edit"],
    tags: ["linen", "ivory", "minimal"],
    defaultStock: 20,
    isFeatured: false,
    isNewArrival: true,
  }),

  // 006 — Teal Tussar
  createWomenswearProduct({
    productNumber: 6,
    name: "Teal Tussar",
    slug: "teal-tussar",
    shortDescription: "Textured teal silk with a muted copper border.",
    description:
      "Deep teal and warm copper create a restrained contrast across this naturally textured silk saree. Its subtle slub finish celebrates the character of woven textiles.",
    department: "clothing",
    productType: "saree",
    price: 12499,
    compareAtPrice: 14999,
    color: { name: "Teal", hex: "#286B70" },
    imageAlt: "Teal tussar-style silk saree with copper border",
    textile: {
      materials: ["Tussar silk"],
      weave: "Textured plain weave",
      pattern: "Contrast border",
    },
    specifications: [
      { label: "Length", value: "5.5 m" },
      { label: "Width", value: "1.15 m" },
    ],
    careInstructions: [
      "Dry clean only",
      "Avoid prolonged moisture",
      "Store in a cool, dry place",
    ],
    seasons: ["monsoon", "autumn"],
    occasions: ["festive", "engagement"],
    collections: ["heritage-silks", "monsoon-edit"],
    tags: ["teal", "tussar", "copper"],
    defaultStock: 14,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 007 — Marigold Kota
  createWomenswearProduct({
    productNumber: 7,
    name: "Marigold Kota",
    slug: "marigold-kota",
    shortDescription: "Marigold cotton with a delicate grid weave.",
    description:
      "A breathable marigold kurta paired with ivory trousers and a lightweight dupatta. An easy three-piece ensemble for warm afternoons.",
    department: "clothing",
    productType: "kurta-set",
    price: 4499,
    color: { name: "Marigold", hex: "#D9A329" },
    imageAlt: "Marigold cotton kurta set with ivory trousers",
    textile: {
      materials: ["Cotton"],
      weave: "Kota-inspired grid weave",
      pattern: "Grid",
    },
    specifications: [
      { label: "Set includes", value: "Kurta, trousers, dupatta" },
      { label: "Fit", value: "Relaxed" },
      { label: "Sleeves", value: "Three-quarter" },
    ],
    careInstructions: [
      "Gentle cold hand wash",
      "Wash similar colours together",
      "Dry in shade",
    ],
    seasons: ["summer", "spring"],
    occasions: ["daily-wear", "birthday"],
    collections: ["summer-edit", "everyday-loom"],
    tags: ["marigold", "cotton", "kurta-set"],
    stockBySize: {
      XS: 5,
      S: 12,
      M: 18,
      L: 15,
      XL: 8,
      XXL: 4,
    },
    isFeatured: false,
    isNewArrival: true,
  }),

  // 008 — Plum Silk Ensemble
  createWomenswearProduct({
    productNumber: 8,
    name: "Plum Silk Ensemble",
    slug: "plum-silk-ensemble",
    shortDescription: "Rich plum silk with a woven gold neckline.",
    description:
      "A coordinated plum ensemble featuring a luminous silk kurta, matching trousers and a patterned dupatta. Refined gold detailing adds a festive finish.",
    department: "clothing",
    productType: "kurta-set",
    price: 9499,
    compareAtPrice: 11499,
    color: { name: "Plum", hex: "#63334F" },
    imageAlt: "Plum silk kurta set with gold neckline and dupatta",
    textile: {
      materials: ["Silk"],
      weave: "Decorative woven fabric",
      pattern: "Gold detailing",
    },
    specifications: [
      { label: "Set includes", value: "Kurta, trousers, dupatta" },
      { label: "Fit", value: "Regular" },
      { label: "Neckline", value: "Decorative round neck" },
    ],
    careInstructions: [
      "Dry clean only",
      "Steam on low heat",
      "Avoid direct sunlight",
    ],
    seasons: ["autumn", "winter"],
    occasions: ["diwali", "festive", "engagement"],
    collections: ["festive-edit", "heritage-silks"],
    tags: ["plum", "silk", "gold"],
    stockBySize: {
      XS: 3,
      S: 8,
      M: 12,
      L: 10,
      XL: 5,
      XXL: 0,
    },
    isFeatured: true,
    isNewArrival: false,
  }),

  // 009 — Peach Floral
  createWomenswearProduct({
    productNumber: 9,
    name: "Peach Floral",
    slug: "peach-floral",
    shortDescription: "Soft peach cotton with delicate floral prints.",
    description:
      "A fresh cotton ensemble featuring small floral motifs, cream trousers and a coordinated dupatta. Light, comfortable and quietly expressive.",
    department: "clothing",
    productType: "kurta-set",
    price: 3499,
    color: { name: "Peach", hex: "#E7B39C" },
    imageAlt: "Peach floral cotton kurta set with cream trousers",
    textile: {
      materials: ["Cotton"],
      weave: "Plain weave",
      pattern: "Block-style floral print",
    },
    specifications: [
      { label: "Set includes", value: "Kurta, trousers, dupatta" },
      { label: "Fit", value: "Regular" },
    ],
    careInstructions: ["Cold hand wash", "Use mild detergent", "Dry in shade"],
    seasons: ["spring", "summer"],
    occasions: ["birthday", "daily-wear"],
    collections: ["spring-bloom", "everyday-loom"],
    tags: ["peach", "floral", "cotton"],
    stockBySize: {
      XS: 6,
      S: 14,
      M: 20,
      L: 18,
      XL: 10,
      XXL: 6,
    },
    isFeatured: false,
    isNewArrival: true,
  }),

  // 010 — Charcoal Herringbone
  createWomenswearProduct({
    productNumber: 10,
    name: "Charcoal Herringbone",
    slug: "charcoal-herringbone",
    shortDescription: "A charcoal wool-cotton ensemble with subtle texture.",
    description:
      "A clean, elongated kurta silhouette with understated herringbone texture and coordinated black trousers. Designed for refined cold-weather dressing.",
    department: "clothing",
    productType: "kurta-set",
    price: 6999,
    color: { name: "Charcoal", hex: "#414347" },
    imageAlt: "Charcoal herringbone kurta with black trousers",
    textile: {
      materials: ["Wool", "Cotton"],
      weave: "Herringbone",
      pattern: "Tonal texture",
    },
    specifications: [
      { label: "Set includes", value: "Kurta, trousers" },
      { label: "Fit", value: "Straight" },
      { label: "Sleeves", value: "Full length" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Do not tumble dry",
      "Store folded",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["office", "daily-wear"],
    collections: ["winter-edit", "everyday-loom"],
    tags: ["charcoal", "wool", "herringbone"],
    stockBySize: {
      XS: 0,
      S: 5,
      M: 10,
      L: 8,
      XL: 4,
      XXL: 2,
    },
    isFeatured: false,
    isNewArrival: false,
  }),

  // 011 — Ruby Heritage
  createWomenswearProduct({
    productNumber: 11,
    name: "Ruby Heritage",
    slug: "ruby-heritage",
    shortDescription: "Ruby silk with elaborate gold floral panels.",
    description:
      "A ceremonial ruby lehenga with richly patterned floral panels, a coordinated blouse and a bordered dupatta. A statement ensemble inspired by traditional textile artistry.",
    department: "clothing",
    productType: "lehenga",
    price: 34999,
    color: { name: "Ruby", hex: "#9B203B" },
    imageAlt: "Ruby silk lehenga with gold floral panels",
    textile: {
      materials: ["Silk"],
      weave: "Decorative brocade",
      pattern: "Floral panels",
    },
    specifications: [
      { label: "Set includes", value: "Lehenga, blouse, dupatta" },
      { label: "Silhouette", value: "Flared" },
      { label: "Closure", value: "Concealed zip" },
    ],
    careInstructions: [
      "Specialist dry clean only",
      "Store in a protective garment bag",
      "Avoid folding decorative panels tightly",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["marriage", "engagement"],
    collections: ["ceremonial-edit", "heritage-silks"],
    tags: ["ruby", "bridal", "silk", "floral"],
    stockBySize: {
      XS: 2,
      S: 4,
      M: 6,
      L: 4,
      XL: 0,
    },
    isFeatured: true,
    isNewArrival: false,
  }),

  // 012 — Sage Blossom
  createWomenswearProduct({
    productNumber: 12,
    name: "Sage Blossom",
    slug: "sage-blossom",
    shortDescription: "Soft sage silk-cotton with ivory floral motifs.",
    description:
      "A graceful sage lehenga with delicate ivory blossoms and a lightweight dupatta. A softer approach to occasion dressing, defined by movement and subtle colour.",
    department: "clothing",
    productType: "lehenga",
    price: 21999,
    compareAtPrice: 25999,
    color: { name: "Sage", hex: "#9CA98B" },
    imageAlt: "Sage green lehenga with ivory floral motifs",
    textile: {
      materials: ["Silk", "Cotton"],
      weave: "Decorative woven fabric",
      pattern: "Floral",
    },
    specifications: [
      { label: "Set includes", value: "Lehenga, blouse, dupatta" },
      { label: "Silhouette", value: "Flared" },
    ],
    careInstructions: [
      "Dry clean only",
      "Store in a breathable garment bag",
      "Steam gently",
    ],
    seasons: ["spring", "summer"],
    occasions: ["engagement", "marriage", "birthday"],
    collections: ["spring-bloom", "ceremonial-edit"],
    tags: ["sage", "floral", "silk-cotton"],
    stockBySize: {
      XS: 3,
      S: 6,
      M: 8,
      L: 6,
      XL: 3,
    },
    isFeatured: false,
    isNewArrival: true,
  }),

  // 013 — Sky Muslin
  createWomenswearProduct({
    productNumber: 13,
    name: "Sky Muslin",
    slug: "sky-muslin",
    shortDescription: "Airy sky-blue muslin with white woven dots.",
    description:
      "A lightweight cotton muslin dupatta finished with delicate woven dots and fine tassels. An effortless layer for warm-weather ensembles.",
    department: "accessories",
    productType: "dupatta",
    price: 1899,
    color: { name: "Sky Blue", hex: "#A6C8DC" },
    imageAlt: "Sky-blue muslin dupatta with white dots and tassels",
    textile: {
      materials: ["Cotton"],
      weave: "Muslin",
      pattern: "Dotted",
    },
    specifications: [
      { label: "Length", value: "2.4 m" },
      { label: "Width", value: "0.9 m" },
    ],
    careInstructions: [
      "Gentle cold hand wash",
      "Avoid wringing",
      "Dry flat in shade",
    ],
    seasons: ["summer", "spring"],
    occasions: ["daily-wear", "office"],
    collections: ["summer-edit", "woven-accents"],
    tags: ["muslin", "sky-blue", "lightweight"],
    defaultStock: 32,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 014 — Copper Brocade
  createWomenswearProduct({
    productNumber: 14,
    name: "Copper Brocade",
    slug: "copper-brocade",
    shortDescription: "Copper and burgundy silk with repeating paisleys.",
    description:
      "A richly textured silk dupatta with repeating paisley motifs and a generous decorative border. Designed to elevate understated festive ensembles.",
    department: "accessories",
    productType: "dupatta",
    price: 4499,
    color: { name: "Copper", hex: "#B87348" },
    imageAlt: "Copper and burgundy brocade dupatta with paisleys",
    textile: {
      materials: ["Silk"],
      weave: "Brocade",
      pattern: "Paisley",
    },
    specifications: [
      { label: "Length", value: "2.5 m" },
      { label: "Width", value: "0.95 m" },
    ],
    careInstructions: [
      "Dry clean only",
      "Avoid direct perfume application",
      "Store folded in cotton fabric",
    ],
    seasons: ["autumn", "winter"],
    occasions: ["diwali", "festive", "marriage"],
    collections: ["woven-accents", "festive-edit"],
    tags: ["copper", "brocade", "paisley"],
    defaultStock: 18,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 015 — Oat Wool Wrap
  createWomenswearProduct({
    productNumber: 15,
    name: "Oat Wool Wrap",
    slug: "oat-wool-wrap",
    shortDescription: "Soft oatmeal wool with fine brown checks.",
    description:
      "A generously proportioned wool wrap with subtle checks and fringed edges. A versatile cold-weather layer in a timeless neutral palette.",
    department: "accessories",
    productType: "shawl",
    price: 5499,
    compareAtPrice: 6499,
    color: { name: "Oatmeal", hex: "#C8B79E" },
    imageAlt: "Oatmeal wool shawl with brown checks and fringe",
    textile: {
      materials: ["Wool"],
      weave: "Plain weave",
      pattern: "Checked",
    },
    specifications: [
      { label: "Length", value: "200 cm" },
      { label: "Width", value: "75 cm" },
      { label: "Finish", value: "Fringed edges" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Do not tumble dry",
      "Store folded",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["daily-wear", "office"],
    collections: ["winter-edit", "woven-accents"],
    tags: ["wool", "oatmeal", "checks"],
    defaultStock: 0,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 016 — Berry Ikat Midi
  createWomenswearProduct({
    productNumber: 16,
    name: "Berry Ikat Midi",
    slug: "berry-ikat-midi",
    shortDescription: "Berry and cream cotton with woven diamond motifs.",
    description:
      "A contemporary midi dress inspired by traditional ikat patterns. Its geometric motifs, elbow-length sleeves and relaxed silhouette bring textile heritage into everyday dressing.",
    department: "clothing",
    productType: "dress",
    price: 4999,
    color: { name: "Berry", hex: "#87415C" },
    imageAlt: "Berry and cream ikat midi dress with diamond motifs",
    textile: {
      materials: ["Cotton"],
      weave: "Ikat-inspired",
      pattern: "Geometric diamond",
    },
    specifications: [
      { label: "Length", value: "Midi" },
      { label: "Sleeves", value: "Elbow length" },
      { label: "Fit", value: "Relaxed" },
    ],
    careInstructions: ["Gentle cold wash", "Wash separately", "Dry in shade"],
    seasons: ["monsoon", "spring"],
    occasions: ["birthday", "daily-wear"],
    collections: ["monsoon-edit", "everyday-loom"],
    tags: ["berry", "ikat", "cotton", "midi"],
    stockBySize: {
      XS: 5,
      S: 10,
      M: 14,
      L: 12,
      XL: 6,
      XXL: 3,
    },
    isFeatured: true,
    isNewArrival: true,
  }),
];
