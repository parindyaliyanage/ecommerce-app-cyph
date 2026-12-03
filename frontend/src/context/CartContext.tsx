"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { addCartItem, createCart, getCart } from "@/lib/api/cart";
import { ApiError } from "@/lib/api/client";
import type { AddCartItemRequest, Cart } from "@/types/cart";

// There is no login, so the browser remembers its cart by the cart's id
const CART_ID_KEY = "shopco-cart-id";

type CartContextValue = {
  cart: Cart | null;
  loading: boolean;
  addItem: (item: AddCartItemRequest) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

function isNotFound(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404;
}

// Makes the cart available to every page. The cart itself always lives in the backend;
// this only keeps the latest copy that the API returned.
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);

  // Load the saved cart once when the site opens
  useEffect(() => {
    async function loadSavedCart() {
      const cartId = localStorage.getItem(CART_ID_KEY);
      try {
        if (cartId) setCart(await getCart(cartId));
      } catch (error) {
        // The saved cart no longer exists, for example after the database was reset
        if (isNotFound(error)) localStorage.removeItem(CART_ID_KEY);
      } finally {
        setLoading(false);
      }
    }
    loadSavedCart();
  }, []);

  async function startNewCart(): Promise<string> {
    const created = await createCart();
    localStorage.setItem(CART_ID_KEY, created.id);
    return created.id;
  }

  async function addItem(item: AddCartItemRequest) {
    const cartId = cart?.id ?? localStorage.getItem(CART_ID_KEY) ?? (await startNewCart());
    try {
      setCart(await addCartItem(cartId, item));
    } catch (error) {
      if (!isNotFound(error)) throw error;
      // The saved cart was deleted on the server: start a new one and try once more
      setCart(await addCartItem(await startNewCart(), item));
    }
  }

  return <CartContext.Provider value={{ cart, loading, addItem }}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside <CartProvider>");
  return context;
}
