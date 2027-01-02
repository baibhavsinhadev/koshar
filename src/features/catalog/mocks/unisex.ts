import { createProduct } from "./product.factory";
import { toMinorUnits } from "../utils/pricing";

import type { Product } from "../types";

type FactoryInput = Parameters<typeof createProduct>[0];

type UnisexInput = Omit<
  FactoryInput,
  "gender" | "status" | "seo" | "price" | "compareAtPrice"
> & {
  price: number;
  compareAtPrice?: number;
};

function createUnisexProduct({
  price,
  compareAtPrice,
  ...input
}: UnisexInput): Product {
  return createProduct({
    ...input,
    gender: "unisex",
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

export const UNISEX_PRODUCTS: Product[] = [
  // 033 — Lilac Jamdani
  createUnisexProduct({
    productNumber: 33,
    name: "Lilac Jamdani",
    slug: "lilac-jamdani",
    shortDescription: "Airy lilac cotton with delicate white floral motifs.",
    description:
      "A lightweight cotton scarf with scattered white blossoms and a softly textured finish. A versatile accent inspired by traditional Jamdani textiles.",
    department: "accessories",
    productType: "scarf",
    price: 2499,
    color: { name: "Lilac", hex: "#B9A5CC" },
    imageAlt: "Lilac cotton scarf with delicate white floral motifs",
    textile: {
      materials: ["Cotton"],
      weave: "Jamdani-inspired",
      pattern: "Floral",
    },
    specifications: [
      { label: "Length", value: "180 cm" },
      { label: "Width", value: "45 cm" },
    ],
    careInstructions: [
      "Gentle cold hand wash",
      "Avoid wringing",
      "Dry in shade",
    ],
    seasons: ["spring", "summer"],
    occasions: ["daily-wear", "birthday"],
    collections: ["spring-bloom", "woven-accents"],
    tags: ["lilac", "cotton", "jamdani", "floral"],
    defaultStock: 28,
    isFeatured: true,
    isNewArrival: true,
  }),

  // 034 — Ink Stripe
  createUnisexProduct({
    productNumber: 34,
    name: "Ink Stripe",
    slug: "ink-stripe",
    shortDescription: "Ink-blue linen with understated white stripes.",
    description:
      "A naturally textured linen scarf defined by fine white stripes against a deep ink-blue base. A refined accessory for everyday and professional dressing.",
    department: "accessories",
    productType: "scarf",
    price: 2299,
    color: { name: "Ink Blue", hex: "#293E59" },
    imageAlt: "Ink-blue linen scarf with fine white stripes",
    textile: {
      materials: ["Linen"],
      weave: "Plain weave",
      pattern: "Striped",
    },
    specifications: [
      { label: "Length", value: "180 cm" },
      { label: "Width", value: "45 cm" },
    ],
    careInstructions: [
      "Gentle cold wash",
      "Dry in shade",
      "Steam iron when slightly damp",
    ],
    seasons: ["summer", "spring"],
    occasions: ["office", "daily-wear"],
    collections: ["summer-edit", "woven-accents"],
    tags: ["ink-blue", "linen", "stripes", "minimal"],
    defaultStock: 24,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 035 — Amber Silk
  createUnisexProduct({
    productNumber: 35,
    name: "Amber Silk",
    slug: "amber-silk",
    shortDescription: "Luminous amber silk with a deep red geometric border.",
    description:
      "A richly coloured silk stole with a contrasting dark red border and understated geometric detailing. Designed to complement festive and ceremonial ensembles.",
    department: "accessories",
    productType: "stole",
    price: 4999,
    compareAtPrice: 5999,
    color: { name: "Amber", hex: "#C58A35" },
    imageAlt: "Amber silk stole with dark red geometric borders",
    textile: {
      materials: ["Silk"],
      weave: "Decorative woven fabric",
      pattern: "Geometric border",
    },
    specifications: [
      { label: "Length", value: "190 cm" },
      { label: "Width", value: "55 cm" },
    ],
    careInstructions: [
      "Dry clean only",
      "Avoid direct sunlight",
      "Store in breathable cotton fabric",
    ],
    seasons: ["autumn", "winter"],
    occasions: ["diwali", "festive", "marriage"],
    collections: ["festive-edit", "woven-accents"],
    tags: ["amber", "silk", "geometric", "festive"],
    defaultStock: 16,
    isFeatured: true,
    isNewArrival: false,
  }),

  // 036 — Moss Wool
  createUnisexProduct({
    productNumber: 36,
    name: "Moss Wool",
    slug: "moss-wool",
    shortDescription: "Earthy moss-green wool with subtle twill texture.",
    description:
      "A soft wool stole in a muted moss-green palette. Its understated diagonal weave and generous proportions make it a versatile cold-weather layer.",
    department: "accessories",
    productType: "stole",
    price: 3999,
    color: { name: "Moss Green", hex: "#68764D" },
    imageAlt: "Moss-green wool stole with subtle twill texture",
    textile: {
      materials: ["Wool"],
      weave: "Twill",
      pattern: "Solid textured",
    },
    specifications: [
      { label: "Length", value: "190 cm" },
      { label: "Width", value: "55 cm" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Do not tumble dry",
      "Store folded",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["daily-wear", "office"],
    collections: ["winter-edit", "woven-accents"],
    tags: ["moss", "wool", "twill", "winter"],
    defaultStock: 20,
    isFeatured: false,
    isNewArrival: true,
  }),

  // 037 — Ivory Paisley
  createUnisexProduct({
    productNumber: 37,
    name: "Ivory Paisley",
    slug: "ivory-paisley",
    shortDescription: "Ivory wool-silk with refined gold paisley motifs.",
    description:
      "A generously proportioned ceremonial shawl combining the softness of wool with the subtle lustre of silk. Delicate gold paisleys lend an elegant decorative finish.",
    department: "accessories",
    productType: "shawl",
    price: 8499,
    color: { name: "Ivory", hex: "#E8DFCA" },
    imageAlt: "Ivory wool-silk shawl with gold paisley motifs",
    textile: {
      materials: ["Wool", "Silk"],
      weave: "Decorative woven fabric",
      pattern: "Paisley",
    },
    specifications: [
      { label: "Length", value: "210 cm" },
      { label: "Width", value: "80 cm" },
    ],
    careInstructions: [
      "Specialist dry clean only",
      "Store in breathable fabric",
      "Avoid prolonged sunlight",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["marriage", "engagement", "festive"],
    collections: ["ceremonial-edit", "woven-accents"],
    tags: ["ivory", "wool-silk", "paisley", "ceremonial"],
    defaultStock: 7,
    isFeatured: true,
    isNewArrival: false,
  }),

  // 038 — Midnight Checks
  createUnisexProduct({
    productNumber: 38,
    name: "Midnight Checks",
    slug: "midnight-checks",
    shortDescription: "Midnight-blue wool with muted grey checks.",
    description:
      "A classic wool shawl with a restrained checked pattern and a deep midnight-blue palette. Designed for comfortable layering during cooler evenings.",
    department: "accessories",
    productType: "shawl",
    price: 5999,
    compareAtPrice: 7499,
    color: { name: "Midnight Blue", hex: "#28364D" },
    imageAlt: "Midnight-blue wool shawl with muted grey checks",
    textile: {
      materials: ["Wool"],
      weave: "Twill",
      pattern: "Checked",
    },
    specifications: [
      { label: "Length", value: "200 cm" },
      { label: "Width", value: "75 cm" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Do not tumble dry",
      "Store folded",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["festive", "daily-wear"],
    collections: ["winter-edit", "woven-accents"],
    tags: ["midnight-blue", "wool", "checks"],
    defaultStock: 12,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 039 — Natural Loom Tote
  createUnisexProduct({
    productNumber: 39,
    name: "Natural Loom Tote",
    slug: "natural-loom-tote",
    shortDescription: "Natural ecru cotton with indigo woven stripes.",
    description:
      "A spacious cotton tote featuring a natural ecru base and understated indigo stripes. Designed as a practical everyday companion with a textile-led aesthetic.",
    department: "accessories",
    productType: "tote",
    price: 1999,
    color: { name: "Ecru", hex: "#D9CBB1" },
    imageAlt: "Natural ecru cotton tote with indigo stripes",
    textile: {
      materials: ["Cotton"],
      weave: "Canvas",
      pattern: "Striped",
    },
    specifications: [
      { label: "Dimensions", value: "38 × 35 × 10 cm" },
      { label: "Handle drop", value: "25 cm" },
      { label: "Closure", value: "Open top" },
      { label: "Pocket", value: "Interior slip pocket" },
    ],
    careInstructions: [
      "Spot clean with mild detergent",
      "Do not tumble dry",
      "Air dry completely",
    ],
    seasons: ["summer", "spring"],
    occasions: ["daily-wear", "office"],
    collections: ["everyday-loom", "woven-accents"],
    tags: ["ecru", "cotton", "tote", "stripes"],
    defaultStock: 40,
    isFeatured: true,
    isNewArrival: true,
  }),

  // 040 — Black Ikat Tote
  createUnisexProduct({
    productNumber: 40,
    name: "Black Ikat Tote",
    slug: "black-ikat-tote",
    shortDescription: "Black and cream cotton with expressive ikat geometry.",
    description:
      "A structured cotton tote with contrasting geometric motifs inspired by ikat textiles. A distinctive accessory for everyday commuting and professional wardrobes.",
    department: "accessories",
    productType: "tote",
    price: 2499,
    color: { name: "Black", hex: "#292929" },
    imageAlt: "Black and cream cotton tote with ikat motifs",
    textile: {
      materials: ["Cotton"],
      weave: "Ikat-inspired",
      pattern: "Geometric",
    },
    specifications: [
      { label: "Dimensions", value: "40 × 36 × 12 cm" },
      { label: "Handle drop", value: "26 cm" },
      { label: "Closure", value: "Zip closure" },
      { label: "Pocket", value: "Interior slip pocket" },
    ],
    careInstructions: [
      "Spot clean only",
      "Avoid prolonged soaking",
      "Air dry in shade",
    ],
    seasons: ["monsoon", "summer"],
    occasions: ["office", "daily-wear"],
    collections: ["monsoon-edit", "woven-accents"],
    tags: ["black", "ikat", "cotton", "tote"],
    defaultStock: 25,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 041 — Gold Brocade Pouch
  createUnisexProduct({
    productNumber: 41,
    name: "Gold Brocade Pouch",
    slug: "gold-brocade-pouch",
    shortDescription: "Gold and maroon brocade in a compact silhouette.",
    description:
      "A decorative textile pouch combining luminous gold motifs with a deep maroon base. A compact accessory for small essentials and festive gifting.",
    department: "accessories",
    productType: "pouch",
    price: 1499,
    color: { name: "Antique Gold", hex: "#B69A57" },
    imageAlt: "Gold and maroon decorative brocade pouch",
    textile: {
      materials: ["Silk", "Cotton"],
      weave: "Brocade",
      pattern: "Decorative motifs",
    },
    specifications: [
      { label: "Dimensions", value: "20 × 14 cm" },
      { label: "Closure", value: "Zip closure" },
      { label: "Lining", value: "Cotton" },
    ],
    careInstructions: [
      "Gentle spot clean only",
      "Avoid soaking",
      "Store in a dry place",
    ],
    seasons: ["autumn", "winter"],
    occasions: ["diwali", "festive", "marriage"],
    collections: ["festive-edit", "woven-accents"],
    tags: ["gold", "brocade", "pouch", "gifting"],
    defaultStock: 32,
    isFeatured: false,
    isNewArrival: true,
  }),

  // 042 — Coral Cotton Pouch
  createUnisexProduct({
    productNumber: 42,
    name: "Coral Cotton Pouch",
    slug: "coral-cotton-pouch",
    shortDescription: "Soft coral cotton with delicate cream florals.",
    description:
      "A lightweight cotton pouch featuring delicate floral motifs in a cheerful coral palette. Designed to keep small everyday essentials neatly organised.",
    department: "accessories",
    productType: "pouch",
    price: 999,
    compareAtPrice: 1299,
    color: { name: "Coral", hex: "#D98778" },
    imageAlt: "Coral cotton pouch with cream floral motifs",
    textile: {
      materials: ["Cotton"],
      weave: "Plain weave",
      pattern: "Floral print",
    },
    specifications: [
      { label: "Dimensions", value: "18 × 12 cm" },
      { label: "Closure", value: "Zip closure" },
      { label: "Lining", value: "Cotton" },
    ],
    careInstructions: ["Gentle cold hand wash", "Avoid bleach", "Dry in shade"],
    seasons: ["spring", "summer"],
    occasions: ["birthday", "daily-wear"],
    collections: ["spring-bloom", "woven-accents"],
    tags: ["coral", "cotton", "floral", "gifting"],
    defaultStock: 45,
    isFeatured: false,
    isNewArrival: false,
  }),

  // 043 — Terracotta Geometry
  createUnisexProduct({
    productNumber: 43,
    name: "Terracotta Geometry",
    slug: "terracotta-geometry",
    shortDescription: "Earthy terracotta cotton with cream geometric motifs.",
    description:
      "A decorative cushion cover featuring bold geometric motifs in warm terracotta and cream. Designed to introduce woven texture and warmth into contemporary interiors.",
    department: "home-textiles",
    productType: "cushion-cover",
    price: 1499,
    color: { name: "Terracotta", hex: "#B56C50" },
    imageAlt: "Terracotta cotton cushion cover with cream geometry",
    textile: {
      materials: ["Cotton"],
      weave: "Decorative woven fabric",
      pattern: "Geometric",
    },
    specifications: [
      { label: "Closure", value: "Concealed zip" },
      { label: "Includes", value: "One cushion cover" },
      { label: "Insert included", value: "No" },
    ],
    careInstructions: ["Gentle cold wash", "Wash separately", "Dry in shade"],
    seasons: ["autumn", "winter"],
    occasions: ["diwali", "festive"],
    collections: ["woven-home", "festive-edit"],
    tags: ["terracotta", "cotton", "cushion", "home"],
    stockBySize: {
      "16 × 16 in": 24,
      "18 × 18 in": 16,
    },
    isFeatured: true,
    isNewArrival: false,
  }),

  // 044 — Sage Grid
  createUnisexProduct({
    productNumber: 44,
    name: "Sage Grid",
    slug: "sage-grid",
    shortDescription: "Sage linen-cotton with a minimal ivory grid.",
    description:
      "A naturally textured cushion cover with a restrained ivory grid against a muted sage base. A versatile textile accent for calm and considered living spaces.",
    department: "home-textiles",
    productType: "cushion-cover",
    price: 1699,
    color: { name: "Sage", hex: "#9BA88D" },
    imageAlt: "Sage linen-cotton cushion cover with ivory grid",
    textile: {
      materials: ["Linen", "Cotton"],
      weave: "Plain weave",
      pattern: "Grid",
    },
    specifications: [
      { label: "Closure", value: "Concealed zip" },
      { label: "Includes", value: "One cushion cover" },
      { label: "Insert included", value: "No" },
    ],
    careInstructions: ["Gentle cold machine wash", "Avoid bleach", "Air dry"],
    seasons: ["spring", "summer"],
    occasions: ["daily-wear"],
    collections: ["woven-home", "spring-bloom"],
    tags: ["sage", "linen-cotton", "grid", "home"],
    stockBySize: {
      "16 × 16 in": 20,
      "18 × 18 in": 0,
    },
    isFeatured: false,
    isNewArrival: true,
  }),

  // 045 — Indigo Table Loom
  createUnisexProduct({
    productNumber: 45,
    name: "Indigo Table Loom",
    slug: "indigo-table-loom",
    shortDescription: "Deep indigo cotton with understated white stripes.",
    description:
      "A woven cotton table runner with clean white stripes and a rich indigo base. A simple textile foundation for everyday tables and festive gatherings.",
    department: "home-textiles",
    productType: "table-runner",
    price: 2499,
    color: { name: "Indigo", hex: "#344A70" },
    imageAlt: "Indigo cotton table runner with white woven stripes",
    textile: {
      materials: ["Cotton"],
      weave: "Plain weave",
      pattern: "Striped",
    },
    specifications: [
      { label: "Width", value: "14 in" },
      { label: "Includes", value: "One table runner" },
    ],
    careInstructions: [
      "Gentle cold wash",
      "Wash separately",
      "Iron on medium heat",
    ],
    seasons: ["autumn", "summer"],
    occasions: ["festive", "daily-wear"],
    collections: ["woven-home", "festive-edit"],
    tags: ["indigo", "cotton", "table-runner", "home"],
    stockBySize: {
      "72 in": 18,
      "90 in": 12,
    },
    isFeatured: false,
    isNewArrival: false,
  }),

  // 046 — Gold Ceremony Runner
  createUnisexProduct({
    productNumber: 46,
    name: "Gold Ceremony Runner",
    slug: "gold-ceremony-runner",
    shortDescription: "Champagne silk-cotton with a refined gold border.",
    description:
      "An elegant table runner with a softly luminous champagne base and decorative gold borders. Designed for ceremonial tables and special celebrations.",
    department: "home-textiles",
    productType: "table-runner",
    price: 4499,
    compareAtPrice: 5499,
    color: { name: "Champagne", hex: "#D7C29A" },
    imageAlt: "Champagne silk-cotton table runner with gold border",
    textile: {
      materials: ["Silk", "Cotton"],
      weave: "Decorative woven fabric",
      pattern: "Gold border",
    },
    specifications: [
      { label: "Width", value: "14 in" },
      { label: "Includes", value: "One table runner" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Blot spills immediately",
      "Store loosely folded",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["marriage", "diwali", "festive"],
    collections: ["woven-home", "ceremonial-edit"],
    tags: ["champagne", "silk-cotton", "gold", "home"],
    stockBySize: {
      "72 in": 8,
      "90 in": 5,
    },
    isFeatured: false,
    isNewArrival: false,
  }),

  // 047 — Clay Herringbone
  createUnisexProduct({
    productNumber: 47,
    name: "Clay Herringbone",
    slug: "clay-herringbone",
    shortDescription: "Warm clay-brown cotton-wool with herringbone texture.",
    description:
      "A generously sized throw featuring a classic herringbone weave in warm earthy tones. Designed to bring tactile comfort and subtle texture to living spaces.",
    department: "home-textiles",
    productType: "throw",
    price: 6499,
    color: { name: "Clay Brown", hex: "#99765D" },
    imageAlt: "Clay-brown cotton-wool throw with herringbone weave",
    textile: {
      materials: ["Cotton", "Wool"],
      weave: "Herringbone",
      pattern: "Tonal herringbone",
    },
    specifications: [
      { label: "Length", value: "170 cm" },
      { label: "Width", value: "130 cm" },
      { label: "Finish", value: "Fringed edges" },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Do not tumble dry",
      "Store folded",
    ],
    seasons: ["winter", "autumn"],
    occasions: ["daily-wear"],
    collections: ["woven-home", "winter-edit"],
    tags: ["clay", "cotton-wool", "herringbone", "home"],
    defaultStock: 10,
    isFeatured: true,
    isNewArrival: false,
  }),

  // 048 — Cloud Cotton
  createUnisexProduct({
    productNumber: 48,
    name: "Cloud Cotton",
    slug: "cloud-cotton",
    shortDescription: "Soft cloud-grey cotton with raised woven stripes.",
    description:
      "A lightweight cotton throw defined by subtle raised stripes and a soft neutral palette. An understated addition to bedrooms and contemporary living spaces.",
    department: "home-textiles",
    productType: "throw",
    price: 4499,
    color: { name: "Cloud Grey", hex: "#C3C5C6" },
    imageAlt: "Cloud-grey cotton throw with raised woven stripes",
    textile: {
      materials: ["Cotton"],
      weave: "Textured weave",
      pattern: "Raised stripes",
    },
    specifications: [
      { label: "Length", value: "170 cm" },
      { label: "Width", value: "130 cm" },
      { label: "Finish", value: "Woven edges" },
    ],
    careInstructions: [
      "Gentle cold machine wash",
      "Avoid bleach",
      "Air dry completely",
    ],
    seasons: ["monsoon", "summer"],
    occasions: ["daily-wear"],
    collections: ["woven-home", "monsoon-edit"],
    tags: ["cloud-grey", "cotton", "textured", "home"],
    defaultStock: 0,
    isFeatured: false,
    isNewArrival: true,
  }),
];
