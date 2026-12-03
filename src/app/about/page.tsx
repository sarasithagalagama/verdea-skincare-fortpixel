import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1200px] mx-auto space-y-20">
        <div className="pb-12 border-b border-forest/10 space-y-5 max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Our Story
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest leading-[1.08]">
            A more considered kind of beauty.
          </h1>
          <p className="text-lg text-ink/80 leading-relaxed">
            VERDÉA — Skin &amp; Nature is a contemporary botanical skincare
            concept celebrating thoughtful ingredients, simple daily rituals, and
            a calmer approach to everyday care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-4">
            <h2 className="text-2xl font-light text-forest">
              Rooted in nature. Made for you.
            </h2>
            <p className="text-sm text-ink/80 leading-relaxed">
              Designed and developed by FortPixel as a self-initiated portfolio
              concept, VERDÉA explores what a modern luxury skincare flagship can
              feel like when stripped of noise, exaggerated claims, and visual
              clutter.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-light text-forest">
              Everyday rituals, naturally considered.
            </h2>
            <p className="text-sm text-ink/80 leading-relaxed">
              From soft sage tubes to deep olive glass dropper bottles, every
              packaging silhouette and editorial page is crafted to evoke quiet
              sunlight, natural stone, and unhurried morning and evening routines.
            </p>
          </div>
        </div>

        <div className="p-10 bg-forest text-cream flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-light">Have a question about the concept?</h2>
            <p className="text-sm text-cream/75">
              Explore our demonstration contact page or browse the collection.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-cream text-forest text-xs uppercase tracking-[0.16em] hover:bg-sage transition-colors shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
