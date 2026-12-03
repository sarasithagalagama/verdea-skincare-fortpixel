"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import {
  useCartStore,
  calculateCartTotals,
} from "@/store/useCartStore";
import { ProductVisual } from "@/components/ui/ProductVisual";

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const { subtotal, shipping, total, itemCount } = calculateCartTotals(items);

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-10 border-b border-forest/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
              Your Selection
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
              Shopping Bag ({itemCount})
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.15em] text-ink/60 hover:text-forest underline underline-offset-4"
            >
              Clear Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center space-y-5">
            <ShoppingBag className="w-10 h-10 text-moss/60 mx-auto" strokeWidth={1.25} />
            <div className="space-y-2">
              <p className="text-xl font-light text-forest">
                Your shopping bag is empty.
              </p>
              <p className="text-sm text-ink/65">
                Discover our botanical skincare concepts to begin.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-block px-7 py-3 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
            >
              Shop Collection
            </Link>
          </div>
        ) : (
          <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 divide-y divide-forest/10">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="py-6 flex gap-6">
                  <Link
                    href={`/shop/${product.slug}`}
                    className="w-24 h-32 shrink-0 bg-[#ECEAE0]"
                  >
                    <ProductVisual
                      variant={product.packagingVariant}
                      name={product.name}
                      size={product.size}
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between gap-4">
                      <div>
                        <Link
                          href={`/shop/${product.slug}`}
                          className="text-lg font-medium text-forest hover:underline underline-offset-4"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-ink/60 mt-1">
                          {product.category} · {product.size}
                        </p>
                      </div>
                      <span className="text-base font-medium text-forest tabular-nums">
                        ${(product.price * quantity).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <div className="inline-flex items-center border border-forest/20 rounded-full">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-2 text-forest hover:bg-sage/30 rounded-l-full"
                          aria-label={`Decrease quantity of ${product.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 text-xs font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-2 text-forest hover:bg-sage/30 rounded-r-full"
                          aria-label={`Increase quantity of ${product.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="inline-flex items-center gap-1.5 text-xs text-ink/60 hover:text-forest"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="p-8 bg-sage/20 border border-forest/10 space-y-6">
                <h2 className="text-sm uppercase tracking-[0.18em] font-medium text-forest">
                  Order Summary
                </h2>
                <div className="space-y-3 text-sm">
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
                  <div className="flex justify-between font-medium text-forest pt-3 border-t border-forest/10 text-base">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">${total.toFixed(2)} USD</span>
                  </div>
                </div>
                <p className="text-xs text-ink/65 leading-relaxed">
                  Demonstration store only. No real payment is processed and no
                  actual order will be dispatched.
                </p>
                <Link
                  href="/checkout"
                  className="w-full py-3.5 px-6 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Proceed to Demo Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
