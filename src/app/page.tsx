import React from "react";
import Link from "next/link";
import { Leaf, Droplets, Sparkles, Compass, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { INGREDIENTS } from "@/data/ingredients";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { HomeRitualSection } from "@/components/sections/HomeRitualSection";
import { NewsletterSection } from "@/components/sections/NewsletterSection";

const FEATURED_INGREDIENT_SLUGS = [
  "green-tea",
  "aloe-vera",
  "oat-extract",
  "squalane",
  "rosehip-oil",
  "niacinamide",
];

export default function HomePage() {
  const featuredIngredients = FEATURED_INGREDIENT_SLUGS.map((slug) =>
    INGREDIENTS.find((i) => i.slug === slug)
  ).filter((i): i is NonNullable<typeof i> => Boolean(i));

  return (
    <div className="bg-cream text-ink">
      {/* Section 01 — Immersive Beauty Hero */}
      <section className="relative min-h-[92vh] md:min-h-[94vh] flex items-center bg-forest text-cream overflow-hidden pt-28 pb-20 px-5 md:px-10">
        {/* Atmospheric Botanical Gradient & Soft Organic Layers */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 75% 35%, rgba(120,136,99,0.42) 0%, rgba(75,89,57,0.55) 38%, rgba(35,53,31,0.96) 80%)",
          }}
        />
        {/* Subtle botanical silhouette on the right */}
        <div className="absolute right-[-6%] top-[12%] w-[520px] h-[520px] rounded-full bg-moss/20 blur-3xl pointer-events-none" />
        <div className="absolute right-[8%] bottom-[8%] w-[360px] h-[360px] rounded-full bg-sage/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <p className="text-[11px] uppercase tracking-[0.26em] text-sage">
              VERDÉA — Skin &amp; Nature
            </p>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.75rem)] font-light leading-[1.06] tracking-tight text-cream">
              Healthy-looking skin.
              <br />
              Everyday confidence.
            </h1>
            <p className="text-base md:text-lg text-cream/80 max-w-lg leading-relaxed font-light">
              Thoughtfully imagined skincare, inspired by nature and the beauty of
              everyday rituals.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/shop"
                className="px-7 py-3.5 rounded-full bg-cream text-forest text-xs uppercase tracking-[0.16em] font-medium hover:bg-sage transition-colors"
              >
                Shop the Collection
              </Link>
              <Link
                href="/ingredients"
                className="px-7 py-3.5 rounded-full border border-cream/40 text-cream text-xs uppercase tracking-[0.16em] hover:bg-cream/10 transition-colors"
              >
                Explore Ingredients
              </Link>
            </div>
          </div>

          {/* Right: Editorial Product Composition */}
          <div className="lg:col-span-5 hidden sm:grid grid-cols-2 gap-4">
            <div className="aspect-[3/4] overflow-hidden rounded-sm border border-cream/10">
              <ProductVisual
                variant="dropper-olive"
                name="Daily Glow Serum"
                size="30 ml"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden rounded-sm border border-cream/10 translate-y-8">
              <ProductVisual
                variant="jar-sage"
                name="Cloud Hydration Cream"
                size="50 ml"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 02 — Brand Principles Strip */}
      <section className="bg-olive text-cream py-6 px-5 md:px-10 border-y border-forest/20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Leaf, label: "Botanical Inspiration" },
            { icon: Droplets, label: "Considered Formulations" },
            { icon: Sparkles, label: "Everyday Rituals" },
            { icon: Compass, label: "Thoughtful Design" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 justify-center lg:justify-start">
              <Icon className="w-4 h-4 text-sage shrink-0" strokeWidth={1.5} />
              <span className="text-xs uppercase tracking-[0.16em] text-cream/95">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Section 03 — Featured Collection Campaign */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-cream">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
              The Daily Collection
            </p>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-forest leading-[1.1]">
              Find your everyday glow.
            </h2>
            <p className="text-base text-ink/75 leading-relaxed max-w-md">
              A collection of thoughtfully imagined essentials for simple,
              considered skincare rituals.
            </p>
            <div className="pt-2">
              <Link
                href="/collections/everyday-essentials"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
              >
                <span>Discover the Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-3 gap-4 md:gap-6">
            <div className="aspect-[3/4] overflow-hidden">
              <ProductVisual
                variant="tube-sage"
                name="Pure Botanical Cleanser"
                size="120 ml"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden">
              <ProductVisual
                variant="dropper-olive"
                name="Daily Glow Serum"
                size="30 ml"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden">
              <ProductVisual
                variant="jar-sage"
                name="Cloud Hydration Cream"
                size="50 ml"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 04 — Shop Our Favourites */}
      <section className="py-20 md:py-24 px-5 md:px-10 border-t border-forest/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
                The Collection
              </p>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-forest">
                Your new daily essentials.
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-forest hover:opacity-70 transition-opacity"
            >
              <span>View All Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 05 — Ingredient Storytelling */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-cream border-t border-forest/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
                Ingredient Library
              </p>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-forest">
                Inspired by the power of nature.
              </h2>
              <p className="text-sm text-ink/75 leading-relaxed">
                We pair botanical inspirations with familiar cosmetic humectants
                and emollients — explained clearly without exaggerated claims.
              </p>
            </div>
            <Link
              href="/ingredients"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-forest text-forest text-xs uppercase tracking-[0.16em] hover:bg-forest hover:text-cream transition-colors self-start"
            >
              <span>Explore All Ingredients</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredIngredients.map((ingredient) => (
              <Link
                key={ingredient.slug}
                href={`/ingredients/${ingredient.slug}`}
                className="group p-7 bg-[#ECEAE0]/70 hover:bg-sage/30 border border-forest/10 transition-colors flex flex-col justify-between space-y-6"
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
                  <h3 className="text-2xl font-light text-forest group-hover:underline underline-offset-4">
                    {ingredient.name}
                  </h3>
                  <p className="text-sm text-ink/75 leading-relaxed">
                    {ingredient.shortSummary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-forest">
                  Read Note <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 06 — The Daily Ritual */}
      <HomeRitualSection />

      {/* Section 07 — Brand Philosophy */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-forest text-cream">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-sage">
              Our Philosophy
            </p>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-cream leading-[1.1]">
              Beauty with intention.
            </h2>
            <p className="text-base text-cream/80 leading-relaxed">
              A quieter approach to skincare, inspired by the natural world and
              the rituals that shape our everyday lives.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream text-forest text-xs uppercase tracking-[0.16em] hover:bg-sage transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                title: "Botanical Inspiration",
                desc: "Rooted in plant-derived textures and calm natural tones.",
              },
              {
                title: "Thoughtful Packaging",
                desc: "Restrained silhouettes in frosted glass and matte sage.",
              },
              {
                title: "Everyday Mindfulness",
                desc: "Designed to turn five daily minutes into a quiet pause.",
              },
            ].map((panel) => (
              <div
                key={panel.title}
                className="p-6 rounded-sm bg-olive/35 border border-cream/15 flex flex-col justify-between min-h-[220px]"
              >
                <span className="w-8 h-[1px] bg-sage/70" />
                <div className="space-y-2 pt-8">
                  <h3 className="text-lg font-light text-cream">{panel.title}</h3>
                  <p className="text-xs text-cream/75 leading-relaxed">
                    {panel.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 08 — Routine Finder Preview */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-cream">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[4/3] bg-sage/30 border border-forest/10 flex items-center justify-center p-10">
            <div className="text-center space-y-4 max-w-sm">
              <p className="font-serif italic text-3xl text-forest">
                &ldquo;A ritual that feels unhurried, personal, and calm.&rdquo;
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-olive">
                Interactive Preference Guide
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 space-y-6 lg:pl-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
              Routine Finder
            </p>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-forest leading-[1.1]">
              Find a ritual that feels like you.
            </h2>
            <p className="text-base text-ink/75 leading-relaxed max-w-md">
              Answer five quick questions about your preferred textures, routine
              length, and budget to explore an illustrative VERDÉA pairing.
            </p>
            <Link
              href="/routine"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
            >
              <span>Find Your Routine</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 09 — Journal Preview */}
      <section className="py-20 md:py-24 px-5 md:px-10 border-t border-forest/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
                The Journal
              </p>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight text-forest">
                Notes on skin, nature and living well.
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-forest hover:opacity-70 transition-opacity"
            >
              <span>Read All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {JOURNAL_ARTICLES.slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/journal/${article.slug}`}
                className="group flex flex-col justify-between p-7 bg-[#ECEAE0]/60 border border-forest/10 hover:bg-sage/25 transition-colors space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-olive">
                    <span>{article.category}</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="text-xl font-light text-forest group-hover:underline underline-offset-4">
                    {article.title}
                  </h3>
                  <p className="text-sm text-ink/75 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-forest">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10 — Newsletter */}
      <NewsletterSection />
    </div>
  );
}
