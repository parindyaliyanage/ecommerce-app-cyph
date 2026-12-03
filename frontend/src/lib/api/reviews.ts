import type { PageResponse } from "@/types/common";
import type { CreateReviewRequest, Review, ReviewSort } from "@/types/review";
import { apiFetch, toQueryString } from "./client";

// Reviews shown at once on the product page, and added by each "Load More Reviews"
export const REVIEWS_PER_PAGE = 6;

export function getReviews(slug: string, params: { sort?: ReviewSort; page?: number; size?: number } = {}) {
  return apiFetch<PageResponse<Review>>(
    `/products/${encodeURIComponent(slug)}/reviews${toQueryString(params)}`,
  );
}

export function createReview(slug: string, review: CreateReviewRequest) {
  return apiFetch<Review>(`/products/${encodeURIComponent(slug)}/reviews`, {
    method: "POST",
    body: JSON.stringify(review),
  });
}

// The newest 5-star reviews, shown as "Our Happy Customers" on the home page
export function getFeaturedReviews() {
  return apiFetch<Review[]>("/reviews/featured");
}
