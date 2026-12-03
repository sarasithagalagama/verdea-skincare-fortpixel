import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="pt-36 pb-24 px-5 md:px-10 bg-cream min-h-[80vh] flex items-center justify-center text-center">
      <div className="max-w-md space-y-6">
        <p className="text-[11px] uppercase tracking-[0.24em] text-olive">
          404 — Page Not Found
        </p>
        <h1 className="text-4xl md:text-5xl font-light text-forest">
          This page has wandered off the path.
        </h1>
        <p className="text-sm text-ink/75">
          Return to the VERDÉA homepage or explore our skincare collection.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Link
            href="/"
            className="px-7 py-3 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
          >
            Back Home
          </Link>
          <Link
            href="/shop"
            className="px-7 py-3 rounded-full border border-forest text-forest text-xs uppercase tracking-[0.16em] hover:bg-sage/25 transition-colors"
          >
            Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
