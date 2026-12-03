import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/journal";

export default function JournalPage() {
  return (
    <div className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-12 border-b border-forest/10 space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
            Editorial
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-forest">
            The Journal
          </h1>
          <p className="text-sm text-ink/75 max-w-lg">
            Notes on skin, nature, botanical textures, and living with a little
            more intention.
          </p>
        </div>

        <div className="pt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group p-8 md:p-10 bg-[#ECEAE0]/60 border border-forest/10 hover:bg-sage/25 transition-colors flex flex-col justify-between space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-olive">
                  <span>{article.category}</span>
                  <span>{article.readingTime}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-light text-forest group-hover:underline underline-offset-4">
                  {article.title}
                </h2>
                <p className="text-sm text-ink/75 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] text-forest">
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
