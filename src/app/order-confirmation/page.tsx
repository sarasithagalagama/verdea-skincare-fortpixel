"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref") || "VRD-DEMO";

  return (
    <div className="max-w-xl mx-auto text-center space-y-6 p-8 md:p-12 bg-sage/20 border border-forest/10">
      <CheckCircle2 className="w-10 h-10 text-forest mx-auto" strokeWidth={1.5} />
      <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
        Demo Order Reference: {ref}
      </p>
      <h1 className="text-3xl md:text-4xl font-light text-forest">
        Thank you for exploring VERDÉA.
      </h1>
      <p className="text-sm text-ink/80 leading-relaxed">
        This is a demonstration confirmation only. No payment was collected,
        no personal information was stored, and no actual order was placed.
      </p>
      <div className="pt-4">
        <Link
          href="/shop"
          className="inline-block px-7 py-3 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <div className="pt-36 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <Suspense fallback={<div className="text-center text-sm text-olive">Loading...</div>}>
        <ConfirmationContent />
      </Suspense>
    </div>
  );
}
