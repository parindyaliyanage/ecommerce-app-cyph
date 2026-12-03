"use client";

import { MinusIcon, PlusIcon } from "@/components/icons";

type QuantitySelectorProps = {
  value: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  disabled?: boolean;
  size?: "sm" | "md";
};

// The "- 1 +" control on the product page and the cart page.
// It does not keep its own state: the parent decides what a change means (local state or an API call).
export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  disabled = false,
  size = "md",
}: QuantitySelectorProps) {
  const sizeClasses = size === "sm" ? "gap-3 px-4 py-2" : "gap-5 px-5 py-3";

  return (
    <div className={`inline-flex items-center justify-between rounded-full bg-surface ${sizeClasses}`}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={disabled || value <= min}
        aria-label="Decrease quantity"
        className="disabled:opacity-30"
      >
        <MinusIcon width={20} height={20} />
      </button>
      <span className="min-w-6 text-center font-medium" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={disabled || value >= max}
        aria-label="Increase quantity"
        className="disabled:opacity-30"
      >
        <PlusIcon width={20} height={20} />
      </button>
    </div>
  );
}
