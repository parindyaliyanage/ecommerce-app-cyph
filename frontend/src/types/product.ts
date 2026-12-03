import type { Category, Color, DressStyle, Size } from "./catalog";

// Prices are sent as JSON numbers. originalPrice and discountPercent are null when not on sale.

export interface ProductSummary {
  id: number;
  name: string;
  slug: string;
  imageUrl: string;
  price: number;
  originalPrice: number | null;
  discountPercent: number | null;
  rating: number;
  reviewCount: number;
}

export interface ProductDetail {
  id: number;
  name: string;
  slug: string;
  description: string;
  details: string;
  price: number;
  originalPrice: number | null;
  discountPercent: number | null;
  rating: number;
  reviewCount: number;
  category: Category;
  dressStyle: DressStyle;
  images: string[];
  colors: Color[];
  sizes: Size[];
}

export type ProductSort = "POPULAR" | "NEWEST" | "PRICE_ASC" | "PRICE_DESC" | "RATING";

// Query parameters of GET /api/products. Every field is optional.
// colors and sizes hold names, for example ["Black", "White"].
export interface ProductFilter {
  search?: string;
  category?: string;
  style?: string;
  colors?: string[];
  sizes?: string[];
  minPrice?: number;
  maxPrice?: number;
  onSale?: boolean;
  sort?: ProductSort;
  page?: number;
  size?: number;
}

export interface FilterOptions {
  categories: Category[];
  dressStyles: DressStyle[];
  colors: Color[];
  sizes: Size[];
  priceRange: { min: number; max: number };
}
