import BrandBar from "@/components/home/BrandBar";
import DressStyleGrid from "@/components/home/DressStyleGrid";
import Hero from "@/components/home/Hero";
import ReviewCarousel from "@/components/home/ReviewCarousel";
import ProductSection from "@/components/product/ProductSection";
import { getFilterOptions, getProducts } from "@/lib/api/products";
import { getFeaturedReviews } from "@/lib/api/reviews";

export default async function HomePage() {
  // The four requests do not depend on each other, so they run at the same time
  const [newArrivals, topSelling, filterOptions, featuredReviews] = await Promise.all([
    getProducts({ sort: "NEWEST", size: 4 }),
    getProducts({ sort: "POPULAR", size: 4 }),
    getFilterOptions(),
    getFeaturedReviews(),
  ]);

  return (
    <>
      <Hero />
      <BrandBar />
      <ProductSection title="New Arrivals" products={newArrivals.content} viewAllHref="/shop?sort=NEWEST" />
      <div className="page-container">
        <hr className="border-line" />
      </div>
      <ProductSection title="Top Selling" products={topSelling.content} viewAllHref="/shop?sort=POPULAR" />
      <DressStyleGrid dressStyles={filterOptions.dressStyles} />
      <ReviewCarousel reviews={featuredReviews} />
    </>
  );
}
