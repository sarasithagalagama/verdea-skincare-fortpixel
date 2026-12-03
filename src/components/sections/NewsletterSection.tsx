"use client";

import React, { useState } from "react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-20 md:py-28 px-5 md:px-10 bg-sage/30 border-t border-forest/10">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
          Journal &amp; Notes
        </p>
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-forest">
          A little more intention in your inbox.
        </h2>
        <p className="text-sm text-ink/75 leading-relaxed">
          Occasional reflections on botanical ingredients, seasonal rituals, and quiet design.
        </p>

        {submitted ? (
          <div className="p-4 bg-cream border border-forest/15 text-xs text-forest leading-relaxed">
            Demonstration form only — no email address was saved or transmitted, and no subscription was created.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto pt-2"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-full bg-cream border border-forest/20 text-sm text-forest placeholder:text-ink/45 focus:outline-none focus:border-forest"
            />
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-[11px] text-ink/55">
          This is a demonstration form for the VERDÉA portfolio concept.
        </p>
      </div>
    </section>
  );
}
