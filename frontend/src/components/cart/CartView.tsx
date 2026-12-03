"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { ApiError } from "@/lib/api/client";
import CartItemRow from "./CartItemRow";
import OrderSummary from "./OrderSummary";

// The cart is saved per browser (localStorage), so this part of the page runs in the browser
export default function CartView() {
  const { cart, loading, updateQuantity, removeItem, applyPromo } = useCart();
  // The item that is waiting for the API, so only that row is disabled
  const [busyItemId, setBusyItemId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function changeItem(itemId: number, action: () => Promise<void>) {
    setBusyItemId(itemId);
    setError(null);
    try {
      await action();
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Could not update your cart. Please try again.");
    } finally {
      setBusyItemId(null);
    }
  }

  if (loading) {
    return <p className="py-16 text-center text-muted">Loading your cart...</p>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-card border border-line px-6 py-16 text-center">
        <p className="text-lg font-medium">Your cart is empty.</p>
        <ButtonLink href="/shop" className="px-12">
          Continue Shopping
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1fr_505px]">
      <div>
        {error && (
          <p role="alert" className="mb-3 text-sm text-sale">
            {error}
          </p>
        )}
        <ul className="rounded-card border border-line px-3.5 py-3.5 lg:px-6 lg:py-5">
          {cart.items.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              busy={busyItemId === item.id}
              onQuantityChange={(quantity) => changeItem(item.id, () => updateQuantity(item.id, quantity))}
              onRemove={() => changeItem(item.id, () => removeItem(item.id))}
            />
          ))}
        </ul>
      </div>

      <OrderSummary summary={cart.summary} onApplyPromo={applyPromo} />
    </div>
  );
}
