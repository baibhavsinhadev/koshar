export interface StorefrontCategory {
  id: string;
  name: string;
  description: string;
  href: string;
  image: {
    src: string;
    alt: string;
  };
}

export const STOREFRONT_CATEGORIES = [
  {
    id: "women",
    name: "Women",
    description: "Grace in every weave.",
    href: "/shop?gender=women&department=clothing",
    image: {
      src: "/images/categories/women.webp",
      alt: "Emerald silk saree in a sandstone heritage courtyard",
    },
  },
  {
    id: "men",
    name: "Men",
    description: "Tradition, thoughtfully tailored.",
    href: "/shop?gender=men&department=clothing",
    image: {
      src: "/images/categories/men.webp",
      alt: "Ivory kurta and sandstone Nehru jacket",
    },
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "The beauty of finer details.",
    href: "/shop?department=accessories",
    image: {
      src: "/images/categories/accessories.webp",
      alt: "Woven scarves, silk stoles and textile accessories",
    },
  },
  {
    id: "home",
    name: "Home",
    description: "Warmth woven into everyday living.",
    href: "/shop?department=home-textiles",
    image: {
      src: "/images/categories/home.webp",
      alt: "Woven cushions and throws in a warm living space",
    },
  },
] as const satisfies readonly StorefrontCategory[];
