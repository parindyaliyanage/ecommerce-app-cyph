"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { buildShopHref, sortOptions } from "@/lib/shopUrl";
import type { ProductFilter, ProductSort } from "@/types/product";

// "Sort by: Most Popular". Changing it updates the URL and goes back to page 1.
export default function SortSelect({ filter }: { filter: ProductFilter }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function changeSort(sort: ProductSort) {
    startTransition(() => router.push(buildShopHref({ ...filter, sort, page: 0 }), { scroll: false }));
  }

  return (
    <label className="flex items-center gap-1 text-muted">
      Sort by:
      <span className="relative">
        <select
          value={filter.sort ?? "POPULAR"}
          onChange={(event) => changeSort(event.target.value as ProductSort)}
          disabled={isPending}
          className="field-sizing-content cursor-pointer appearance-none bg-transparent pr-6 font-medium text-black outline-none"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          width={16}
          height={16}
          className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-black"
        />
      </span>
    </label>
  );
}
