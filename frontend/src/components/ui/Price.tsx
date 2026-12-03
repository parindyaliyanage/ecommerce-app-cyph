import { formatPrice } from "@/lib/format";

type PriceProps = {
  price: number;
  originalPrice: number | null;
  discountPercent: number | null;
  size?: "md" | "lg";
};

// Current price, plus the crossed-out old price and a red "-20%" badge when on sale
export default function Price({ price, originalPrice, discountPercent, size = "md" }: PriceProps) {
  const textSize = size === "lg" ? "text-2xl lg:text-[32px]" : "text-xl lg:text-2xl";

  return (
    <div className="flex items-center gap-2.5">
      <span className={`font-bold ${textSize}`}>{formatPrice(price)}</span>
      {originalPrice !== null && (
        <span className={`font-bold text-black/40 line-through ${textSize}`}>{formatPrice(originalPrice)}</span>
      )}
      {discountPercent !== null && (
        <span className="rounded-full bg-sale/10 px-3 py-1 text-xs font-medium text-sale lg:text-sm">
          -{discountPercent}%
        </span>
      )}
    </div>
  );
}
