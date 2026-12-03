import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AddToCart from "@/components/product/AddToCart";
import ProductGallery from "@/components/product/ProductGallery";
import ProductSection from "@/components/product/ProductSection";
import ProductTabs from "@/components/product/ProductTabs";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Price from "@/components/ui/Price";
import StarRating from "@/components/ui/StarRating";
import { ApiError } from "@/lib/api/client";
import { getProduct, getRelatedProducts } from "@/lib/api/products";
import { getReviews, REVIEWS_PER_PAGE } from "@/lib/api/reviews";

function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404;
}

// The browser tab shows the product name. Next.js reuses this getProduct call for the page,
// because identical fetch requests during one render are only sent once.
export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  try {
    const product = await getProduct(slug);
    return { title: `${product.name} | SHOP.CO`, description: product.description };
  } catch {
    return { title: "Product | SHOP.CO" };
  }
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;

  let data;
  try {
    data = await Promise.all([
      getProduct(slug),
      getReviews(slug, { sort: "LATEST", size: REVIEWS_PER_PAGE }),
      getRelatedProducts(slug),
    ]);
  } catch (error) {
    // An unknown slug shows the 404 page; any other problem goes to error.tsx
    if (isNotFound(error)) notFound();
    throw error;
  }
  const [product, reviews, related] = data;

  return (
    <>
      <div className="page-container">
        <hr className="border-line" />
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.category.name, href: `/shop?category=${product.category.slug}` },
            { label: product.name },
          ]}
        />

        <div className="grid gap-5 lg:grid-cols-2 lg:gap-10">
          <ProductGallery images={product.images} name={product.name} />

          <div>
            <h1 className="font-display text-2xl leading-tight uppercase lg:text-[40px]">{product.name}</h1>
            <div className="mt-3 lg:mt-3.5">
              <StarRating rating={product.rating} size={22} showValue />
            </div>
            <div className="mt-3 lg:mt-3.5">
              <Price
                price={product.price}
                originalPrice={product.originalPrice}
                discountPercent={product.discountPercent}
                size="lg"
              />
            </div>
            <p className="mt-5 border-b border-line pb-6 text-sm text-muted lg:text-base">{product.description}</p>
            <AddToCart product={product} />
          </div>
        </div>

        <ProductTabs slug={product.slug} details={product.details} initialReviews={reviews} />
      </div>

      {related.length > 0 && <ProductSection title="You might also like" products={related} />}
    </>
  );
}
