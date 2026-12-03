"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

const CATEGORIES = [
  "All Products",
  "Cleansers",
  "Serums",
  "Moisturizers",
  "Sun Care",
  "Facial Oils",
  "Skincare Sets",
];

const CATEGORY_MAP: Record<string, string> = {
  Cleansers: "Cleanser",
  Serums: "Serum",
  Moisturizers: "Moisturizer",
  "Sun Care": "Sun Care",
  "Facial Oils": "Facial Oil",
  "Skincare Sets": "Skincare Sets",
};

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [selectedRoutine, setSelectedRoutine] = useState("All");
  const [maxPrice, setMaxPrice] = useState(100);
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== "All Products") {
      const mapped = CATEGORY_MAP[selectedCategory] || selectedCategory;
      list = list.filter((p) => p.category === mapped);
    }

    if (selectedRoutine !== "All") {
      list = list.filter(
        (p) => p.routineType === selectedRoutine || p.routineType === "Both"
      );
    }

    list = list.filter((p) => p.price <= maxPrice);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    }

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [selectedCategory, selectedRoutine, maxPrice, sortBy, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== "All Products" ||
    selectedRoutine !== "All" ||
    maxPrice < 100 ||
    searchQuery.trim() !== "";

  const clearFilters = () => {
    setSelectedCategory("All Products");
    setSelectedRoutine("All");
    setMaxPrice(100);
    setSearchQuery("");
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        {/* Page Header */}
        <div className="pb-10 border-b border-forest/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
              VERDÉA Catalogue
            </p>
            <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
              Shop Skincare
            </h1>
            <p className="text-sm text-ink/75 max-w-lg">
              Six thoughtfully imagined botanical concepts designed for simple,
              unhurried daily rituals.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-olive">
            Showing {filteredProducts.length} of {PRODUCTS.length} products
          </p>
        </div>

        {/* Controls Bar */}
        <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-forest/10">
          {/* Category Pills (Desktop) */}
          <div className="hidden lg:flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.14em] transition-colors ${
                  selectedCategory === cat
                    ? "bg-forest text-cream"
                    : "border border-forest/20 text-forest hover:bg-sage/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile Filter Trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-forest/25 text-xs uppercase tracking-[0.14em] text-forest"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>

          {/* Search & Sort */}
          <div className="flex flex-wrap items-center gap-3 ml-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword..."
              aria-label="Filter products by keyword"
              className="px-4 py-2 rounded-full bg-cream border border-forest/20 text-xs text-forest placeholder:text-ink/45 focus:outline-none focus:border-forest"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="px-4 py-2 rounded-full bg-cream border border-forest/20 text-xs text-forest focus:outline-none focus:border-forest"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Secondary Filter Strip (Desktop) */}
        <div className="hidden lg:flex items-center justify-between py-4 text-xs text-ink/75 border-b border-forest/10">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="uppercase tracking-[0.14em] text-olive">Routine:</span>
              {["All", "Morning", "Evening"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSelectedRoutine(r)}
                  className={`px-3 py-1 rounded-full transition-colors ${
                    selectedRoutine === r
                      ? "bg-olive text-cream"
                      : "hover:bg-sage/30"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="price-range" className="uppercase tracking-[0.14em] text-olive">
                Max Price: ${maxPrice}
              </label>
              <input
                id="price-range"
                type="range"
                min={20}
                max={100}
                step={5}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-forest"
              />
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs uppercase tracking-[0.14em] text-forest underline underline-offset-4 hover:opacity-70"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        <div className="pt-12">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center space-y-4">
              <p className="text-xl font-light text-forest">
                No products match your current filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="px-6 py-2.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.15em]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/40 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Products"
        >
          <div className="w-full max-w-xs bg-cream h-full p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-forest/10">
                <h2 className="text-sm uppercase tracking-[0.18em] text-forest font-medium">
                  Filters
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5 text-forest" />
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.16em] text-olive">
                  Category
                </p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs ${
                        selectedCategory === cat
                          ? "bg-forest text-cream"
                          : "border border-forest/20 text-forest"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.16em] text-olive">
                  Routine
                </p>
                <div className="flex gap-2">
                  {["All", "Morning", "Evening"].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setSelectedRoutine(r)}
                      className={`px-3.5 py-1.5 rounded-full text-xs ${
                        selectedRoutine === r
                          ? "bg-olive text-cream"
                          : "border border-forest/20 text-forest"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.16em] text-olive">
                  Max Price: ${maxPrice}
                </p>
                <input
                  type="range"
                  min={20}
                  max={100}
                  step={5}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-forest"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-forest/10 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  clearFilters();
                  setMobileFiltersOpen(false);
                }}
                className="flex-1 py-3 rounded-full border border-forest text-forest text-xs uppercase tracking-[0.15em]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-3 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.15em]"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
