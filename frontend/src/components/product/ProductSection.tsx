import { ButtonLink } from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ProductSummary } from "@/types/product";
import ProductCard from "./ProductCard";

type ProductSectionProps = {
  title: string;
  products: ProductSummary[];
  viewAllHref?: string;
};

// A heading with a row of product cards: "New Arrivals" and "Top Selling" on the home page,
// "You might also like" on the product page. On phones the row scrolls sideways.
export default function ProductSection({ title, products, viewAllHref }: ProductSectionProps) {
  return (
    <section className="page-container py-12 lg:py-16">
      <SectionHeading className="mb-8 lg:mb-14">{title}</SectionHeading>

      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0">
        {products.map((product) => (
          <li key={product.id} className="w-[200px] shrink-0 snap-start lg:w-auto">
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      {viewAllHref && (
        <div className="mt-6 flex justify-center lg:mt-9">
          <ButtonLink href={viewAllHref} variant="outline" className="w-full px-14 sm:w-auto">
            View All
          </ButtonLink>
        </div>
      )}
    </section>
  );
}
