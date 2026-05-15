"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

type CartState = {
  items: CartItem[];
  addProduct: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: () => number;
  count: () => number;
};

const effectivePrice = (product: Product) => product.sale_price ?? product.price;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addProduct: (product, quantity = 1) =>
        set((state) => {
          if (product.stock_quantity <= 0) return state;
          const existing = state.items.find((item) => item.productId === product.id);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock_quantity) }
                  : item
              )
            };
          }
          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                name: product.name_ar,
                slug: product.slug,
                image: product.image_url,
                price: effectivePrice(product),
                quantity: Math.min(quantity, product.stock_quantity),
                stock: product.stock_quantity
              }
            ]
          };
        }),
      removeItem: (productId) => set((state) => ({ items: state.items.filter((item) => item.productId !== productId) })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) } : item
          )
        })),
      clearCart: () => set({ items: [] }),
      subtotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      count: () => get().items.reduce((sum, item) => sum + item.quantity, 0)
    }),
    { name: "arabcart-cart" }
  )
);
