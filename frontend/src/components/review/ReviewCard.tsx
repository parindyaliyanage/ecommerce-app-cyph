import { VerifiedIcon } from "@/components/icons";
import StarRating from "@/components/ui/StarRating";
import { formatDate } from "@/lib/format";
import type { Review } from "@/types/review";

// A review in a bordered card. Used for "Our Happy Customers" (without date)
// and for the reviews tab of the product page (with "Posted on ...").
export default function ReviewCard({ review, showDate = false }: { review: Review; showDate?: boolean }) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-card border border-line px-6 py-7 lg:px-8">
      <StarRating rating={review.rating} />
      <h3 className="flex items-center gap-1 font-bold lg:text-xl">
        {review.authorName}
        {review.verified && (
          <>
            <VerifiedIcon width={20} height={20} className="text-verified" />
            <span className="sr-only">Verified buyer</span>
          </>
        )}
      </h3>
      <p className="text-sm text-muted lg:text-base">&ldquo;{review.comment}&rdquo;</p>
      {showDate && (
        <p className="mt-auto pt-3 text-sm font-medium text-muted lg:text-base">
          Posted on {formatDate(review.createdAt)}
        </p>
      )}
    </article>
  );
}
