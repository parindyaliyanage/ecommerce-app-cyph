"use client";

import { useCallback, useRef, useState } from "react";
import { FilterIcon } from "@/components/icons";
import { useDismiss } from "@/hooks/useDismiss";
import type { FilterOptions, ProductFilter } from "@/types/product";
import FilterPanel from "./FilterPanel";

// On phones the filters open as a sheet from the bottom of the screen instead of a sidebar
export default function MobileFilters({ options, filter }: { options: FilterOptions; filter: ProductFilter }) {
  const [open, setOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(sheetRef, open, close);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open filters"
        className="flex size-8 items-center justify-center rounded-full bg-surface"
      >
        <FilterIcon width={16} height={16} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            className="absolute inset-x-0 bottom-0 max-h-[90vh] overflow-y-auto rounded-t-[20px] bg-white px-5 pt-5 pb-8"
          >
            <FilterPanel options={options} filter={filter} onClose={close} />
          </div>
        </div>
      )}
    </div>
  );
}
