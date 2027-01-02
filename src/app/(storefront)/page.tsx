import CampaignHero from "@/components/storefront/home/campaign/campaign-hero";
import BrandThesis from "@/components/storefront/home/brand-thesis/brand-thesis";

import { FeaturedProducts } from "@/features/catalog/components";

export default function HomePage() {
  return (
    <>
      <CampaignHero />
      <BrandThesis />
      <FeaturedProducts />
    </>
  );
}
