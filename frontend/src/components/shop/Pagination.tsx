import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { buildShopHref } from "@/lib/shopUrl";
import type { ProductFilter } from "@/types/product";

// Page numbers to show, with "gap" for "...": 1 2 3 ... 8 9 10 (pages count from 1)
function pageItems(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);

  const pages = [1, 2, current - 1, current, current + 1, total - 1, total]
    .filter((page, index, all) => page >= 1 && page <= total && all.indexOf(page) === index)
    .sort((a, b) => a - b);

  const items: (number | "gap")[] = [];
  pages.forEach((page, index) => {
    if (index > 0 && page - pages[index - 1] > 1) items.push("gap");
    items.push(page);
  });
  return items;
}

const arrowLinkClasses =
  "flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-sm font-medium";

export default function Pagination({ filter, totalPages }: { filter: ProductFilter; totalPages: number }) {
  if (totalPages <= 1) return null;

  const current = (filter.page ?? 0) + 1;
  const hrefFor = (page: number) => buildShopHref({ ...filter, page: page - 1 });

  return (
    <nav aria-label="Pagination" className="mt-8 flex items-center justify-between border-t border-line pt-5">
      {current > 1 ? (
        <Link href={hrefFor(current - 1)} className={`${arrowLinkClasses} hover:bg-surface`}>
          <ArrowLeftIcon width={20} height={20} />
          <span className="hidden sm:inline">Previous</span>
        </Link>
      ) : (
        <span className={`${arrowLinkClasses} opacity-40`} aria-disabled="true">
          <ArrowLeftIcon width={20} height={20} />
          <span className="hidden sm:inline">Previous</span>
        </span>
      )}

      <ol className="flex items-center gap-0.5">
        {pageItems(current, totalPages).map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} className="px-2 text-sm text-muted">
              ...
            </li>
          ) : (
            <li key={item}>
              <Link
                href={hrefFor(item)}
                aria-current={item === current ? "page" : undefined}
                className={`flex size-9 items-center justify-center rounded-lg text-sm font-medium lg:size-10 ${item === current ? "bg-surface text-black" : "text-muted hover:text-black"}`}
              >
                {item}
              </Link>
            </li>
          ),
        )}
      </ol>

      {current < totalPages ? (
        <Link href={hrefFor(current + 1)} className={`${arrowLinkClasses} hover:bg-surface`}>
          <span className="hidden sm:inline">Next</span>
          <ArrowRightIcon width={20} height={20} />
        </Link>
      ) : (
        <span className={`${arrowLinkClasses} opacity-40`} aria-disabled="true">
          <span className="hidden sm:inline">Next</span>
          <ArrowRightIcon width={20} height={20} />
        </span>
      )}
    </nav>
  );
}
