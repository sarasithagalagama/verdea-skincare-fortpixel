import React from "react";

export default function TermsPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="pb-8 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Legal &amp; Transparency
          </p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-forest">
            Terms of Use
          </h1>
        </div>

        <div className="space-y-6 text-sm text-ink/80 leading-relaxed">
          <p>
            This website is a self-initiated portfolio concept designed and
            developed by FortPixel. All products, prices, routines, and brand
            materials are fictional and provided solely for design and
            development demonstration.
          </p>
          <p>
            Nothing on this website constitutes medical, dermatological, or
            professional skincare advice.
          </p>
        </div>
      </div>
    </div>
  );
}
