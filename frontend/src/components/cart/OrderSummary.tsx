"use client";

import { type FormEvent, useState } from "react";
import { ArrowRightIcon, TagIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { ApiError } from "@/lib/api/client";
import { formatPrice } from "@/lib/format";
import type { CartSummary } from "@/types/cart";

type OrderSummaryProps = {
  summary: CartSummary;
  onApplyPromo: (code: string) => Promise<void>;
};

// Every amount here was calculated by the backend; the page only displays it
export default function OrderSummary({ summary, onApplyPromo }: OrderSummaryProps) {
  const [code, setCode] = useState("");
  const [applying, setApplying] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [showCheckoutNote, setShowCheckoutNote] = useState(false);

  async function handleApply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApplying(true);
    setPromoError(null);
    try {
      await onApplyPromo(code.trim());
      setCode("");
    } catch (error) {
      setPromoError(error instanceof ApiError ? error.message : "Could not apply the promo code.");
    } finally {
      setApplying(false);
    }
  }

  return (
    <section className="rounded-card border border-line p-5 lg:px-6 lg:py-5">
      <h2 className="text-xl font-bold lg:text-2xl">Order Summary</h2>

      <dl className="mt-4 space-y-5 lg:mt-6 lg:text-xl">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-bold">{formatPrice(summary.subtotal)}</dd>
        </div>
        {summary.promoCode && (
          <div className="flex justify-between">
            <dt className="text-muted">
              Discount (-{summary.discountPercent}%) <span className="text-sm">{summary.promoCode}</span>
            </dt>
            <dd className="font-bold text-sale">-{formatPrice(summary.discount)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-muted">Delivery Fee</dt>
          <dd className="font-bold">{formatPrice(summary.deliveryFee)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-5">
          <dt>Total</dt>
          <dd className="text-xl font-bold lg:text-2xl">{formatPrice(summary.total)}</dd>
        </div>
      </dl>

      <form onSubmit={handleApply} className="mt-6 flex gap-3">
        <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full bg-surface px-4 py-3">
          <TagIcon width={20} height={20} className="shrink-0 text-muted" />
          <input
            value={code}
            onChange={(event) => setCode(event.target.value)}
            required
            placeholder="Add promo code"
            aria-label="Promo code"
            className="w-full bg-transparent outline-none placeholder:text-muted"
          />
        </label>
        <Button type="submit" disabled={applying} className="px-8">
          {applying ? "Applying..." : "Apply"}
        </Button>
      </form>
      {promoError && <p className="mt-2 text-sm text-sale">{promoError}</p>}

      {/* Checkout (payment and orders) is not part of this project */}
      <Button onClick={() => setShowCheckoutNote(true)} className="mt-6 w-full py-4">
        Go to Checkout
        <ArrowRightIcon width={20} height={20} />
      </Button>
      {showCheckoutNote && (
        <p role="status" className="mt-2 text-center text-sm text-muted">
          Checkout is not available in this demo.
        </p>
      )}
    </section>
  );
}
