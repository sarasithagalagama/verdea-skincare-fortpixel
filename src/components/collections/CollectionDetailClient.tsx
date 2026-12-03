"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Collection, Product } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { useCartStore } from "@/store/useCartStore";

export function CollectionDetailClient({
  collection,
  products,
}: {
  collection: Collection;
  products: Product[];
}) {
  const addItem = useCartStore((s) => s.addItem);
  const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

  const handleAddAll = () => {
    products.forEach((p) => addItem(p, 1));
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        <nav className="text-xs uppercase tracking-[0.16em] text-olive mb-8 flex items-center gap-2">
          <Link href="/collections" className="hover:underline underline-offset-4">
            Collections
          </Link>
          <span>/</span>
          <span className="text-forest">{collection.name}</span>
        </nav>

        <div className="pb-14 border-b border-forest/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
              VERDÉA Collection
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
              {collection.name}
            </h1>
            <p className="text-base text-ink/80 leading-relaxed max-w-xl">
              {collection.editorialIntro}
            </p>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <button
              type="button"
              onClick={handleAddAll}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add Collection to Bag — ${totalPrice}</span>
            </button>
          </div>
        </div>

        <div className="pt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
