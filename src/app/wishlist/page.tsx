"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useCartStore } from "@/store/useCartStore";
import { ProductVisual } from "@/components/ui/ProductVisual";

export default function WishlistPage() {
  const [mounted, setMounted] = useState(false);
  const productIds = useWishlistStore((s) => s.productIds);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    setMounted(true);
  }, []);

  const savedProducts = mounted
    ? PRODUCTS.filter((p) => productIds.includes(p.id))
    : [];

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-10 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Saved Collection
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
            Your Wishlist
          </h1>
          <p className="text-sm text-ink/70">
            Saved locally in your browser — no account required.
          </p>
        </div>

        {savedProducts.length === 0 ? (
          <div className="py-24 text-center space-y-5">
            <Heart className="w-10 h-10 text-moss/60 mx-auto" strokeWidth={1.25} />
            <div className="space-y-2">
              <p className="text-xl font-light text-forest">
                Your wishlist is currently empty.
              </p>
              <p className="text-sm text-ink/65">
                Save your favourite botanical concepts as you explore.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-block px-7 py-3 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
            >
              Explore Shop
            </Link>
          </div>
        ) : (
          <div className="pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedProducts.map((product) => (
              <div
                key={product.id}
                className="border border-forest/10 bg-[#ECEAE0]/40 p-5 flex flex-col justify-between space-y-4"
              >
                <Link href={`/shop/${product.slug}`} className="aspect-[4/5] block overflow-hidden">
                  <ProductVisual
                    variant={product.packagingVariant}
                    name={product.name}
                    size={product.size}
                  />
                </Link>
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-olive">
                    {product.category} · {product.size}
                  </p>
                  <div className="flex justify-between items-center">
                    <Link
                      href={`/shop/${product.slug}`}
                      className="text-base font-medium text-forest hover:underline underline-offset-4"
                    >
                      {product.name}
                    </Link>
                    <span className="text-sm font-medium text-forest">
                      ${product.price}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => addItem(product, 1)}
                    className="flex-1 py-2.5 px-4 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 hover:bg-olive transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="p-2.5 rounded-full border border-forest/20 text-forest hover:bg-sage/30 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
