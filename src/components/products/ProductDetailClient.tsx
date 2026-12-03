"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Minus, Plus, ChevronDown, ArrowRight } from "lucide-react";
import { Product } from "@/types";
import { PRODUCTS } from "@/data/products";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { ProductCard } from "@/components/products/ProductCard";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

export function ProductDetailClient({ product }: { product: Product }) {
  const [selectedView, setSelectedView] = useState<"primary" | "hover" | "texture">("primary");
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("about");
  const [mounted, setMounted] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const addRecentlyViewed = useCartStore((s) => s.addRecentlyViewed);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id));

  useEffect(() => {
    setMounted(true);
    addRecentlyViewed(product.slug);
  }, [product.slug, addRecentlyViewed]);

  const saved = mounted && isWishlisted;
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  const accordions = [
    { id: "about", title: "About the Product", content: product.details.about },
    {
      id: "ingredients",
      title: "Concept Ingredients",
      content: product.details.conceptIngredients,
    },
    {
      id: "routine",
      title: "How It Fits Into Your Routine",
      content: product.details.routineFit,
    },
    { id: "packaging", title: "Packaging", content: product.details.packagingInfo },
    {
      id: "delivery",
      title: "Delivery Information",
      content: product.details.deliveryInfo,
    },
  ];

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream">
      <div className="max-w-[1440px] mx-auto">
        {/* Breadcrumb */}
        <nav className="text-xs uppercase tracking-[0.16em] text-olive mb-8 flex items-center gap-2">
          <Link href="/shop" className="hover:underline underline-offset-4">
            Shop
          </Link>
          <span>/</span>
          <span className="text-forest">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/5] w-full bg-[#ECEAE0] overflow-hidden">
              <ProductVisual
                variant={product.packagingVariant}
                name={product.name}
                size={product.size}
                view={selectedView}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {(["primary", "hover", "texture"] as const).map((view, idx) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => setSelectedView(view)}
                  className={`aspect-square overflow-hidden border transition-colors ${
                    selectedView === view
                      ? "border-forest"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                  aria-label={`View ${idx + 1} of ${product.name}`}
                >
                  <ProductVisual
                    variant={product.packagingVariant}
                    name={product.name}
                    size={product.size}
                    view={view}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 border-b border-forest/10 pb-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-olive">
                {product.category} · {product.size}
              </p>
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-3xl md:text-4xl font-light tracking-tight text-forest">
                  {product.name}
                </h1>
                <span className="text-2xl font-light text-forest tabular-nums">
                  ${product.price}
                </span>
              </div>
              <p className="text-sm text-ink/80 leading-relaxed pt-2">
                {product.description}
              </p>
            </div>

            {/* Concept Ingredients Pills */}
            <div className="space-y-2.5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-olive">
                Key Concept Ingredients
              </p>
              <div className="flex flex-wrap gap-2">
                {product.ingredients.map((ing, i) => (
                  <Link
                    key={ing}
                    href={`/ingredients/${product.ingredientSlugs[i] || ""}`}
                    className="px-3.5 py-1.5 rounded-full bg-sage/30 text-forest text-xs hover:bg-sage/50 transition-colors"
                  >
                    {ing}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-forest/25 rounded-full h-12 px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-forest hover:opacity-70"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                  className="p-2 text-forest hover:opacity-70"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addItem(product, quantity)}
                className="flex-1 h-12 px-8 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
              >
                Add to Bag — ${(product.price * quantity).toFixed(2)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                className="w-12 h-12 rounded-full border border-forest/25 flex items-center justify-center text-forest hover:bg-sage/30 transition-colors"
              >
                <Heart
                  className="w-4 h-4"
                  strokeWidth={1.5}
                  fill={saved ? "#23351F" : "none"}
                />
              </button>
            </div>

            {/* Concept Disclosure */}
            <div className="p-4 bg-sage/20 border border-forest/10 text-xs text-ink/75 leading-relaxed">
              <strong>Concept Product Disclosure:</strong> {product.name} is a
              fictional skincare concept created for the VERDÉA portfolio
              demonstration. No clinical efficacy or regulatory claims are made.
            </div>

            {/* Accordions */}
            <div className="border-t border-forest/10 divide-y divide-forest/10">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                      className="w-full flex items-center justify-between text-left text-sm font-medium text-forest"
                      aria-expanded={isOpen}
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-ink/75 leading-relaxed">
                        {acc.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 pt-16 border-t border-forest/10">
          <div className="flex items-end justify-between mb-10">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.2em] text-olive">
                Complete the Ritual
              </p>
              <h2 className="text-2xl md:text-4xl font-light text-forest">
                Pair with these essentials
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-forest"
            >
              <span>All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
