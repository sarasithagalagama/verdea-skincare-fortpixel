import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { ProductVisual } from "@/components/ui/ProductVisual";

export default function CollectionsPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-12 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Curated Edits
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
            Collections
          </h1>
          <p className="text-sm text-ink/75 max-w-lg">
            Thoughtfully paired skincare rituals for morning clarity, evening
            restoration, and everyday simplicity.
          </p>
        </div>

        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          {COLLECTIONS.map((collection) => {
            const firstProduct = PRODUCTS.find(
              (p) => p.slug === collection.productSlugs[0]
            );
            return (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="group block border border-forest/10 bg-[#ECEAE0]/50 hover:bg-sage/20 transition-colors"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEAE0]">
                  {firstProduct && (
                    <div className="w-full h-full transition-transform duration-700 group-hover:scale-[1.03]">
                      <ProductVisual
                        variant={firstProduct.packagingVariant}
                        name={collection.name}
                        size={`${collection.productSlugs.length} Products`}
                      />
                    </div>
                  )}
                </div>
                <div className="p-8 space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-olive">
                    {collection.productSlugs.length} Essentials
                  </p>
                  <h2 className="text-2xl md:text-3xl font-light text-forest group-hover:underline underline-offset-4">
                    {collection.name}
                  </h2>
                  <p className="text-sm text-ink/75 leading-relaxed">
                    {collection.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 pt-2 text-xs uppercase tracking-[0.16em] text-forest">
                    Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
