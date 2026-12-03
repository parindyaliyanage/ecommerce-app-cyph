"use client";

import { useRef } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import ReviewCard from "@/components/review/ReviewCard";
import type { Review } from "@/types/review";

// "Our Happy Customers": a row of review cards that the arrow buttons scroll one card at a time
export default function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  function scroll(direction: -1 | 1) {
    const list = listRef.current;
    const firstCard = list?.firstElementChild as HTMLElement | null;
    if (!list || !firstCard) return;
    // One card width plus the 20px gap between cards
    list.scrollBy({ left: direction * (firstCard.offsetWidth + 20), behavior: "smooth" });
  }

  return (
    <section className="py-12 lg:py-20">
      <div className="page-container flex items-end justify-between gap-4">
        <h2 className="font-display text-[32px] leading-tight uppercase lg:text-5xl">Our happy customers</h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous reviews" className="p-1">
            <ArrowLeftIcon />
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next reviews" className="p-1">
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      <ul
        ref={listRef}
        className="page-container no-scrollbar mt-6 flex snap-x scroll-px-4 gap-5 overflow-x-auto lg:mt-10"
      >
        {reviews.map((review) => (
          <li key={review.id} className="w-[85%] shrink-0 snap-start sm:w-[400px]">
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
    </section>
  );
}
