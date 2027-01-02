import {
  BrandPromise,
  BrandThesis,
  CampaignHero,
  Craftsmanship,
  FeaturedProducts,
  Newsletter,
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
      <Newsletter />
    </>
  );
}
