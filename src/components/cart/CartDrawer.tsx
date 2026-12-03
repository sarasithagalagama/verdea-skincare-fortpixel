"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import {
  useCartStore,
  calculateCartTotals,
  DEMO_FREE_SHIPPING_THRESHOLD,
} from "@/store/useCartStore";
import { ProductVisual } from "@/components/ui/ProductVisual";

export function CartDrawer() {
  const [mounted, setMounted] = useState(false);
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  const { subtotal, itemCount, shipping, total, remainingForFreeShipping } =
    calculateCartTotals(items);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-cream text-ink h-full flex flex-col shadow-2xl border-l border-forest/10">
        {/* Header */}
        <div className="px-6 py-5 border-b border-forest/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-forest" strokeWidth={1.5} />
            <h2 className="text-sm uppercase tracking-[0.18em] font-medium text-forest">
              Shopping Bag ({itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1.5 text-ink/70 hover:text-forest transition-colors"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Free shipping progress */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-sage/25 border-b border-forest/10 text-xs text-forest">
            {remainingForFreeShipping > 0 ? (
              <p>
                Add <span className="font-medium">${remainingForFreeShipping.toFixed(2)}</span>{" "}
                more for complimentary demo shipping (orders over ${DEMO_FREE_SHIPPING_THRESHOLD}).
              </p>
            ) : (
              <p className="font-medium">
                You qualify for complimentary demonstration shipping.
              </p>
            )}
            <div className="mt-2 h-1 w-full bg-forest/10 overflow-hidden rounded-full">
              <div
                className="h-full bg-forest transition-all duration-300"
                style={{
                  width: `${Math.min(100, (subtotal / DEMO_FREE_SHIPPING_THRESHOLD) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <ShoppingBag className="w-10 h-10 text-moss/60" strokeWidth={1.25} />
              <div className="space-y-1">
                <p className="text-base font-medium text-forest">Your bag is empty</p>
                <p className="text-sm text-ink/65 max-w-xs">
                  Explore our botanical skincare concepts and build your daily ritual.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={closeCart}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
              >
                Shop Collection
              </Link>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex gap-4 pb-6 border-b border-forest/10 last:border-b-0"
              >
                <Link
                  href={`/shop/${product.slug}`}
                  onClick={closeCart}
                  className="w-20 h-24 shrink-0 overflow-hidden bg-[#ECEAE0]"
                >
                  <ProductVisual
                    variant={product.packagingVariant}
                    name={product.name}
                    size={product.size}
                  />
                </Link>

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/${product.slug}`}
                        onClick={closeCart}
                        className="text-sm font-medium text-forest hover:underline underline-offset-4"
                      >
                        {product.name}
                      </Link>
                      <span className="text-sm font-medium text-forest tabular-nums">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-ink/60 mt-0.5">
                      {product.category} · {product.size}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-forest/20 rounded-full">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-1.5 text-forest hover:bg-sage/30 rounded-l-full transition-colors"
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-1.5 text-forest hover:bg-sage/30 rounded-r-full transition-colors"
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="text-xs text-ink/50 hover:text-forest inline-flex items-center gap-1 transition-colors"
                      aria-label={`Remove ${product.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-forest/10 bg-cream space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-ink/75">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-ink/75">
                <span>Demo Shipping</span>
                <span className="tabular-nums">
                  {shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between font-medium text-forest pt-2 border-t border-forest/10">
                <span>Estimated Total</span>
                <span className="tabular-nums">${total.toFixed(2)} USD</span>
              </div>
            </div>

            <p className="text-[11px] text-ink/60">
              Demonstration store: prices and shipping are illustrative only.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeCart}
                className="py-3 px-4 rounded-full border border-forest text-forest text-center text-xs uppercase tracking-[0.15em] hover:bg-forest/5 transition-colors"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="py-3 px-4 rounded-full bg-forest text-cream text-center text-xs uppercase tracking-[0.15em] hover:bg-olive transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
