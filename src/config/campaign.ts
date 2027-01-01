export const FEATURED_CAMPAIGN = {
  id: "edition-01",
  edition: "01",
  year: 2027,
  title: "The Gangetic Drape",

  headline: { primary: "The Gangetic", accent: "Drape" },

  description: "Heritage, woven into contemporary form.",
  label: "Edition 01 — 2027",
  index: "01 / Campaign",

  cta: { label: "Explore the Edition", href: "/editorial" },

  imagery: {
    desktop: {
      src: "/images/campaigns/edition-01/hero-desktop.webp",
      position: "center 45%",
    },

    mobile: {
      src: "/images/campaigns/edition-01/hero-mobile.webp",
      position: "center center",
    },
  },
} as const;
