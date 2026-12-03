"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductVisual } from "@/components/ui/ProductVisual";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q))
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-[2px] flex items-start justify-center pt-16 md:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search VERDÉA"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-cream text-ink border border-forest/15 shadow-2xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 pb-4 border-b border-forest/15">
          <Search className="w-5 h-5 text-forest/70 shrink-0" strokeWidth={1.5} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cleansers, serums, green tea, squalane..."
            autoFocus
            className="w-full bg-transparent text-base md:text-lg text-forest placeholder:text-ink/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-ink/60 hover:text-forest"
            aria-label="Close search"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-olive mb-4">
            {query.trim() ? `Results (${results.length})` : "Suggested Essentials"}
          </p>

          {results.length === 0 ? (
            <p className="text-sm text-ink/65 py-6">
              No products matched &ldquo;{query}&rdquo;. Try searching for{" "}
              <span className="text-forest font-medium">cleanser</span>,{" "}
              <span className="text-forest font-medium">niacinamide</span>, or{" "}
              <span className="text-forest font-medium">squalane</span>.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/shop/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-4 p-2.5 hover:bg-sage/20 transition-colors group"
                >
                  <div className="w-16 h-20 shrink-0 bg-[#ECEAE0]">
                    <ProductVisual
                      variant={product.packagingVariant}
                      name={product.name}
                      size={product.size}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-forest truncate group-hover:underline underline-offset-4">
                      {product.name}
                    </p>
                    <p className="text-xs text-ink/60">
                      {product.category} · {product.size}
                    </p>
                    <p className="text-xs font-medium text-forest mt-1">
                      ${product.price}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-forest/40 group-hover:text-forest transition-colors" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
