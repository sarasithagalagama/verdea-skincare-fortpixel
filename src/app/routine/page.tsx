"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, ShoppingBag } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { useCartStore } from "@/store/useCartStore";

const QUESTIONS = [
  {
    id: "length",
    question: "What is your preferred routine length?",
    options: ["Simple (2–3 steps)", "Balanced (4 steps)", "Complete edit"],
  },
  {
    id: "texture",
    question: "Which skincare textures do you enjoy?",
    options: ["Weightless & watery", "Whipped & comforting", "Silky botanical oils"],
  },
  {
    id: "time",
    question: "Do you prefer morning or evening rituals?",
    options: ["Morning clarity", "Evening restoration", "Both equally"],
  },
  {
    id: "focus",
    question: "Which product categories interest you most?",
    options: ["Cleansing & Hydration", "Serums & Glow", "Full Ritual Set"],
  },
  {
    id: "budget",
    question: "What is your preferred budget?",
    options: ["Under $70", "$70 – $120", "No preference"],
  },
];

export default function RoutineFinderPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const currentQuestion = QUESTIONS[step];

  const handleSelect = (option: string) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(nextAnswers);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setCompleted(true);
    }
  };

  const getRecommendedProducts = () => {
    const time = answers.time || "";
    const length = answers.length || "";

    if (length.includes("Simple")) {
      return PRODUCTS.filter((p) =>
        ["pure-botanical-cleanser", "cloud-hydration-cream"].includes(p.slug)
      );
    }
    if (time.includes("Morning")) {
      return PRODUCTS.filter((p) =>
        [
          "pure-botanical-cleanser",
          "daily-glow-serum",
          "cloud-hydration-cream",
          "daily-sun-veil",
        ].includes(p.slug)
      );
    }
    if (time.includes("Evening")) {
      return PRODUCTS.filter((p) =>
        [
          "pure-botanical-cleanser",
          "daily-glow-serum",
          "cloud-hydration-cream",
          "night-renewal-oil",
        ].includes(p.slug)
      );
    }
    return PRODUCTS.filter((p) =>
      [
        "pure-botanical-cleanser",
        "daily-glow-serum",
        "cloud-hydration-cream",
      ].includes(p.slug)
    );
  };

  const recommended = getRecommendedProducts();
  const total = recommended.reduce((sum, p) => sum + p.price, 0);

  const handleAddRoutine = () => {
    recommended.forEach((p) => addItem(p, 1));
  };

  const handleRestart = () => {
    setAnswers({});
    setStep(0);
    setCompleted(false);
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1100px] mx-auto">
        <div className="pb-10 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Shopping Preference Tool
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
            Find Your Routine
          </h1>
          <p className="text-xs text-ink/65">
            An illustrative preference guide — not a skin diagnosis or medical recommendation.
          </p>
        </div>

        {!completed ? (
          <div className="py-16 max-w-2xl space-y-10">
            <div className="space-y-2">
              <div className="flex justify-between text-xs uppercase tracking-[0.16em] text-olive">
                <span>
                  Question {step + 1} of {QUESTIONS.length}
                </span>
                <span>{Math.round(((step + 1) / QUESTIONS.length) * 100)}%</span>
              </div>
              <div className="h-1 w-full bg-forest/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-forest transition-all duration-300"
                  style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            <h2 className="text-2xl md:text-4xl font-light text-forest leading-snug">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(option)}
                  className="w-full text-left px-6 py-4 border border-forest/20 hover:border-forest hover:bg-sage/25 transition-colors flex items-center justify-between text-base text-forest"
                >
                  <span>{option}</span>
                  <ArrowRight className="w-4 h-4 opacity-60" />
                </button>
              ))}
            </div>

            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-forest hover:opacity-70"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous Question</span>
              </button>
            )}
          </div>
        ) : (
          <div className="pt-12 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.2em] text-olive">
                  Your Illustrative Pairing
                </p>
                <h2 className="text-3xl md:text-4xl font-light text-forest">
                  {recommended.length}-Step Botanical Ritual
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddRoutine}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-cream text-xs uppercase tracking-[0.16em] hover:bg-olive transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Routine to Bag — ${total}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-forest/25 text-forest text-xs uppercase tracking-[0.16em] hover:bg-sage/25 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restart</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {recommended.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="pt-6 border-t border-forest/10 flex justify-between items-center text-xs text-ink/65">
              <span>Illustrative concept selection only.</span>
              <Link href="/shop" className="underline underline-offset-4 text-forest">
                Browse Full Catalogue
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
