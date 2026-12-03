"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { getReviews, REVIEWS_PER_PAGE } from "@/lib/api/reviews";
import type { PageResponse } from "@/types/common";
import type { Review, ReviewSort } from "@/types/review";
import ReviewCard from "./ReviewCard";
import ReviewForm from "./ReviewForm";

const sortOptions: { value: ReviewSort; label: string }[] = [
  { value: "LATEST", label: "Latest" },
  { value: "OLDEST", label: "Oldest" },
  { value: "HIGHEST", label: "Highest Rating" },
  { value: "LOWEST", label: "Lowest Rating" },
];

type ReviewsSectionProps = {
  slug: string;
  // The first page is loaded on the server, so the reviews are in the HTML straight away
  initialReviews: PageResponse<Review>;
};

// "All Reviews (13)": sort, "Load More Reviews" and "Write a Review" all talk to the API from the browser
export default function ReviewsSection({ slug, initialReviews }: ReviewsSectionProps) {
  const router = useRouter();
  const [reviews, setReviews] = useState(initialReviews.content);
  const [total, setTotal] = useState(initialReviews.totalElements);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(initialReviews.totalPages);
  const [sort, setSort] = useState<ReviewSort>("LATEST");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Page 0 replaces the list (new sort); later pages are added below ("Load More")
  async function loadReviews(nextSort: ReviewSort, nextPage: number) {
    setLoading(true);
    setError(null);
    try {
      const result = await getReviews(slug, { sort: nextSort, page: nextPage, size: REVIEWS_PER_PAGE });
      setReviews((current) => (nextPage === 0 ? result.content : [...current, ...result.content]));
      setPage(nextPage);
      setTotalPages(result.totalPages);
      setTotal(result.totalElements);
    } catch {
      setError("Could not load reviews. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function changeSort(nextSort: ReviewSort) {
    setSort(nextSort);
    loadReviews(nextSort, 0);
  }

  function handleCreated() {
    setShowForm(false);
    // Show the new review at the top, and reload the server part of the page for the new average rating
    setSort("LATEST");
    loadReviews("LATEST", 0);
    router.refresh();
  }

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 lg:mb-6">
        <h2 className="text-xl font-bold lg:text-2xl">
          All Reviews <span className="text-base font-normal text-muted">({total})</span>
        </h2>
        <div className="flex items-center gap-2.5">
          <label className="relative">
            <span className="sr-only">Sort reviews</span>
            <select
              value={sort}
              onChange={(event) => changeSort(event.target.value as ReviewSort)}
              className="cursor-pointer appearance-none rounded-full bg-surface py-3 pr-10 pl-5 font-medium outline-none"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDownIcon width={16} height={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
          </label>
          {!showForm && (
            <Button onClick={() => setShowForm(true)} className="px-5 text-sm lg:px-8 lg:text-base">
              Write a Review
            </Button>
          )}
        </div>
      </div>

      {showForm && <ReviewForm slug={slug} onCreated={handleCreated} onCancel={() => setShowForm(false)} />}

      {reviews.length > 0 ? (
        <ul className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {reviews.map((review) => (
            <li key={review.id}>
              <ReviewCard review={review} showDate />
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-8 text-center text-muted">No reviews yet. Be the first to write one!</p>
      )}

      {error && <p className="mt-4 text-center text-sm text-sale">{error}</p>}

      {page + 1 < totalPages && (
        <div className="mt-6 flex justify-center lg:mt-9">
          <Button variant="outline" onClick={() => loadReviews(sort, page + 1)} disabled={loading} className="px-10">
            {loading ? "Loading..." : "Load More Reviews"}
          </Button>
        </div>
      )}
    </div>
  );
}
