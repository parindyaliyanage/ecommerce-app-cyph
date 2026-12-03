"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { useDismiss } from "@/hooks/useDismiss";
import type { Category } from "@/types/catalog";
import { navLinks } from "./navLinks";

// The hamburger menu shown instead of the navigation on small screens
export default function MobileMenu({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  return (
    <div ref={ref} className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="flex items-center"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {open && (
        <nav className="absolute inset-x-0 top-full z-20 border-t border-line bg-white shadow-lg">
          <ul className="page-container py-4">
            <li className="py-2 font-medium">Shop</li>
            <li>
              <Link href="/shop" onClick={close} className="block py-2 pl-4 text-muted">
                All Products
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/shop?category=${category.slug}`} onClick={close} className="block py-2 pl-4 text-muted">
                  {category.name}
                </Link>
              </li>
            ))}
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close} className="block py-2 font-medium">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
