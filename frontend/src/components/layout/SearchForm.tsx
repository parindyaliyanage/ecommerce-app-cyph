import Form from "next/form";
import { SearchIcon } from "@/components/icons";

// Submitting goes to /shop?search=..., which the category page passes to the API
export default function SearchForm({ className = "" }: { className?: string }) {
  return (
    <Form action="/shop" className={`flex items-center gap-3 rounded-full bg-surface px-4 py-3 ${className}`}>
      <SearchIcon width={20} height={20} className="shrink-0 text-muted" />
      <input
        type="search"
        name="search"
        placeholder="Search for products..."
        aria-label="Search for products"
        className="w-full bg-transparent text-base outline-none placeholder:text-muted"
      />
    </Form>
  );
}
