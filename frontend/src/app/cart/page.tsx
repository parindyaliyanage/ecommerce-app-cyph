import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata: Metadata = {
  title: "Cart | SHOP.CO",
};

export default function CartPage() {
  return (
    <div className="page-container">
      <hr className="border-line" />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
      <h1 className="mb-5 font-display text-[32px] uppercase lg:mb-6 lg:text-[40px]">Your cart</h1>
      <CartView />
    </div>
  );
}
