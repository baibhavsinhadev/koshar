export const FOOTER_CONFIG = {
  clientCare: [
    { label: "Shipping & Delivery", href: "/policies/shipping" },
    { label: "Returns & Exchanges", href: "/policies/returns" },
    { label: "Garment Care", href: "/policies/garment-care" },
    { label: "Contact the Atelier", href: "/atelier" },
  ],

  legal: [
    { label: "Privacy", href: "/policies/privacy" },
    { label: "Terms", href: "/policies/terms" },
  ],

  archive: {
    title: "Join the Archive",
    description: "Notes on craft, culture and forthcoming editions.",
  },

  origin: {
    title: "Rooted in India",
    description: "An exploration of textile heritage and contemporary form.",
    regions: ["Bihar", "Uttar Pradesh", "Jharkhand"],
  },
} as const;
