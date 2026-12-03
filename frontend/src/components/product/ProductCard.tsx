import Image from "next/image";
import Link from "next/link";
import Price from "@/components/ui/Price";
import StarRating from "@/components/ui/StarRating";
import type { ProductSummary } from "@/types/product";

type ProductCardProps = {
  product: ProductSummary;
  // Cards in the first row are visible straight away, so their images should not wait for lazy loading
  eager?: boolean;
};

// One product in a list: image, name, rating and price. The whole card links to the product page.
export default function ProductCard({ product, eager = false }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`} className="group flex flex-col gap-2.5 lg:gap-4">
      <div className="relative aspect-square overflow-hidden rounded-card bg-product">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 300px, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-1 lg:gap-2">
        <h3 className="font-bold lg:text-xl">{product.name}</h3>
        <StarRating rating={product.rating} size={16} showValue />
        <Price price={product.price} originalPrice={product.originalPrice} discountPercent={product.discountPercent} />
      </div>
    </Link>
  );
}
