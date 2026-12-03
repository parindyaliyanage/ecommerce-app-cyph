"use client";

import { useCallback, useRef, useState } from "react";
import { SearchIcon } from "@/components/icons";
import { useDismiss } from "@/hooks/useDismiss";
import SearchForm from "./SearchForm";

// On small screens the search bar is hidden behind an icon, as in the design
export default function MobileSearch() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, open, close);

  return (
    <div ref={ref} className="flex md:hidden">
      <button type="button" onClick={() => setOpen(!open)} aria-label="Search" aria-expanded={open}>
        <SearchIcon />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-20 border-t border-line bg-white py-3 shadow-lg">
          <div className="page-container" onSubmit={close}>
            <SearchForm />
          </div>
        </div>
      )}
    </div>
  );
}
