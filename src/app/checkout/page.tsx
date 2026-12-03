"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useCartStore, calculateCartTotals } from "@/store/useCartStore";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Please enter a name (min 2 characters)."),
  email: z.string().email("Please enter a valid email address."),
  address: z.string().min(4, "Please enter a street address."),
  city: z.string().min(2, "Please enter a city."),
  postalCode: z.string().min(3, "Please enter a postal code."),
  country: z.string().min(2, "Please enter a country."),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      address: "",
      city: "",
      postalCode: "",
      country: "United States",
    },
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const { subtotal, shipping, total } = calculateCartTotals(items);

  if (items.length === 0) {
    return (
      <div className="pt-36 pb-24 px-5 md:px-10 bg-cream min-h-screen text-center space-y-5">
        <h1 className="text-3xl font-light text-forest">Your bag is empty</h1>
        <p className="text-sm text-ink/70">
          Add a product to your bag before proceeding to the demonstration checkout.
        </p>
        <Link
          href="/shop"
          className="inline-block px-7 py-3 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleNextStep = async () => {
    if (step === 1) {
      const ok = await trigger(["fullName", "email"]);
      if (ok) setStep(2);
    } else if (step === 2) {
      const ok = await trigger(["address", "city", "postalCode", "country"]);
      if (ok) setStep(3);
    }
  };

  const onSubmit = () => {
    const ref = `VRD-${Math.floor(100000 + Math.random() * 900000)}`;
    clearCart();
    router.push(`/order-confirmation?ref=${ref}`);
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1200px] mx-auto">
        <div className="pb-8 border-b border-forest/10 space-y-2">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Demonstration Checkout
          </p>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-forest">
            Checkout
          </h1>
          <p className="text-xs text-ink/65">
            No payment card information is collected. No real order will be placed.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="py-6 flex items-center gap-4 text-xs uppercase tracking-[0.16em] border-b border-forest/10">
          <span className={step === 1 ? "text-forest font-medium" : "text-ink/45"}>
            01 — Contact
          </span>
          <span className="text-ink/30">/</span>
          <span className={step === 2 ? "text-forest font-medium" : "text-ink/45"}>
            02 — Delivery
          </span>
          <span className="text-ink/30">/</span>
          <span className={step === 3 ? "text-forest font-medium" : "text-ink/45"}>
            03 — Review
          </span>
        </div>

        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-7 space-y-8"
          >
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-xl font-light text-forest">
                  01 — Contact Information
                </h2>
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block text-xs uppercase tracking-[0.14em] text-olive">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    {...register("fullName")}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-700">{errors.fullName.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs uppercase tracking-[0.14em] text-olive">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700">{errors.email.message}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-8 py-3.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
                >
                  Continue to Delivery
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-xl font-light text-forest">
                  02 — Delivery Details (Demo)
                </h2>
                <div className="space-y-1.5">
                  <label htmlFor="address" className="block text-xs uppercase tracking-[0.14em] text-olive">
                    Street Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    {...register("address")}
                    placeholder="123 Botanical Way"
                    className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
                  />
                  {errors.address && (
                    <p className="text-xs text-red-700">{errors.address.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="city" className="block text-xs uppercase tracking-[0.14em] text-olive">
                      City
                    </label>
                    <input
                      id="city"
                      type="text"
                      {...register("city")}
                      placeholder="Portland"
                      className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
                    />
                    {errors.city && (
                      <p className="text-xs text-red-700">{errors.city.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="postalCode" className="block text-xs uppercase tracking-[0.14em] text-olive">
                      Postal Code
                    </label>
                    <input
                      id="postalCode"
                      type="text"
                      {...register("postalCode")}
                      placeholder="97201"
                      className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
                    />
                    {errors.postalCode && (
                      <p className="text-xs text-red-700">{errors.postalCode.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="country" className="block text-xs uppercase tracking-[0.14em] text-olive">
                    Country
                  </label>
                  <input
                    id="country"
                    type="text"
                    {...register("country")}
                    className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
                  />
                  {errors.country && (
                    <p className="text-xs text-red-700">{errors.country.message}</p>
                  )}
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-forest"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-8 py-3.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-light text-forest">
                  03 — Order Review
                </h2>
                <div className="p-5 bg-sage/20 border border-forest/10 space-y-2 text-sm text-ink/80">
                  <p>
                    <strong className="text-forest">Contact:</strong>{" "}
                    {getValues("fullName")} ({getValues("email")})
                  </p>
                  <p>
                    <strong className="text-forest">Delivery:</strong>{" "}
                    {getValues("address")}, {getValues("city")}{" "}
                    {getValues("postalCode")}, {getValues("country")}
                  </p>
                </div>

                <div className="p-4 border border-forest/15 flex items-start gap-3 text-xs text-ink/75">
                  <ShieldCheck className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                  <p>
                    This is a portfolio demonstration. Clicking{" "}
                    <strong>Place Demo Order</strong> generates a local
                    reference number only — no payment is collected and no
                    personal data is transmitted.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-forest"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
                  >
                    Place Demo Order
                  </button>
                </div>
              </div>
            )}
          </form>

          {/* Summary */}
          <div className="lg:col-span-5">
            <div className="p-7 bg-sage/20 border border-forest/10 space-y-5">
              <h2 className="text-xs uppercase tracking-[0.18em] text-olive font-medium">
                Order Summary
              </h2>
              <div className="space-y-3 divide-y divide-forest/10">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="pt-3 first:pt-0 flex justify-between text-sm">
                    <span className="text-forest">
                      {product.name} × {quantity}
                    </span>
                    <span className="tabular-nums text-forest">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-forest/10 space-y-2 text-sm">
                <div className="flex justify-between text-ink/75">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-ink/75">
                  <span>Demo Shipping</span>
                  <span className="tabular-nums">
                    {shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-medium text-forest pt-2 border-t border-forest/10">
                  <span>Total</span>
                  <span className="tabular-nums">${total.toFixed(2)} USD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
