import { Collection } from "@/types";

export const COLLECTIONS: Collection[] = [
  {
    slug: "morning-ritual",
    name: "The Morning Ritual",
    subtitle: "Four steps to begin the day with clarity.",
    description:
      "A bright, lightweight sequence designed to cleanse, hydrate, and prepare your skin for the day ahead.",
    editorialIntro:
      "Morning skincare is an invitation to pause before the day begins. This four-step collection pairs our gentle cleanser, weightless serum, cloud cream, and conceptual sun veil.",
    productSlugs: [
      "pure-botanical-cleanser",
      "daily-glow-serum",
      "cloud-hydration-cream",
      "daily-sun-veil",
    ],
    accentTone: "cream",
    image: "/images/campaigns/collection-morning.webp",
  },
  {
    slug: "evening-ritual",
    name: "The Evening Ritual",
    subtitle: "Unwind with restorative botanical textures.",
    description:
      "An unhurried nighttime sequence culminating in our rich, dry-touch Night Renewal Oil.",
    editorialIntro:
      "As evening settles, skincare becomes a quiet act of restoration. Layer hydration beneath botanical oils for a calm, comforted finish.",
    productSlugs: [
      "pure-botanical-cleanser",
      "daily-glow-serum",
      "cloud-hydration-cream",
      "night-renewal-oil",
    ],
    accentTone: "forest",
    image: "/images/campaigns/collection-evening.webp",
  },
  {
    slug: "everyday-essentials",
    name: "Everyday Essentials",
    subtitle: "The foundational three-step core.",
    description:
      "Cleanse, serum, and moisturize — three thoughtfully considered essentials for any time of day.",
    editorialIntro:
      "Simplicity is at the heart of VERDÉA. These three core products form a balanced, adaptable foundation.",
    productSlugs: [
      "pure-botanical-cleanser",
      "daily-glow-serum",
      "cloud-hydration-cream",
    ],
    accentTone: "sage",
    image: "/images/campaigns/collection-essentials.webp",
  },
  {
    slug: "complete-collection",
    name: "The Complete Collection",
    subtitle: "All six VERDÉA concepts in one edit.",
    description:
      "Experience the full VERDÉA — Skin & Nature range, from morning veil to evening oil.",
    editorialIntro:
      "Every texture, every botanical inspiration, and every packaging silhouette in the VERDÉA concept collection.",
    productSlugs: [
      "pure-botanical-cleanser",
      "daily-glow-serum",
      "cloud-hydration-cream",
      "daily-sun-veil",
      "night-renewal-oil",
      "daily-ritual-set",
    ],
    accentTone: "olive",
    image: "/images/campaigns/collection-complete.webp",
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
