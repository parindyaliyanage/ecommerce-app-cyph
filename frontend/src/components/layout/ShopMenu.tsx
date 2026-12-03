"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { useDismiss } from "@/hooks/useDismiss";
import type { Category } from "@/types/catalog";

// The "Shop" dropdown of the desktop navigation, listing the categories from the API
export default function ShopMenu({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex items-center gap-1 hover:opacity-70"
      >
        Shop
        <ChevronDownIcon width={16} height={16} className={open ? "rotate-180" : ""} />
      </button>

      {open && (
        <ul className="absolute top-full left-0 z-20 mt-3 w-48 rounded-card border border-line bg-white py-2 shadow-lg">
          <li>
            <Link href="/shop" onClick={close} className="block px-4 py-2 hover:bg-surface">
              All Products
            </Link>
          </li>
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/shop?category=${category.slug}`}
                onClick={close}
                className="block px-4 py-2 hover:bg-surface"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
