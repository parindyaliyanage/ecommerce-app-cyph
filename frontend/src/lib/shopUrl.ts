import type { ProductFilter, ProductSort } from "@/types/product";
import { toQueryString } from "./api/client";

// The category page keeps every filter in the URL, for example
// /shop?category=t-shirts&colors=Black,White&sort=PRICE_ASC&page=2
// so a filtered page can be bookmarked, shared and reached with the back button.

export const PRODUCTS_PER_PAGE = 9;

export const sortOptions: { value: ProductSort; label: string }[] = [
  { value: "POPULAR", label: "Most Popular" },
  { value: "NEWEST", label: "Newest" },
  { value: "PRICE_ASC", label: "Price: Low to High" },
  { value: "PRICE_DESC", label: "Price: High to Low" },
  { value: "RATING", label: "Highest Rated" },
];

type SearchParams = Record<string, string | string[] | undefined>;

function text(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw?.trim() || undefined;
}

function list(value: string | string[] | undefined): string[] | undefined {
  const items = text(value)?.split(",").map((item) => item.trim()).filter(Boolean);
  return items?.length ? items : undefined;
}

function positiveNumber(value: string | string[] | undefined): number | undefined {
  const number = Number(text(value));
  return text(value) !== undefined && Number.isFinite(number) && number >= 0 ? number : undefined;
}

// Reads the URL into a filter for the API. Invalid values are dropped instead of
// being sent on, so a hand-edited URL such as ?page=abc still shows a normal page.
export function parseShopParams(params: SearchParams): ProductFilter {
  const sort = text(params.sort);
  const page = Math.floor(positiveNumber(params.page) ?? 1);

  return {
    search: text(params.search),
    category: text(params.category),
    style: text(params.style),
    colors: list(params.colors),
    sizes: list(params.sizes),
    minPrice: positiveNumber(params.minPrice),
    maxPrice: positiveNumber(params.maxPrice),
    onSale: text(params.onSale) === "true" ? true : undefined,
    sort: sortOptions.some((option) => option.value === sort) ? (sort as ProductSort) : undefined,
    // The URL counts pages from 1 for people; the API counts from 0
    page: Math.max(page, 1) - 1,
    size: PRODUCTS_PER_PAGE,
  };
}

// The opposite of parseShopParams: builds the /shop URL for a filter
export function buildShopHref(filter: ProductFilter): string {
  const page = filter.page ?? 0;
  return `/shop${toQueryString({
    search: filter.search,
    category: filter.category,
    style: filter.style,
    colors: filter.colors,
    sizes: filter.sizes,
    minPrice: filter.minPrice,
    maxPrice: filter.maxPrice,
    onSale: filter.onSale,
    sort: filter.sort,
    page: page > 0 ? page + 1 : undefined,
  })}`;
}
