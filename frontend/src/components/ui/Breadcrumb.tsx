import Link from "next/link";
import { ChevronRightIcon } from "@/components/icons";

export type BreadcrumbItem = { label: string; href?: string };

// "Home > Shop > T-shirts". The last item is the current page, so it is not a link.
export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="py-5 lg:py-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted lg:text-base">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link href={item.href} className="hover:text-black">
                  {item.label}
                </Link>
              ) : (
                <span className="text-black" aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && <ChevronRightIcon width={16} height={16} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
