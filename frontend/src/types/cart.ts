export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productSlug: string;
  imageUrl: string;
  colorName: string;
  sizeName: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

// promoCode and discountPercent are null when no promo code is applied
export interface CartSummary {
  subtotal: number;
  promoCode: string | null;
  discountPercent: number | null;
  discount: number;
  deliveryFee: number;
  total: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  summary: CartSummary;
}

export interface AddCartItemRequest {
  productId: number;
  colorId: number;
  sizeId: number;
  quantity: number;
}
