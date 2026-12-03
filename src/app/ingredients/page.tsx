import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INGREDIENTS } from "@/data/ingredients";

export default function IngredientsPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-12 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Educational Library
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
            Ingredient Library
          </h1>
          <p className="text-sm text-ink/75 max-w-xl leading-relaxed">
            An honest, educational look at the botanical extracts, humectants,
            and emollients that inspire the VERDÉA concept collection.
          </p>
        </div>

        <div className="pt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INGREDIENTS.map((ingredient) => (
            <Link
              key={ingredient.slug}
              href={`/ingredients/${ingredient.slug}`}
              className="group p-7 bg-[#ECEAE0]/60 border border-forest/10 hover:bg-sage/25 transition-colors flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-olive">
                    {ingredient.botanicalName}
                  </span>
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: ingredient.tone }}
                  />
                </div>
                <h2 className="text-2xl font-light text-forest group-hover:underline underline-offset-4">
                  {ingredient.name}
                </h2>
                <p className="text-sm text-ink/75 leading-relaxed">
                  {ingredient.shortSummary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-forest">
                Explore Note <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
