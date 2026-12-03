import { JournalArticle } from "@/types";

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "beauty-of-a-simple-daily-ritual",
    title: "The Beauty of a Simple Daily Ritual",
    category: "Rituals",
    readingTime: "4 min read",
    publishedAt: "2026-10-12",
    excerpt:
      "Why stepping back from ten-step routines can bring more calm, consistency, and enjoyment to everyday skincare.",
    pullQuote:
      "A ritual is not measured by how many bottles sit on your shelf, but by the quiet attention you bring to each step.",
    content: [
      "In recent years, skincare has often felt like a complex checklist. Yet the most enduring routines are usually the simplest ones — three or four thoughtful steps practiced with consistency.",
      "When we pare back our shelves to a gentle cleanser, a hydrating serum, and a comforting moisturizer, the experience shifts from obligation to ritual. You begin to notice the coolness of water, the texture of a cream, and the quiet pause between morning and evening.",
      "At VERDÉA, every concept is imagined around this principle of restraint: fewer, better-considered steps that fit naturally into real life.",
    ],
    relatedSlugs: ["creating-a-more-mindful-morning", "understanding-skincare-textures"],
  },
  {
    slug: "closer-look-at-botanical-ingredients",
    title: "A Closer Look at Botanical Ingredients",
    category: "Ingredients",
    readingTime: "5 min read",
    publishedAt: "2026-10-28",
    excerpt:
      "Exploring how time-honoured plant extracts and modern cosmetic humectants work together in contemporary skincare.",
    pullQuote:
      "Nature offers the inspiration; thoughtful formulation gives it a calm, reliable form.",
    content: [
      "Botanical skincare does not mean choosing between nature and modern cosmetic science. The most balanced formulations often pair plant-derived extracts — like green tea, oat, and rosehip — with proven humectants such as glycerin and hyaluronic acid.",
      "Understanding what each ingredient contributes helps demystify the label. Humectants draw water to the surface, emollients like squalane soften and smooth, and botanical extracts bring soothing character.",
      "Our Ingredient Library explores these roles in plain, honest language — separating everyday cosmetic utility from exaggerated claims.",
    ],
    relatedSlugs: ["understanding-skincare-textures", "beauty-of-a-simple-daily-ritual"],
  },
  {
    slug: "creating-a-more-mindful-morning",
    title: "Creating a More Mindful Morning",
    category: "Mindfulness",
    readingTime: "3 min read",
    publishedAt: "2026-11-05",
    excerpt:
      "Small sensory anchors — natural light, cool water, and unhurried application — can set a calmer tone for the day.",
    pullQuote:
      "Five unhurried minutes in the morning can shift the pace of the entire day.",
    content: [
      "Before notifications and schedules take over, the morning bathroom mirror offers a rare moment of stillness. Opening a window for fresh air and natural light transforms a routine into a grounding habit.",
      "Begin with lukewarm water and a gentle cleanser, press in a few drops of serum while skin is still slightly damp, and finish with a breathable moisturizer.",
      "There is no rush. Let each layer settle naturally before moving on.",
    ],
    relatedSlugs: ["beauty-of-a-simple-daily-ritual", "closer-look-at-botanical-ingredients"],
  },
  {
    slug: "understanding-skincare-textures",
    title: "Understanding Skincare Textures",
    category: "Education",
    readingTime: "4 min read",
    publishedAt: "2026-11-19",
    excerpt:
      "From weightless fluids to whipped creams and dry-touch oils, texture shapes how a product feels and layers.",
    pullQuote:
      "Texture is the quiet language of skincare — it tells your skin when to drink, when to soften, and when to rest.",
    content: [
      "We often choose skincare by ingredient lists alone, overlooking texture. Yet texture determines whether a product feels refreshing on a warm morning or comforting on a cool evening.",
      "Water-based serums absorb rapidly and layer cleanly beneath creams. Whipped moisturizers offer cushion without heaviness, while botanical oils like rosehip and jojoba seal in moisture at the end of an evening ritual.",
      "Learning to listen to what feels comfortable in the moment makes every routine more intuitive.",
    ],
    relatedSlugs: ["closer-look-at-botanical-ingredients", "creating-a-more-mindful-morning"],
  },
];

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
