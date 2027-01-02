import type { ProductSeason } from "@/features/catalog/types";

interface SeasonalCampaign {
  id: string;
  season: ProductSeason;
  eyebrow: string;
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  images: {
    desktop: string;
    mobile: string;
    alt: string;
  };
}

export const SEASONAL_CAMPAIGN = {
  id: "winter-loom",
  season: "winter",
  eyebrow: "The Seasonal Edit",
  title: "The Winter Loom",
  description:
    "Warmth, woven into every moment. Discover rich textures, timeless layers and the quiet elegance of winter.",
  cta: {
    label: "Explore Winter",
    href: "/shop?season=winter",
  },
  images: {
    desktop: "/images/editorial/winter-loom-desktop.webp",
    mobile: "/images/editorial/winter-loom-mobile.webp",
    alt: "Winter textile collection featuring silk attire and woven wool shawls in a heritage courtyard",
  },
} as const satisfies SeasonalCampaign;
