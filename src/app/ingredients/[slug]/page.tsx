import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { INGREDIENTS, getIngredientBySlug } from "@/data/ingredients";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";

export function generateStaticParams() {
  return INGREDIENTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ingredient = getIngredientBySlug(slug);
  if (!ingredient) return { title: "Ingredient Not Found" };
  return {
    title: ingredient.name,
    description: ingredient.shortSummary,
  };
}

export default async function IngredientDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ingredient = getIngredientBySlug(slug);
  if (!ingredient) notFound();

  const relatedProducts = PRODUCTS.filter((p) =>
    ingredient.productSlugs.includes(p.slug)
  );

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1200px] mx-auto">
        <nav className="text-xs uppercase tracking-[0.16em] text-olive mb-8 flex items-center gap-2">
          <Link href="/ingredients" className="hover:underline underline-offset-4">
            Ingredients
          </Link>
          <span>/</span>
          <span className="text-forest">{ingredient.name}</span>
        </nav>

        <div className="pb-12 border-b border-forest/10 space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            {ingredient.botanicalName} · {ingredient.origin}
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
            {ingredient.name}
          </h1>
          <p className="text-lg text-ink/80 max-w-2xl leading-relaxed">
            {ingredient.shortSummary}
          </p>
        </div>

        <div className="py-12 grid grid-cols-1 md:grid-cols-2 gap-10 border-b border-forest/10">
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-[0.18em] text-olive">
              General Cosmetic Usage
            </h2>
            <p className="text-sm text-ink/80 leading-relaxed">
              {ingredient.cosmeticUsage}
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-[0.18em] text-olive">
              Educational Context
            </h2>
            <p className="text-sm text-ink/80 leading-relaxed">
              {ingredient.educationalNote}
            </p>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="pt-14">
            <h2 className="text-2xl md:text-3xl font-light text-forest mb-8">
              Featured in these VERDÉA concepts
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
