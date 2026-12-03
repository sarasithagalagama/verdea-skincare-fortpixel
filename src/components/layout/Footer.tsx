"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-forest text-cream pt-16 md:pt-24 pb-10 px-5 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-cream/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <BrandMark variant="light" size="xl" />
            <p className="text-cream/80 text-sm leading-relaxed max-w-sm">
              Rooted in nature. Made for you. A contemporary botanical skincare
              concept celebrating thoughtful ingredients, simple daily rituals,
              and a more intentional approach to beauty.
            </p>
            <p className="text-xs text-sage/90 tracking-wide">
              VERDÉA is a fictional skincare e-commerce concept.
            </p>
          </div>

          {/* Shop & Collections */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-sage">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li><Link href="/shop" className="hover:text-cream transition-colors">All Products</Link></li>
              <li><Link href="/collections/morning-ritual" className="hover:text-cream transition-colors">Morning Ritual</Link></li>
              <li><Link href="/collections/evening-ritual" className="hover:text-cream transition-colors">Evening Ritual</Link></li>
              <li><Link href="/collections/everyday-essentials" className="hover:text-cream transition-colors">Everyday Essentials</Link></li>
              <li><Link href="/routine" className="hover:text-cream transition-colors">Routine Finder</Link></li>
            </ul>
          </div>

          {/* Explore */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-sage">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li><Link href="/ingredients" className="hover:text-cream transition-colors">Ingredient Library</Link></li>
              <li><Link href="/about" className="hover:text-cream transition-colors">Our Story</Link></li>
              <li><Link href="/journal" className="hover:text-cream transition-colors">Journal</Link></li>
              <li><Link href="/wishlist" className="hover:text-cream transition-colors">Wishlist</Link></li>
              <li><Link href="/cart" className="hover:text-cream transition-colors">Shopping Bag</Link></li>
            </ul>
          </div>

          {/* Customer Information */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-sage">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li><Link href="/faq" className="hover:text-cream transition-colors">FAQ</Link></li>
              <li><Link href="/shipping-returns" className="hover:text-cream transition-colors">Shipping &amp; Returns</Link></li>
              <li><Link href="/contact" className="hover:text-cream transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-cream transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-cream transition-colors">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/70">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© {new Date().getFullYear()} VERDÉA — Skin &amp; Nature.</span>
            <span>
              Designed &amp; Developed by{" "}
              <a
                href="https://fortpixel.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream underline underline-offset-4 hover:text-sage transition-colors"
              >
                FortPixel
              </a>
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-cream/80 hover:text-cream transition-colors uppercase tracking-[0.15em] text-[11px]"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
