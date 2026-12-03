import { Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "prod-cleanser",
    slug: "pure-botanical-cleanser",
    name: "Pure Botanical Cleanser",
    category: "Cleanser",
    price: 24,
    size: "120 ml",
    shortDescription: "A gentle daily cleansing concept.",
    description:
      "Imagined as a calm first step in your morning and evening rituals, Pure Botanical Cleanser pairs a soft, cushiony gel-cream texture with botanical-inspired notes of green tea and aloe vera.",
    packaging: "Soft sage green cosmetic tube with minimal dark forest typography.",
    packagingVariant: "tube-sage",
    ingredients: ["Green tea", "Aloe vera", "Glycerin"],
    ingredientSlugs: ["green-tea", "aloe-vera", "glycerin"],
    routineType: "Both",
    routineStep: "01 — Cleanse",
    texture: "Silky Gel-Cream",
    featured: true,
    images: {
      primary: "/images/products/pure-botanical-cleanser/packshot.webp",
      hover: "/images/products/pure-botanical-cleanser/hover.webp",
      gallery: [
        "/images/products/pure-botanical-cleanser/packshot.webp",
        "/images/products/pure-botanical-cleanser/hover.webp",
        "/images/products/pure-botanical-cleanser/texture.webp",
        "/images/products/pure-botanical-cleanser/lifestyle.webp",
      ],
    },
    details: {
      about:
        "Pure Botanical Cleanser is a conceptual daily cleanser designed around a gentle, non-stripping feel. Crafted for unhurried morning and evening cleansing rituals.",
      conceptIngredients:
        "Inspired by Green Tea, Aloe Vera, and Glycerin — ingredients widely appreciated in cosmetic formulations for their soothing and humectant qualities.",
      routineFit:
        "Designed as Step 01 in both the Morning Ritual and Evening Ritual. Massage gently onto damp skin and rinse with lukewarm water.",
      packagingInfo:
        "Housed in a 120 ml soft sage green matte tube with minimal deep forest typography.",
      deliveryInfo:
        "Demonstration store only: complimentary shipping on demo orders over $65, or $6 flat-rate demo shipping.",
    },
  },
  {
    id: "prod-serum",
    slug: "daily-glow-serum",
    name: "Daily Glow Serum",
    category: "Serum",
    price: 38,
    size: "30 ml",
    shortDescription: "A lightweight daily serum concept.",
    description:
      "A weightless, fast-absorbing serum concept formulated to sit effortlessly beneath your moisturizer. Housed in deep olive glass to protect its botanical-inspired character.",
    packaging: "Deep olive glass dropper bottle with ivory label.",
    packagingVariant: "dropper-olive",
    ingredients: ["Niacinamide", "Glycerin", "Hyaluronic acid"],
    ingredientSlugs: ["niacinamide", "glycerin", "hyaluronic-acid"],
    routineType: "Both",
    routineStep: "02 — Apply Serum",
    texture: "Weightless Fluid",
    featured: true,
    images: {
      primary: "/images/products/daily-glow-serum/packshot.webp",
      hover: "/images/products/daily-glow-serum/hover.webp",
      gallery: [
        "/images/products/daily-glow-serum/packshot.webp",
        "/images/products/daily-glow-serum/hover.webp",
        "/images/products/daily-glow-serum/texture.webp",
        "/images/products/daily-glow-serum/lifestyle.webp",
      ],
    },
    details: {
      about:
        "Daily Glow Serum is a conceptual water-light serum designed to layer smoothly without heaviness or residue.",
      conceptIngredients:
        "Features Niacinamide, Glycerin, and Hyaluronic Acid — well-known cosmetic ingredients valued for supporting a hydrated, balanced appearance.",
      routineFit:
        "Designed as Step 02 after cleansing. Press 2–3 drops gently into slightly damp skin morning and evening.",
      packagingInfo:
        "Presented in a 30 ml deep olive glass dropper bottle with a warm ivory wraparound label.",
      deliveryInfo:
        "Demonstration store only: complimentary shipping on demo orders over $65, or $6 flat-rate demo shipping.",
    },
  },
  {
    id: "prod-cream",
    slug: "cloud-hydration-cream",
    name: "Cloud Hydration Cream",
    category: "Moisturizer",
    price: 32,
    size: "50 ml",
    shortDescription: "A soft, comforting moisturizing concept.",
    description:
      "A whipped, cloud-like moisturizing concept that melts into the skin with a calm, satin finish. Designed to comfort and soften as the heart of your daily ritual.",
    packaging: "Frosted sage green cosmetic jar with warm ivory lid.",
    packagingVariant: "jar-sage",
    ingredients: ["Squalane", "Glycerin", "Oat extract"],
    ingredientSlugs: ["squalane", "glycerin", "oat-extract"],
    routineType: "Both",
    routineStep: "03 — Moisturize",
    texture: "Whipped Cream",
    featured: true,
    images: {
      primary: "/images/products/cloud-hydration-cream/packshot.webp",
      hover: "/images/products/cloud-hydration-cream/hover.webp",
      gallery: [
        "/images/products/cloud-hydration-cream/packshot.webp",
        "/images/products/cloud-hydration-cream/hover.webp",
        "/images/products/cloud-hydration-cream/texture.webp",
        "/images/products/cloud-hydration-cream/lifestyle.webp",
      ],
    },
    details: {
      about:
        "Cloud Hydration Cream is a conceptual daily moisturizer balancing richness with breathability.",
      conceptIngredients:
        "Combines Squalane, Glycerin, and Oat Extract — classic emollient and soothing cosmetic ingredients.",
      routineFit:
        "Designed as Step 03 in both Morning and Evening rituals, following your serum.",
      packagingInfo:
        "Housed in a 50 ml frosted sage green jar topped with a matte warm ivory lid.",
      deliveryInfo:
        "Demonstration store only: complimentary shipping on demo orders over $65, or $6 flat-rate demo shipping.",
    },
  },
  {
    id: "prod-sun-veil",
    slug: "daily-sun-veil",
    name: "Daily Sun Veil",
    category: "Sun Care",
    price: 29,
    size: "50 ml",
    shortDescription: "A refined daily sun care packaging and product concept.",
    description:
      "Conceived as the final step of the morning ritual, Daily Sun Veil explores a sheer, breathable lotion texture in a warm ivory tube with olive typography. Concept design only.",
    packaging: "Warm ivory cosmetic tube with refined olive typography.",
    packagingVariant: "tube-cream",
    ingredients: ["Aloe vera", "Glycerin", "Squalane"],
    ingredientSlugs: ["aloe-vera", "glycerin", "squalane"],
    routineType: "Morning",
    routineStep: "04 — Sun Care",
    texture: "Sheer Lotion",
    featured: true,
    images: {
      primary: "/images/products/daily-sun-veil/packshot.webp",
      hover: "/images/products/daily-sun-veil/hover.webp",
      gallery: [
        "/images/products/daily-sun-veil/packshot.webp",
        "/images/products/daily-sun-veil/hover.webp",
        "/images/products/daily-sun-veil/texture.webp",
        "/images/products/daily-sun-veil/lifestyle.webp",
      ],
    },
    details: {
      about:
        "Daily Sun Veil is a sun care packaging and product design concept only. It does not carry SPF ratings, UV protection guarantees, or regulatory approval.",
      conceptIngredients:
        "Conceptually paired with Aloe Vera, Glycerin, and Squalane for a comfortable, non-greasy finish.",
      routineFit:
        "Positioned as Step 04 in the Morning Ritual, after moisturizing.",
      packagingInfo:
        "50 ml warm ivory matte tube with refined botanical olive typography.",
      deliveryInfo:
        "Demonstration store only: complimentary shipping on demo orders over $65, or $6 flat-rate demo shipping.",
    },
  },
  {
    id: "prod-night-oil",
    slug: "night-renewal-oil",
    name: "Night Renewal Oil",
    category: "Facial Oil",
    price: 42,
    size: "30 ml",
    shortDescription: "An evening facial oil concept.",
    description:
      "A rich yet Dry-touch botanical oil concept designed to seal in evening moisture. Warm golden-amber oil housed in deep forest glass for a tranquil nighttime ritual.",
    packaging: "Dark forest green glass dropper bottle.",
    packagingVariant: "dropper-forest",
    ingredients: ["Rosehip oil", "Squalane", "Jojoba oil"],
    ingredientSlugs: ["rosehip-oil", "squalane", "jojoba-oil"],
    routineType: "Evening",
    routineStep: "04 — Facial Oil",
    texture: "Silky Botanical Oil",
    featured: true,
    images: {
      primary: "/images/products/night-renewal-oil/packshot.webp",
      hover: "/images/products/night-renewal-oil/hover.webp",
      gallery: [
        "/images/products/night-renewal-oil/packshot.webp",
        "/images/products/night-renewal-oil/hover.webp",
        "/images/products/night-renewal-oil/texture.webp",
        "/images/products/night-renewal-oil/lifestyle.webp",
      ],
    },
    details: {
      about:
        "Night Renewal Oil is an evening facial oil concept created for slow, restorative nighttime routines.",
      conceptIngredients:
        "Formulated conceptually with Rosehip Oil, Squalane, and Jojoba Oil — botanical oils prized for their skin-conditioning feel.",
      routineFit:
        "Designed as Step 04 in the Evening Ritual, pressed gently over Cloud Hydration Cream.",
      packagingInfo:
        "30 ml dark forest green glass dropper bottle with a warm cream label.",
      deliveryInfo:
        "Demonstration store only: complimentary shipping on demo orders over $65, or $6 flat-rate demo shipping.",
    },
  },
  {
    id: "prod-ritual-set",
    slug: "daily-ritual-set",
    name: "The Daily Ritual Set",
    category: "Skincare Sets",
    price: 89,
    size: "3-Piece Set",
    shortDescription: "Three everyday essentials in a presentation box.",
    description:
      "Our signature three-step ritual brought together in a tactile sage and warm ivory presentation box. Includes Pure Botanical Cleanser, Daily Glow Serum, and Cloud Hydration Cream.",
    packaging: "Premium sage green and warm ivory presentation box.",
    packagingVariant: "box-set",
    ingredients: ["Green tea", "Niacinamide", "Squalane"],
    ingredientSlugs: ["green-tea", "niacinamide", "squalane"],
    routineType: "Both",
    routineStep: "Complete 3-Step Core",
    texture: "Multi-Texture Set",
    featured: true,
    images: {
      primary: "/images/products/daily-ritual-set/packshot.webp",
      hover: "/images/products/daily-ritual-set/hover.webp",
      gallery: [
        "/images/products/daily-ritual-set/packshot.webp",
        "/images/products/daily-ritual-set/hover.webp",
        "/images/products/daily-ritual-set/detail.webp",
        "/images/products/daily-ritual-set/lifestyle.webp",
      ],
    },
    details: {
      about:
        "The Daily Ritual Set brings together our three foundational concepts — Cleanse, Serum, Moisturize — in one cohesive giftable box.",
      conceptIngredients:
        "Includes Pure Botanical Cleanser (120 ml), Daily Glow Serum (30 ml), and Cloud Hydration Cream (50 ml).",
      routineFit:
        "A complete morning and evening foundation. Pair with Daily Sun Veil by day or Night Renewal Oil by night.",
      packagingInfo:
        "Rigid two-piece cotton-paper presentation box in Soft Sage and Warm Cream.",
      deliveryInfo:
        "Qualifies for complimentary demonstration shipping (orders over $65).",
    },
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
