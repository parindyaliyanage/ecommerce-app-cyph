import { StarIcon } from "@/components/icons";

type StarRatingProps = {
  rating: number;
  size?: number;
  showValue?: boolean;
};

// Draws the rating rounded to the nearest half star, like the design (4.5 → four and a half stars)
export default function StarRating({ rating, size = 18, showValue = false }: StarRatingProps) {
  const rounded = Math.round(rating * 2) / 2;
  const fullStars = Math.floor(rounded);
  const hasHalfStar = rounded % 1 !== 0;

  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1 text-star" role="img" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: fullStars }, (_, index) => (
          <StarIcon key={index} width={size} height={size} />
        ))}
        {hasHalfStar && (
          // Only the left half of the star is visible
          <span className="overflow-hidden" style={{ width: size / 2 }}>
            <StarIcon width={size} height={size} className="max-w-none" />
          </span>
        )}
      </div>
      {showValue && (
        <span className="text-sm">
          {rating.toFixed(1)}/<span className="text-muted">5</span>
        </span>
      )}
    </div>
  );
}
