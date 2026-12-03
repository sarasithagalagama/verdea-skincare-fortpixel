"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { useCartStore } from "@/store/useCartStore";
import { ArrowRight, ShoppingBag } from "lucide-react";

const MORNING_SLUGS = [
  "pure-botanical-cleanser",
  "daily-glow-serum",
  "cloud-hydration-cream",
  "daily-sun-veil",
];

const EVENING_SLUGS = [
  "pure-botanical-cleanser",
  "daily-glow-serum",
  "cloud-hydration-cream",
  "night-renewal-oil",
];

export function HomeRitualSection() {
  const [tab, setTab] = useState<"morning" | "evening">("morning");
  const addItem = useCartStore((s) => s.addItem);

  const slugs = tab === "morning" ? MORNING_SLUGS : EVENING_SLUGS;
  const ritualProducts = slugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleAddCollection = () => {
    ritualProducts.forEach((p) => addItem(p, 1));
  };

  return (
    <section className="py-20 md:py-28 px-5 md:px-10 bg-sage/25 border-y border-forest/10">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
              The Daily Ritual
            </p>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-forest">
              Make time for yourself.
            </h2>
          </div>

          {/* Selectable Routine Tabs */}
          <div
            className="inline-flex p-1 rounded-full bg-cream border border-forest/15 self-start"
            role="tablist"
            aria-label="Daily ritual selection"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "morning"}
              onClick={() => setTab("morning")}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-colors ${
                tab === "morning"
                  ? "bg-forest text-cream"
                  : "text-forest/75 hover:text-forest"
              }`}
            >
              Morning Ritual
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "evening"}
              onClick={() => setTab("evening")}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-colors ${
                tab === "evening"
                  ? "bg-forest text-cream"
                  : "text-forest/75 hover:text-forest"
              }`}
            >
              Evening Ritual
            </button>
          </div>
        </div>

        {/* Lifestyle Campaign Banner */}
        <div className="mb-10 aspect-[16/7] w-full overflow-hidden bg-[#ECEAE0]">
          <img
            src={
              tab === "morning"
                ? "/images/rituals/morning-ritual.jpg"
                : "/images/rituals/evening-ritual.jpg"
            }
            alt={
              tab === "morning"
                ? "VERDÉA Morning Ritual skincare products in soft morning sunlight"
                : "VERDÉA Evening Ritual skincare products in warm dusk lighting"
            }
            className="w-full h-full object-cover transition-opacity duration-500"
          />
        </div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {ritualProducts.map((product, index) => (
            <div key={`${tab}-${product.id}`} className="flex flex-col">
              <Link
                href={`/shop/${product.slug}`}
                className="aspect-[4/5] bg-[#ECEAE0] overflow-hidden group block"
              >
                <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                  <ProductVisual
                    variant={product.packagingVariant}
                    name={product.name}
                    size={product.size}
                  />
                </div>
              </Link>
              <div className="pt-4 space-y-1">
                <p className="text-[11px] uppercase tracking-[0.18em] text-olive">
                  0{index + 1} —{" "}
                  {index === 0
                    ? "Cleanse"
                    : index === 1
                    ? "Apply Serum"
                    : index === 2
                    ? "Moisturize"
                    : tab === "morning"
                    ? "Sun Care"
                    : "Facial Oil"}
                </p>
                <Link
                  href={`/shop/${product.slug}`}
                  className="block text-base font-medium text-forest hover:underline underline-offset-4"
                >
                  {product.name}
                </Link>
                <p className="text-xs text-ink/65">
                  {product.size} · ${product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-forest/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-ink/65 max-w-xl">
            Illustrative concept routine only — not personalized medical or dermatological advice.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleAddCollection}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>
                Add {tab === "morning" ? "Morning" : "Evening"} Ritual to Bag
              </span>
            </button>
            <Link
              href={`/collections/${tab === "morning" ? "morning-ritual" : "evening-ritual"}`}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-forest hover:opacity-75 transition-opacity"
            >
              <span>View Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
