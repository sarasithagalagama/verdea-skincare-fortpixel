import React from "react";

export default function PrivacyPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="pb-8 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Legal &amp; Transparency
          </p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-forest">
            Privacy Policy
          </h1>
        </div>

        <div className="space-y-6 text-sm text-ink/80 leading-relaxed">
          <p>
            VERDÉA — Skin &amp; Nature is a static portfolio demonstration
            hosted at https://verdea.fortpixel.com/.
          </p>
          <p>
            We do not collect, transmit, or store personal information on any
            backend server. Shopping bag and wishlist state are stored locally
            in your browser&apos;s <code>localStorage</code>. Demonstration
            checkout and contact forms validate input client-side only and do
            not persist or transmit personal details.
          </p>
        </div>
      </div>
    </div>
  );
}
