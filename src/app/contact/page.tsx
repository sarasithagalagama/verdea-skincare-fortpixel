"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  category: z.string().min(1),
  message: z.string().min(10, "Please enter a message (at least 10 characters)."),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { category: "General Concept Enquiry" },
  });

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="pb-10 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Demonstration Form
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
            Contact
          </h1>
          <p className="text-sm text-ink/75 leading-relaxed">
            VERDÉA is a fictional skincare e-commerce concept designed and
            developed by FortPixel. This form demonstrates client-side
            validation without transmitting data.
          </p>
        </div>

        {submitted ? (
          <div className="mt-10 p-8 bg-sage/25 border border-forest/15 space-y-4">
            <h2 className="text-xl font-light text-forest">
              Demonstration Feedback
            </h2>
            <p className="text-sm text-ink/80">
              Thank you for testing the contact form. Because VERDÉA is a static
              portfolio demonstration, no message was transmitted or stored.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.15em]"
            >
              Reset Form
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 space-y-6">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.15em] text-olive">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                {...register("name")}
                className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
              />
              {errors.name && (
                <p className="text-xs text-red-700">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-xs uppercase tracking-[0.15em] text-olive">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                {...register("email")}
                className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
              />
              {errors.email && (
                <p className="text-xs text-red-700">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-category" className="block text-xs uppercase tracking-[0.15em] text-olive">
                Enquiry Category
              </label>
              <select
                id="contact-category"
                {...register("category")}
                className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
              >
                <option>General Concept Enquiry</option>
                <option>Design &amp; Development (FortPixel)</option>
                <option>Product Packaging Concept</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs uppercase tracking-[0.15em] text-olive">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                {...register("message")}
                className="w-full px-4 py-3 bg-cream border border-forest/20 text-sm text-forest focus:outline-none focus:border-forest"
              />
              {errors.message && (
                <p className="text-xs text-red-700">{errors.message.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="px-8 py-3.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
            >
              Send Demo Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
