export type ProductCategory =
  | "Cleanser"
  | "Serum"
  | "Moisturizer"
  | "Sun Care"
  | "Facial Oil"
  | "Skincare Sets";

export type RoutineType = "Morning" | "Evening" | "Both";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  size: string;
  shortDescription: string;
  description: string;
  packaging: string;
  packagingVariant: "tube-sage" | "dropper-olive" | "jar-sage" | "tube-cream" | "dropper-forest" | "box-set";
  ingredients: string[];
  ingredientSlugs: string[];
  routineType: RoutineType;
  routineStep: string;
  texture: string;
  featured?: boolean;
  images: {
    primary: string;
    hover: string;
    gallery: string[];
  };
  details: {
    about: string;
    conceptIngredients: string;
    routineFit: string;
    packagingInfo: string;
    deliveryInfo: string;
  };
}

export interface Collection {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  editorialIntro: string;
  productSlugs: string[];
  bundlePrice?: number;
  accentTone: "cream" | "sage" | "forest" | "olive";
  image: string;
}

export interface Ingredient {
  slug: string;
  name: string;
  botanicalName: string;
  origin: string;
  shortSummary: string;
  cosmeticUsage: string;
  educationalNote: string;
  productSlugs: string[];
  tone: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  excerpt: string;
  pullQuote: string;
  content: string[];
  relatedSlugs: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
