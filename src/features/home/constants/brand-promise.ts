import {
  LayersIcon,
  FingerprintIcon,
  HourglassIcon,
  FolderHeartIcon,
  type LucideIcon,
} from "lucide-react";

interface BrandPromiseItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const BRAND_PROMISES = [
  {
    id: "heritage-inspired",
    title: "Heritage Inspired",
    description: "Rooted in India's rich textile traditions.",
    icon: LayersIcon,
  },
  {
    id: "considered-details",
    title: "Considered Details",
    description: "An appreciation for texture, form and finish.",
    icon: FingerprintIcon,
  },
  {
    id: "timeless-design",
    title: "Timeless Design",
    description: "Beyond trends, designed for lasting relevance.",
    icon: HourglassIcon,
  },
  {
    id: "thoughtful-experience",
    title: "Thoughtful Experience",
    description: "Care and intention in every interaction.",
    icon: FolderHeartIcon,
  },
] as const satisfies readonly BrandPromiseItem[];
