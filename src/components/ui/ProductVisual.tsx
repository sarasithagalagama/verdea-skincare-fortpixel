"use client";

import React from "react";
import { Product } from "@/types";

interface ProductVisualProps {
  variant: Product["packagingVariant"];
  name: string;
  size: string;
  view?: "primary" | "hover" | "texture";
  className?: string;
}

const VARIANT_TO_IMAGE: Record<Product["packagingVariant"], string> = {
  "tube-sage": "/images/products/pure-botanical-cleanser/packshot.jpg",
  "dropper-olive": "/images/products/daily-glow-serum/packshot.jpg",
  "jar-sage": "/images/products/cloud-hydration-cream/packshot.jpg",
  "tube-cream": "/images/products/daily-sun-veil/packshot.jpg",
  "dropper-forest": "/images/products/night-renewal-oil/packshot.jpg",
  "box-set": "/images/products/daily-ritual-set/packshot.jpg",
};

export function ProductVisual({
  variant,
  name,
  size,
  view = "primary",
  className = "",
}: ProductVisualProps) {
  const src = VARIANT_TO_IMAGE[variant];

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#F4F3E9] ${className}`}
    >
      <img
        src={src}
        alt={`${name} — ${size}`}
        loading="lazy"
        className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
          view === "hover" ? "scale-105" : view === "texture" ? "scale-110" : "scale-100"
        }`}
      />
    </div>
  );
}
