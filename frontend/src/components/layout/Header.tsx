import Link from "next/link";
import { CartIcon, UserIcon } from "@/components/icons";
import { getFilterOptions } from "@/lib/api/products";
import type { Category } from "@/types/catalog";
import MobileMenu from "./MobileMenu";
import MobileSearch from "./MobileSearch";
import SearchForm from "./SearchForm";
import ShopMenu from "./ShopMenu";
import { navLinks } from "./navLinks";

async function loadCategories(): Promise<Category[]> {
  try {
    return (await getFilterOptions()).categories;
  } catch {
    // The header must still render when the API is down; the menu then only shows "All Products"
    return [];
  }
}

export default async function Header() {
  const categories = await loadCategories();

  return (
    <header className="relative bg-white">
      <div className="page-container flex items-center gap-4 py-5 lg:gap-10 lg:py-6">
        <MobileMenu categories={categories} />

        <Link href="/" className="font-display text-2xl leading-none lg:text-[32px]">
          SHOP.CO
        </Link>

        <nav className="hidden items-center gap-6 whitespace-nowrap md:flex">
          <ShopMenu categories={categories} />
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:opacity-70">
              {link.label}
            </Link>
          ))}
        </nav>

        <SearchForm className="hidden flex-1 md:flex" />

        <div className="ml-auto flex items-center gap-3.5 md:ml-0">
          <MobileSearch />
          <Link href="/cart" aria-label="Cart" className="hover:opacity-70">
            <CartIcon />
          </Link>
          {/* There are no user accounts in this project; the icon is kept to match the design */}
          <UserIcon aria-label="Account" role="img" aria-hidden={false} />
        </div>
      </div>
    </header>
  );
}
