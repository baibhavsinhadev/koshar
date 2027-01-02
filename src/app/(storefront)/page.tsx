import {
  BrandPromise,
  BrandThesis,
  CampaignHero,
  Craftsmanship,
  FeaturedProducts,
  SeasonalCollection,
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
      <SeasonalCollection />
      <BrandPromise />
    </>
  );
}
