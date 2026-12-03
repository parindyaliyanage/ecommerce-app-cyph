import type { AddCartItemRequest, Cart } from "@/types/cart";
import { apiFetch } from "./client";

// Every cart request returns the whole cart, so the page can re-render from one response

export function createCart() {
  return apiFetch<Cart>("/carts", { method: "POST" });
}

export function getCart(cartId: string) {
  return apiFetch<Cart>(`/carts/${cartId}`);
}

export function addCartItem(cartId: string, item: AddCartItemRequest) {
  return apiFetch<Cart>(`/carts/${cartId}/items`, {
    method: "POST",
    body: JSON.stringify(item),
  });
}

export function updateCartItem(cartId: string, itemId: number, quantity: number) {
  return apiFetch<Cart>(`/carts/${cartId}/items/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity }),
  });
}

export function removeCartItem(cartId: string, itemId: number) {
  return apiFetch<Cart>(`/carts/${cartId}/items/${itemId}`, { method: "DELETE" });
}

export function applyPromoCode(cartId: string, code: string) {
  return apiFetch<Cart>(`/carts/${cartId}/promo-code`, {
    method: "PUT",
    body: JSON.stringify({ code }),
  });
}
