import React from "react";

const FAQS = [
  {
    q: "Is VERDÉA a real skincare brand?",
    a: "No. VERDÉA — Skin & Nature is a self-initiated fictional skincare e-commerce concept designed and developed by FortPixel to demonstrate luxury e-commerce design and engineering.",
  },
  {
    q: "Can I place a real order or purchase products?",
    a: "No. The shopping bag, wishlist, and checkout flows are interactive demonstrations only. No payment card information is collected and no orders are fulfilled.",
  },
  {
    q: "Are the products dermatologist-tested or clinically validated?",
    a: "No. All product descriptions, packaging concepts, and routines are illustrative creative concepts. No medical, clinical, or regulatory claims are made.",
  },
  {
    q: "How is my cart or wishlist saved?",
    a: "Your shopping bag and wishlist are stored locally in your browser's localStorage so they persist across page refreshes without requiring an account.",
  },
];

export default function FaqPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="pb-10 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Information
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="divide-y divide-forest/10">
          {FAQS.map((item) => (
            <div key={item.q} className="py-8 space-y-2.5">
              <h2 className="text-lg font-medium text-forest">{item.q}</h2>
              <p className="text-sm text-ink/80 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
