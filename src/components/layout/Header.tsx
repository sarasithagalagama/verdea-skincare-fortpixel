"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { useCartStore, calculateCartTotals } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

interface HeaderProps {
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/about", label: "Our Story" },
  { href: "/journal", label: "Journal" },
];

export function Header({ onOpenSearch }: HeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const items = useCartStore((s) => s.items);
  const openCart = useCartStore((s) => s.openCart);
  const wishlistIds = useWishlistStore((s) => s.productIds);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const { itemCount } = calculateCartTotals(items);
  const wishlistCount = wishlistIds.length;
  const transparentMode = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          transparentMode
            ? "bg-transparent text-cream"
            : "bg-cream/95 backdrop-blur-sm text-forest border-b border-forest/10"
        }`}
      >
        {/* Announcement Bar */}
        <div
          className={`text-center text-[11px] tracking-[0.18em] uppercase py-2 px-4 transition-colors duration-300 ${
            transparentMode
              ? "bg-forest/40 text-cream/90 border-b border-cream/10"
              : "bg-forest text-cream"
          }`}
        >
          Discover the art of everyday skincare.
        </div>

        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Left: Wordmark */}
          <Link
            href="/"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            aria-label="VERDÉA Home"
          >
            <BrandMark variant={transparentMode ? "light" : "dark"} size="md" />
          </Link>

          {/* Centre: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] tracking-[0.12em] uppercase transition-opacity hover:opacity-70 ${
                    active ? "underline underline-offset-8 decoration-1" : ""
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-4 md:gap-5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="p-1.5 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              aria-label="Search products and ingredients"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <Link
              href="/wishlist"
              className="relative p-1.5 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              aria-label={`Wishlist (${mounted ? wishlistCount : 0} items)`}
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {mounted && wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-olive text-cream text-[10px] flex items-center justify-center font-medium">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="relative p-1.5 flex items-center gap-1.5 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              aria-label={`Shopping bag (${mounted ? itemCount : 0} items)`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              <span className="text-xs font-medium tabular-nums">
                {mounted ? itemCount : 0}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-forest text-cream flex flex-col justify-between p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between">
            <BrandMark variant="light" size="md" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2 text-cream hover:opacity-75"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="my-10 flex flex-col gap-5" aria-label="Mobile Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-3xl font-light tracking-tight text-cream hover:text-sage transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/routine"
              className="text-3xl font-light tracking-tight text-sage hover:text-cream transition-colors flex items-center gap-2"
            >
              Routine Finder <ArrowUpRight className="w-5 h-5" />
            </Link>
          </nav>

          <div className="border-t border-cream/15 pt-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-sage">
              Categories
            </p>
            <div className="flex flex-wrap gap-2">
              {["Cleansers", "Serums", "Moisturizers", "Sun Care", "Facial Oils", "Skincare Sets"].map(
                (cat) => (
                  <Link
                    key={cat}
                    href={`/shop?category=${encodeURIComponent(cat)}`}
                    className="px-3.5 py-1.5 rounded-full border border-cream/25 text-xs text-cream/90 hover:bg-cream hover:text-forest transition-colors"
                  >
                    {cat}
                  </Link>
                )
              )}
            </div>
            <div className="flex items-center gap-6 pt-4 text-sm text-cream/80">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className="flex items-center gap-2"
              >
                <Search className="w-4 h-4" /> Search
              </button>
              <Link href="/wishlist" className="flex items-center gap-2">
                <Heart className="w-4 h-4" /> Wishlist ({mounted ? wishlistCount : 0})
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openCart();
                }}
                className="flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" /> Bag ({mounted ? itemCount : 0})
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
