import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/product/ProductCard";
import FilterPanel from "@/components/shop/FilterPanel";
import MobileFilters from "@/components/shop/MobileFilters";
import Pagination from "@/components/shop/Pagination";
import SortSelect from "@/components/shop/SortSelect";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { getFilterOptions, getProducts } from "@/lib/api/products";
import { buildShopHref, parseShopParams } from "@/lib/shopUrl";
import type { FilterOptions, ProductFilter } from "@/types/product";

export const metadata: Metadata = {
  title: "Shop | SHOP.CO",
};

// The heading names what is being shown, for example "Casual" or "T-shirts"
function pageTitle(filter: ProductFilter, options: FilterOptions): string {
  if (filter.style) return options.dressStyles.find((style) => style.slug === filter.style)?.name ?? "Shop";
  if (filter.category) return options.categories.find((item) => item.slug === filter.category)?.name ?? "Shop";
  if (filter.search) return `Results for "${filter.search}"`;
  if (filter.onSale) return "On Sale";
  return "All Products";
}

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const filter = parseShopParams(await searchParams);
  const [products, options] = await Promise.all([getProducts(filter), getFilterOptions()]);

  const title = pageTitle(filter, options);
  const first = products.page * products.size + 1;
  const last = first + products.content.length - 1;

  return (
    <div className="page-container">
      <hr className="border-line" />
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          ...(title !== "All Products" ? [{ label: title }] : []),
        ]}
      />

      <div className="flex items-start gap-5">
        <aside className="hidden w-[295px] shrink-0 rounded-card border border-line px-6 py-5 lg:block">
          {/* The key gives the panel a fresh draft whenever the URL changes, for example from the header menu */}
          <FilterPanel key={buildShopHref(filter)} options={options} filter={filter} />
        </aside>

        <section className="min-w-0 flex-1">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 lg:mb-6">
            <h1 className="text-2xl font-bold lg:text-[32px]">{title}</h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm lg:text-base">
              {products.totalElements > 0 && (
                <p className="text-muted">
                  Showing {first}-{last} of {products.totalElements} Products
                </p>
              )}
              <SortSelect filter={filter} />
              <MobileFilters options={options} filter={filter} />
            </div>
          </div>

          {products.content.length > 0 ? (
            <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-9">
              {products.content.map((product, index) => (
                <li key={product.id}>
                  <ProductCard product={product} eager={index < 3} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-card border border-line px-6 py-16 text-center">
              <p className="text-lg font-medium">No products match your filters.</p>
              <Link href="/shop" className="mt-2 inline-block text-muted underline hover:text-black">
                Clear all filters
              </Link>
            </div>
          )}

          <Pagination filter={filter} totalPages={products.totalPages} />
        </section>
      </div>
    </div>
  );
}
