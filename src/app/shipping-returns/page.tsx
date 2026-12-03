import React from "react";

export default function ShippingReturnsPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="pb-8 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Demonstration Policy
          </p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-forest">
            Shipping &amp; Returns
          </h1>
        </div>

        <div className="space-y-6 text-sm text-ink/80 leading-relaxed">
          <p>
            <strong>Concept Store Notice:</strong> VERDÉA — Skin &amp; Nature is
            a fictional portfolio concept. No physical products are stocked,
            shipped, or returned.
          </p>
          <p>
            Within the interactive cart and checkout demonstration, a
            consistent fictional shipping rule is applied: complimentary demo
            shipping on orders over $65 USD, or a $6 USD flat demonstration
            shipping rate below $65 USD.
          </p>
        </div>
      </div>
    </div>
  );
}
