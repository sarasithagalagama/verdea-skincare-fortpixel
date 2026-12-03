import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { CollectionDetailClient } from "@/components/collections/CollectionDetailClient";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Collection Not Found" };
  return {
    title: collection.name,
    description: collection.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const products = collection.productSlugs
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return <CollectionDetailClient collection={collection} products={products} />;
}
