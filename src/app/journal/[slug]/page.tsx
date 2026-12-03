import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JOURNAL_ARTICLES, getArticleBySlug } from "@/data/journal";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = JOURNAL_ARTICLES.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  return (
    <article className="pt-32 md:pt-40 pb-24 px-5 md:px-10 bg-cream min-h-screen">
      <div className="max-w-3xl mx-auto">
        <nav className="text-xs uppercase tracking-[0.16em] text-olive mb-8 flex items-center gap-2">
          <Link href="/journal" className="hover:underline underline-offset-4">
            Journal
          </Link>
          <span>/</span>
          <span className="text-forest">{article.category}</span>
        </nav>

        <header className="space-y-5 pb-10 border-b border-forest/10">
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.18em] text-olive">
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-forest leading-[1.12]">
            {article.title}
          </h1>
          <p className="text-base text-ink/75 leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        <blockquote className="my-10 py-6 px-8 border-l-2 border-forest bg-sage/20 font-serif italic text-2xl text-forest leading-relaxed">
          &ldquo;{article.pullQuote}&rdquo;
        </blockquote>

        <div className="space-y-6 text-base text-ink/85 leading-relaxed">
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-16 pt-12 border-t border-forest/10">
            <h2 className="text-xs uppercase tracking-[0.2em] text-olive mb-6">
              Further Reading
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/journal/${rel.slug}`}
                  className="p-6 bg-[#ECEAE0]/60 border border-forest/10 hover:bg-sage/25 transition-colors space-y-2"
                >
                  <p className="text-[11px] uppercase tracking-[0.16em] text-olive">
                    {rel.category} · {rel.readingTime}
                  </p>
                  <h3 className="text-lg font-light text-forest">{rel.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
