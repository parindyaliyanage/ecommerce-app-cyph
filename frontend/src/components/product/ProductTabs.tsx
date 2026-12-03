"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import ReviewsSection from "@/components/review/ReviewsSection";
import type { PageResponse } from "@/types/common";
import type { Review } from "@/types/review";

type Tab = "details" | "reviews" | "faqs";

const tabs: { id: Tab; label: string }[] = [
  { id: "details", label: "Product Details" },
  { id: "reviews", label: "Rating & Reviews" },
  { id: "faqs", label: "FAQs" },
];

// General shop questions; they are the same for every product
const faqs = [
  { question: "How long does delivery take?", answer: "Orders are delivered within 3 to 5 working days." },
  { question: "Can I return an item?", answer: "Yes. Unworn items can be returned within 30 days for a full refund." },
  { question: "How do I choose my size?", answer: "Our items follow standard sizing. If you are between two sizes, choose the larger one for a relaxed fit." },
  { question: "How should I wash this item?", answer: "Follow the care instructions under Product Details." },
];

type ProductTabsProps = {
  slug: string;
  details: string;
  initialReviews: PageResponse<Review>;
};

export default function ProductTabs({ slug, details, initialReviews }: ProductTabsProps) {
  const [active, setActive] = useState<Tab>("reviews");

  return (
    <section className="mt-12 lg:mt-20">
      <div role="tablist" className="grid grid-cols-3 border-b border-line">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={active === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActive(tab.id)}
            className={`-mb-px border-b-2 py-4 text-sm lg:py-6 lg:text-xl ${active === tab.id ? "border-black font-medium text-black" : "border-transparent text-muted hover:text-black"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} className="py-6 lg:py-8">
        {active === "details" && <p className="max-w-3xl whitespace-pre-line text-muted">{details}</p>}

        {active === "reviews" && <ReviewsSection slug={slug} initialReviews={initialReviews} />}

        {active === "faqs" && (
          <ul className="max-w-3xl">
            {faqs.map((faq) => (
              <li key={faq.question} className="border-b border-line">
                <details className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDownIcon width={20} height={20} className="transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pt-3 text-muted">{faq.answer}</p>
                </details>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
