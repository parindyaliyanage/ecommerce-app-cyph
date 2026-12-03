"use client";

import { type FormEvent, useState } from "react";
import { StarIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { ApiError } from "@/lib/api/client";
import { createReview } from "@/lib/api/reviews";
import type { Review } from "@/types/review";

type ReviewFormProps = {
  slug: string;
  onCreated: (review: Review) => void;
  onCancel: () => void;
};

// "Write a Review". The backend checks every field again and its messages are shown under the fields.
export default function ReviewForm({ slug, onCreated, onCancel }: ReviewFormProps) {
  const [authorName, setAuthorName] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (rating === 0) {
      setFieldErrors({ rating: "Please choose a rating" });
      return;
    }
    setSending(true);
    setError(null);
    setFieldErrors({});
    try {
      onCreated(await createReview(slug, { authorName, rating, comment }));
    } catch (caught) {
      if (caught instanceof ApiError && caught.fieldErrors.length > 0) {
        setFieldErrors(Object.fromEntries(caught.fieldErrors.map((field) => [field.field, field.message])));
      } else {
        setError(caught instanceof ApiError ? caught.message : "Could not send your review. Please try again.");
      }
    } finally {
      setSending(false);
    }
  }

  const inputClasses = "w-full rounded-card bg-surface px-4 py-3 outline-none focus:ring-2 focus:ring-black/20";

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-4 rounded-card border border-line p-6">
      <h3 className="text-xl font-bold">Write a Review</h3>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Your rating</legend>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setRating(value)}
              aria-label={`${value} star${value > 1 ? "s" : ""}`}
              aria-pressed={rating === value}
              className={value <= rating ? "text-star" : "text-black/15"}
            >
              <StarIcon width={28} height={28} />
            </button>
          ))}
        </div>
        {fieldErrors.rating && <p className="mt-1 text-sm text-sale">{fieldErrors.rating}</p>}
      </fieldset>

      <label className="flex flex-col gap-2 text-sm font-medium">
        Your name
        <input
          value={authorName}
          onChange={(event) => setAuthorName(event.target.value)}
          required
          maxLength={120}
          className={`${inputClasses} font-normal`}
        />
        {fieldErrors.authorName && <span className="text-sale">{fieldErrors.authorName}</span>}
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium">
        Your review
        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          required
          maxLength={1000}
          rows={4}
          className={`${inputClasses} resize-y font-normal`}
        />
        {fieldErrors.comment && <span className="text-sale">{fieldErrors.comment}</span>}
      </label>

      {error && <p className="text-sm text-sale">{error}</p>}

      <div className="flex gap-3">
        <Button type="submit" disabled={sending}>
          {sending ? "Sending..." : "Submit Review"}
        </Button>
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
