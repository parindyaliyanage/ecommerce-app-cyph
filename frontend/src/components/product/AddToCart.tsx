"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import ChoicePill from "@/components/ui/ChoicePill";
import ColorSwatch from "@/components/ui/ColorSwatch";
import QuantitySelector from "@/components/ui/QuantitySelector";
import { useCart } from "@/context/CartContext";
import { ApiError } from "@/lib/api/client";
import type { ProductDetail } from "@/types/product";

type Status = { type: "idle" } | { type: "adding" } | { type: "added" } | { type: "error"; message: string };

// "Select Colors", "Choose Size", the quantity and the Add to Cart button
export default function AddToCart({ product }: { product: ProductDetail }) {
  const { addItem } = useCart();
  // The first color and size start selected, as in the design
  const [colorId, setColorId] = useState(product.colors[0]?.id);
  const [sizeId, setSizeId] = useState(product.sizes[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function handleAddToCart() {
    if (colorId === undefined || sizeId === undefined) return;
    setStatus({ type: "adding" });
    try {
      await addItem({ productId: product.id, colorId, sizeId, quantity });
      setStatus({ type: "added" });
    } catch (error) {
      const message = error instanceof ApiError ? error.message : "Could not add to cart. Please try again.";
      setStatus({ type: "error", message });
    }
  }

  return (
    <div>
      <div className="border-b border-line py-6">
        <p className="mb-4 text-muted">Select Colors</p>
        <div className="flex flex-wrap gap-4">
          {product.colors.map((color) => (
            <ColorSwatch
              key={color.id}
              color={color}
              selected={colorId === color.id}
              onClick={() => setColorId(color.id)}
            />
          ))}
        </div>
      </div>

      <div className="border-b border-line py-6">
        <p className="mb-4 text-muted">Choose Size</p>
        <div className="flex flex-wrap gap-3">
          {product.sizes.map((size) => (
            <ChoicePill key={size.id} selected={sizeId === size.id} onClick={() => setSizeId(size.id)}>
              {size.name}
            </ChoicePill>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-6 lg:gap-5">
        <QuantitySelector value={quantity} onChange={setQuantity} />
        <Button onClick={handleAddToCart} disabled={status.type === "adding"} className="flex-1">
          {status.type === "adding" ? "Adding..." : "Add to Cart"}
        </Button>
      </div>

      <p role="status" className="mt-3 min-h-6 text-sm">
        {status.type === "added" && (
          <>
            Added to your cart.{" "}
            <Link href="/cart" className="font-medium underline">
              View cart
            </Link>
          </>
        )}
        {status.type === "error" && <span className="text-sale">{status.message}</span>}
      </p>
    </div>
  );
}
