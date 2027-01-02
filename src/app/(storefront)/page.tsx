import {
  BrandThesis,
  CampaignHero,
  Craftsmanship,
  FeaturedProducts,
  ShopByCategory,
} from "@/components/storefront/home";

export default function HomePage() {
  return (
    <>
      <CampaignHero />
      <BrandThesis />
      <FeaturedProducts />
      <ShopByCategory />
      <Craftsmanship />
    </>
  );
}
