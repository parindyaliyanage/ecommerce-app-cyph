"use client";

import { formatPrice } from "@/lib/format";

export type PriceRange = { min: number; max: number };

type PriceRangeSliderProps = {
  bounds: PriceRange;
  value: PriceRange;
  onChange: (value: PriceRange) => void;
};

// A slider with two handles, built from two native range inputs (see range-handle in globals.css)
export default function PriceRangeSlider({ bounds, value, onChange }: PriceRangeSliderProps) {
  const percent = (amount: number) => ((amount - bounds.min) / (bounds.max - bounds.min || 1)) * 100;

  // When both handles meet, the one that can still move must be on top:
  // at the low end that is the max handle, at the high end the min handle
  const minHandleOnTop = value.min > (bounds.min + bounds.max) / 2;

  return (
    <div>
      <div className="relative h-5">
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-surface" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-black"
          style={{ left: `${percent(value.min)}%`, right: `${100 - percent(value.max)}%` }}
        />
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          value={value.min}
          onChange={(event) => onChange({ ...value, min: Math.min(Number(event.target.value), value.max) })}
          aria-label="Minimum price"
          className={`range-handle absolute inset-0 h-5 w-full ${minHandleOnTop ? "z-20" : "z-10"}`}
        />
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          value={value.max}
          onChange={(event) => onChange({ ...value, max: Math.max(Number(event.target.value), value.min) })}
          aria-label="Maximum price"
          className="range-handle absolute inset-0 z-10 h-5 w-full"
        />
      </div>
      <div className="mt-2 flex justify-between text-sm font-medium">
        <span>{formatPrice(value.min)}</span>
        <span>{formatPrice(value.max)}</span>
      </div>
    </div>
  );
}
