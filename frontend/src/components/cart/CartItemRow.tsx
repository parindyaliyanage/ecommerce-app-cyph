"use client";

import Image from "next/image";
import Link from "next/link";
import { TrashIcon } from "@/components/icons";
import QuantitySelector from "@/components/ui/QuantitySelector";
import { formatPrice } from "@/lib/format";
import type { CartItem } from "@/types/cart";

type CartItemRowProps = {
  item: CartItem;
  busy: boolean;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

// One product in the cart. The parent decides what the buttons do (they call the API).
export default function CartItemRow({ item, busy, onQuantityChange, onRemove }: CartItemRowProps) {
  const productHref = `/product/${item.productSlug}`;

  return (
    <li className={`flex gap-3.5 border-b border-line py-4 first:pt-0 last:border-b-0 last:pb-0 lg:gap-4 lg:py-6 ${busy ? "opacity-60" : ""}`}>
      <Link href={productHref} className="relative size-[100px] shrink-0 overflow-hidden rounded-lg bg-product lg:size-[124px]">
        <Image src={item.imageUrl} alt={item.productName} fill sizes="124px" className="object-contain" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link href={productHref} className="font-bold hover:underline lg:text-xl">
              {item.productName}
            </Link>
            <p className="mt-0.5 text-xs lg:text-sm">
              Size: <span className="text-muted">{item.sizeName}</span>
            </p>
            <p className="text-xs lg:text-sm">
              Color: <span className="text-muted">{item.colorName}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onRemove}
            disabled={busy}
            aria-label={`Remove ${item.productName} from cart`}
            className="text-sale hover:opacity-70"
          >
            <TrashIcon width={20} height={20} />
          </button>
        </div>

        <div className="flex items-end justify-between gap-2">
          <p className="text-xl font-bold lg:text-2xl">{formatPrice(item.lineTotal)}</p>
          <QuantitySelector value={item.quantity} onChange={onQuantityChange} disabled={busy} size="sm" />
        </div>
      </div>
    </li>
  );
}
