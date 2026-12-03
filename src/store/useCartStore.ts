"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product } from "@/types";

export const DEMO_FREE_SHIPPING_THRESHOLD = 65;
export const DEMO_FLAT_SHIPPING = 6;

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  recentlyViewed: string[];
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addRecentlyViewed: (slug: string) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      recentlyViewed: [],
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      addItem: (product, quantity = 1) => {
        const safeQty = Math.max(1, Math.min(99, Math.floor(quantity)));
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: Math.min(99, i.quantity + safeQty) }
                  : i
              ),
              isOpen: true,
            };
          }
          return {
            items: [...state.items, { product, quantity: safeQty }],
            isOpen: true,
          };
        });
      },
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        })),
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          get().removeItem(productId);
          return;
        }
        const safeQty = Math.min(99, Math.floor(quantity));
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, quantity: safeQty } : i
          ),
        }));
      },
      clearCart: () => set({ items: [] }),
      addRecentlyViewed: (slug) =>
        set((state) => {
          const filtered = state.recentlyViewed.filter((s) => s !== slug);
          return { recentlyViewed: [slug, ...filtered].slice(0, 4) };
        }),
    }),
    {
      name: "verdea-cart-storage",
      partialize: (state) => ({
        items: state.items,
        recentlyViewed: state.recentlyViewed,
      }),
    }
  )
);

export function calculateCartTotals(items: CartItem[]) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= DEMO_FREE_SHIPPING_THRESHOLD
      ? 0
      : DEMO_FLAT_SHIPPING;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(
    0,
    DEMO_FREE_SHIPPING_THRESHOLD - subtotal
  );

  return {
    subtotal,
    itemCount,
    shipping,
    total,
    remainingForFreeShipping,
  };
}
