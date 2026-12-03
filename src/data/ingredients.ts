import { Ingredient } from "@/types";

export const INGREDIENTS: Ingredient[] = [
  {
    slug: "green-tea",
    name: "Green Tea",
    botanicalName: "Camellia sinensis",
    origin: "Botanical Leaf Extract",
    shortSummary:
      "A time-honoured botanical extract appreciated in skincare for its calm, antioxidant-rich character.",
    cosmeticUsage:
      "Commonly used in cleansers and toners to provide a refreshing, soothing sensory experience.",
    educationalNote:
      "In cosmetic formulations, green tea polyphenols are studied for their antioxidant properties. In VERDÉA, it serves as a conceptual botanical inspiration.",
    productSlugs: ["pure-botanical-cleanser", "daily-ritual-set"],
    tone: "#4B5939",
  },
  {
    slug: "aloe-vera",
    name: "Aloe Vera",
    botanicalName: "Aloe barbadensis",
    origin: "Succulent Leaf Gel",
    shortSummary:
      "A cooling, water-rich botanical gel celebrated for centuries in gentle skin rituals.",
    cosmeticUsage:
      "Frequently included in cleansers, gels, and lotions to lend a lightweight, comforting feel.",
    educationalNote:
      "Aloe vera is widely recognized in cosmetic science as a hydrating humectant base. Referenced here as part of our conceptual ingredient story.",
    productSlugs: ["pure-botanical-cleanser", "daily-sun-veil"],
    tone: "#788863",
  },
  {
    slug: "glycerin",
    name: "Glycerin",
    botanicalName: "Plant-Derived Humectant",
    origin: "Botanical Lipid Source",
    shortSummary:
      "A classic, reliable humectant that helps draw moisture to the skin's surface.",
    cosmeticUsage:
      "A foundational ingredient across cleansers, serums, and moisturizers for lasting skin comfort.",
    educationalNote:
      "Glycerin is one of the most thoroughly studied humectants in dermatological and cosmetic literature.",
    productSlugs: [
      "pure-botanical-cleanser",
      "daily-glow-serum",
      "cloud-hydration-cream",
      "daily-sun-veil",
    ],
    tone: "#C3CDB5",
  },
  {
    slug: "niacinamide",
    name: "Niacinamide",
    botanicalName: "Vitamin B3",
    origin: "Water-Soluble Vitamin",
    shortSummary:
      "A versatile, well-tolerated cosmetic vitamin valued for supporting a balanced, luminous look.",
    cosmeticUsage:
      "Often formulated into lightweight daily serums at gentle concentrations.",
    educationalNote:
      "Niacinamide is extensively documented in cosmetic science for supporting skin barrier appearance and even tone.",
    productSlugs: ["daily-glow-serum", "daily-ritual-set"],
    tone: "#4B5939",
  },
  {
    slug: "hyaluronic-acid",
    name: "Hyaluronic Acid",
    botanicalName: "Sodium Hyaluronate",
    origin: "Bio-Fermented Polysaccharide",
    shortSummary:
      "A moisture-binding molecule capable of holding many times its weight in water.",
    cosmeticUsage:
      "Used in serums and hydrators to give skin a supple, dewy feel without heaviness.",
    educationalNote:
      "In topical cosmetics, hyaluronic acid acts primarily as a surface humectant.",
    productSlugs: ["daily-glow-serum"],
    tone: "#788863",
  },
  {
    slug: "squalane",
    name: "Squalane",
    botanicalName: "Olive-Derived Emollient",
    origin: "Plant-Derived Hydrocarbon",
    shortSummary:
      "A weightless, silky emollient that mimics the skin's natural lipid balance.",
    cosmeticUsage:
      "Prized in creams and facial oils for softening skin without feeling heavy or occlusive.",
    educationalNote:
      "Plant-derived squalane is a stable, non-comedogenic emollient widely used in modern skincare.",
    productSlugs: [
      "cloud-hydration-cream",
      "daily-sun-veil",
      "night-renewal-oil",
      "daily-ritual-set",
    ],
    tone: "#23351F",
  },
  {
    slug: "oat-extract",
    name: "Oat Extract",
    botanicalName: "Avena sativa",
    origin: "Colloidal & Kernel Extract",
    shortSummary:
      "A gentle, comforting botanical extract known for its soothing, skin-calming reputation.",
    cosmeticUsage:
      "Ideal for rich, cushiony moisturizers designed for delicate or dry-feeling skin.",
    educationalNote:
      "Oat-derived beta-glucans and avenanthramides are widely studied for their soothing cosmetic properties.",
    productSlugs: ["cloud-hydration-cream"],
    tone: "#C3CDB5",
  },
  {
    slug: "rosehip-oil",
    name: "Rosehip Oil",
    botanicalName: "Rosa canina",
    origin: "Cold-Pressed Seed Oil",
    shortSummary:
      "A rich, amber-hued botanical oil naturally abundant in essential fatty acids.",
    cosmeticUsage:
      "A staple in evening facial oils to nourish and condition the skin overnight.",
    educationalNote:
      "Rosehip seed oil is valued in cosmetic formulations for its linoleic and linolenic acid profile.",
    productSlugs: ["night-renewal-oil"],
    tone: "#4B5939",
  },
  {
    slug: "jojoba-oil",
    name: "Jojoba Oil",
    botanicalName: "Simmondsia chinensis",
    origin: "Botanical Liquid Wax Ester",
    shortSummary:
      "A golden, fast-absorbing botanical ester remarkably similar to skin's own sebum.",
    cosmeticUsage:
      "Blended into facial oils to provide a smooth, dry-touch finish.",
    educationalNote:
      "Jojoba is technically a liquid wax ester, making it exceptionally stable and compatible with skin.",
    productSlugs: ["night-renewal-oil"],
    tone: "#788863",
  },
];

export function getIngredientBySlug(slug: string): Ingredient | undefined {
  return INGREDIENTS.find((i) => i.slug === slug);
}
