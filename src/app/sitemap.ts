import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { INGREDIENTS } from "@/data/ingredients";
import { JOURNAL_ARTICLES } from "@/data/journal";

export const dynamic = "force-static";

const BASE_URL = "https://verdea.fortpixel.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/collections",
    "/ingredients",
    "/routine",
    "/about",
    "/journal",
    "/wishlist",
    "/cart",
    "/checkout",
    "/contact",
    "/faq",
    "/shipping-returns",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}/`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${BASE_URL}/shop/${p.slug}/`,
    lastModified: new Date(),
  }));

  const collectionRoutes = COLLECTIONS.map((c) => ({
    url: `${BASE_URL}/collections/${c.slug}/`,
    lastModified: new Date(),
  }));

  const ingredientRoutes = INGREDIENTS.map((i) => ({
    url: `${BASE_URL}/ingredients/${i.slug}/`,
    lastModified: new Date(),
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((a) => ({
    url: `${BASE_URL}/journal/${a.slug}/`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...collectionRoutes,
    ...ingredientRoutes,
    ...journalRoutes,
  ];
}
