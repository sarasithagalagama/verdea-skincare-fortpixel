"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { Product } from "@/types";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [mounted, setMounted] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id));

  useEffect(() => {
    setMounted(true);
  }, []);

  const saved = mounted && isWishlisted;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECEAE0]">
        <Link
          href={`/shop/${product.slug}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-forest"
          aria-label={`View ${product.name}`}
        >
          {/* Primary view */}
          <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0">
            <ProductVisual
              variant={product.packagingVariant}
              name={product.name}
              size={product.size}
              view="primary"
            />
          </div>
          {/* Secondary hover view */}
          <div className="absolute inset-0 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.03]">
            <ProductVisual
              variant={product.packagingVariant}
              name={product.name}
              size={product.size}
              view="hover"
            />
          </div>
        </Link>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-cream/85 backdrop-blur-xs flex items-center justify-center text-forest hover:bg-cream transition-colors"
        >
          <Heart
            className="w-4 h-4"
            strokeWidth={1.5}
            fill={saved ? "#23351F" : "none"}
          />
        </button>

        {/* Quick Add Button */}
        <button
          type="button"
          onClick={() => addItem(product, 1)}
          className="absolute bottom-3.5 inset-x-3.5 z-10 py-2.5 px-4 rounded-full bg-forest/95 text-cream text-[11px] uppercase tracking-[0.16em] flex items-center justify-center gap-1.5 opacity-95 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-300 hover:bg-olive focus-visible:opacity-100"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Quick Add — ${product.price}</span>
        </button>
      </div>

      {/* Product Info */}
      <div className="pt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-olive">
            {product.category}
          </p>
          <Link
            href={`/shop/${product.slug}`}
            className="block mt-1 text-base font-medium text-forest hover:underline underline-offset-4"
          >
            {product.name}
          </Link>
          <p className="text-xs text-ink/60 mt-0.5">{product.size}</p>
        </div>
        <span className="text-sm font-medium text-forest tabular-nums pt-5">
          ${product.price}
        </span>
      </div>
    </article>
  );
}
