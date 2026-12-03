import { ButtonLink } from "@/components/ui/Button";

// Shown for unknown URLs and for products that do not exist (notFound() in the product page)
export default function NotFound() {
  return (
    <section className="page-container flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="font-display text-3xl uppercase lg:text-4xl">Page not found</h1>
      <p className="max-w-md text-muted">The page or product you are looking for does not exist.</p>
      <ButtonLink href="/shop" className="mt-2 px-12">
        Continue Shopping
      </ButtonLink>
    </section>
  );
}
