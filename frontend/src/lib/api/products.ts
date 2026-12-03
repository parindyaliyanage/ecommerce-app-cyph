import type { PageResponse } from "@/types/common";
import type { FilterOptions, ProductDetail, ProductFilter, ProductSummary } from "@/types/product";
import { apiFetch, toQueryString } from "./client";

export function getProducts(filter: ProductFilter = {}) {
  return apiFetch<PageResponse<ProductSummary>>(`/products${toQueryString({ ...filter })}`);
}

export function getProduct(slug: string) {
  return apiFetch<ProductDetail>(`/products/${encodeURIComponent(slug)}`);
}

export function getRelatedProducts(slug: string) {
  return apiFetch<ProductSummary[]>(`/products/${encodeURIComponent(slug)}/related`);
}

export function getFilterOptions() {
  return apiFetch<FilterOptions>("/filters");
}
