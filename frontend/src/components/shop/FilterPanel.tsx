"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useState, useTransition } from "react";
import { CheckIcon, ChevronDownIcon, ChevronRightIcon, CloseIcon, FilterIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { buildShopHref } from "@/lib/shopUrl";
import type { FilterOptions, ProductFilter } from "@/types/product";
import PriceRangeSlider, { type PriceRange } from "./PriceRangeSlider";

type FilterPanelProps = {
  options: FilterOptions;
  filter: ProductFilter;
  // Given by the mobile drawer, which closes after applying
  onClose?: () => void;
};

function toggle(values: string[], value: string): string[] {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

// White check on dark colors, black check on light colors such as White and Yellow
function isLightColor(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 186;
}

// A collapsible section using the native <details> element, open by default
function FilterSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details open className="group border-t border-line py-5">
      <summary className="flex cursor-pointer list-none items-center justify-between text-xl font-bold [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDownIcon width={20} height={20} className="transition-transform group-open:rotate-180" />
      </summary>
      <div className="pt-5">{children}</div>
    </details>
  );
}

// The choices are a draft until "Apply Filter" puts them into the URL, which loads the new products
export default function FilterPanel({ options, filter, onClose }: FilterPanelProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const bounds: PriceRange = { min: Math.floor(options.priceRange.min), max: Math.ceil(options.priceRange.max) };
  const clampPrice = (amount: number) => Math.min(Math.max(amount, bounds.min), bounds.max);

  const [category, setCategory] = useState(filter.category);
  const [style, setStyle] = useState(filter.style);
  const [colors, setColors] = useState(filter.colors ?? []);
  const [sizes, setSizes] = useState(filter.sizes ?? []);
  const [price, setPrice] = useState<PriceRange>({
    min: clampPrice(filter.minPrice ?? bounds.min),
    max: clampPrice(filter.maxPrice ?? bounds.max),
  });

  function applyFilters() {
    const href = buildShopHref({
      // Search, "On Sale" and sort come from other parts of the page and are kept as they are
      search: filter.search,
      onSale: filter.onSale,
      sort: filter.sort,
      category,
      style,
      colors,
      sizes,
      // A price at the edge of the slider means "no limit", so it is left out of the URL
      minPrice: price.min > bounds.min ? price.min : undefined,
      maxPrice: price.max < bounds.max ? price.max : undefined,
    });
    startTransition(() => router.push(href));
    onClose?.();
  }

  return (
    <div>
      <div className="flex items-center justify-between pb-5">
        <h2 className="text-xl font-bold">Filters</h2>
        {onClose ? (
          <button type="button" onClick={onClose} aria-label="Close filters" className="text-muted">
            <CloseIcon width={20} height={20} />
          </button>
        ) : (
          <FilterIcon width={20} height={20} className="text-muted" />
        )}
      </div>

      <ul className="space-y-1 border-t border-line py-5">
        {options.categories.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setCategory(category === item.slug ? undefined : item.slug)}
              aria-pressed={category === item.slug}
              className={`flex w-full items-center justify-between py-1.5 ${category === item.slug ? "font-bold text-black" : "text-muted"}`}
            >
              {item.name}
              <ChevronRightIcon width={16} height={16} />
            </button>
          </li>
        ))}
      </ul>

      <FilterSection title="Price">
        <PriceRangeSlider bounds={bounds} value={price} onChange={setPrice} />
      </FilterSection>

      <FilterSection title="Colors">
        <div className="flex flex-wrap gap-4">
          {options.colors.map((color) => {
            const selected = colors.includes(color.name);
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => setColors(toggle(colors, color.name))}
                aria-pressed={selected}
                aria-label={color.name}
                title={color.name}
                style={{ backgroundColor: color.hexCode }}
                className="flex size-9 items-center justify-center rounded-full border border-line"
              >
                {selected && (
                  <CheckIcon
                    width={16}
                    height={16}
                    className={isLightColor(color.hexCode) ? "text-black" : "text-white"}
                  />
                )}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          {options.sizes.map((size) => {
            const selected = sizes.includes(size.name);
            return (
              <button
                key={size.id}
                type="button"
                onClick={() => setSizes(toggle(sizes, size.name))}
                aria-pressed={selected}
                className={`rounded-full px-5 py-2.5 text-sm ${selected ? "bg-black text-white" : "bg-surface text-muted"}`}
              >
                {size.name}
              </button>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Dress Style">
        <ul className="space-y-1">
          {options.dressStyles.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setStyle(style === item.slug ? undefined : item.slug)}
                aria-pressed={style === item.slug}
                className={`flex w-full items-center justify-between py-1.5 ${style === item.slug ? "font-bold text-black" : "text-muted"}`}
              >
                {item.name}
                <ChevronRightIcon width={16} height={16} />
              </button>
            </li>
          ))}
        </ul>
      </FilterSection>

      <Button onClick={applyFilters} disabled={isPending} className="mt-1 w-full">
        {isPending ? "Applying..." : "Apply Filter"}
      </Button>
    </div>
  );
}
