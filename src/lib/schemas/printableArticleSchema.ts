import { z } from "astro/zod";
import { categorySlugSchema } from "./categorySchema";

export const PRINTABLE_STATUSES = [
  "draft",
  "assets_pending",
  "ready_for_review",
  "approved",
  "published",
] as const;

export const PRINTABLE_LOCALES = ["en", "fr", "de", "es"] as const;
export const printableLocaleSchema = z.enum(PRINTABLE_LOCALES);
export type PrintableLocale = z.infer<typeof printableLocaleSchema>;

export const printableStatusSchema = z.enum(PRINTABLE_STATUSES);
export type PrintableStatus = z.infer<typeof printableStatusSchema>;

export const imageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  width: z.number().optional(),
  height: z.number().optional(),
});
export type PrintableImage = z.infer<typeof imageSchema>;

export const previewImageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  width: z.number().optional(),
  height: z.number().optional(),
});
export type PreviewImage = z.infer<typeof previewImageSchema>;

export const pdfSchema = z.object({
  file: z.string(),
  title: z.string(),
  pageCount: z.number().int().positive(),
  fileSize: z.string().optional(),
});
export type PrintablePDF = z.infer<typeof pdfSchema>;

export const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});
export type PrintableFAQ = z.infer<typeof faqSchema>;

export const activitySchema = z.object({
  heading: z.string(),
  description: z.string(),
  image: z
    .object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
    })
    .optional(),
  instructions: z.array(z.string()).default([]),
  learningPurpose: z.string().optional(),
  variations: z.array(z.string()).default([]),
});
export type PrintableActivity = z.infer<typeof activitySchema>;

export const sectionSchema = z.object({
  title: z.string(),
  content: z.string(),
});
export type PrintableSection = z.infer<typeof sectionSchema>;

export const pinterestPinSchema = z.object({
  title: z.string().max(100).optional(),
  description: z.string().max(500).optional(),
  image: z.string().optional(),
  destinationUrl: z.string().optional(),
  altText: z.string().optional(),
});
export type PrintablePinterestPin = z.infer<typeof pinterestPinSchema>;

export const seoSchema = z
  .object({
    title: z.string().optional(),
    description: z.string().optional(),
    canonical: z.string().optional(),
    noindex: z.boolean().default(false),
  })
  .default({
    noindex: false,
  });
export type PrintableSEO = z.infer<typeof seoSchema>;

/**
 * Valid category identifiers, including the 6 canonical category slugs
 * and backwards-compatible legacy topic slugs mapped by categoryMap.
 */
export const validCategorySchema = z.union([
  categorySlugSchema,
  z.enum([
    "farm-animals",
    "cutting-practice",
    "dinosaurs",
    "farm-animal-worksheets",
    "cutting-practice-worksheets",
    "dinosaur-worksheets",
  ]),
]);

/**
 * Complete Printable Article Schema
 * Supporting automated JSON packages, Markdown, and MDX content.
 */
export const printableArticleSchema = z.object({
  // Publishing Workflow Status
  status: printableStatusSchema.default("published"),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),

  // Core Identification
  lang: printableLocaleSchema.default("en"),
  translationKey: z.string().optional(),
  title: z.string().min(3),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: "Slug must be lowercase alphanumeric with hyphens (kebab-case)",
  }),
  description: z.string().min(10),
  intro: z.union([z.string(), z.array(z.string())]).optional(),

  // Taxonomy & Organization
  category: validCategorySchema,
  subcategory: z.string().optional(),
  subcategories: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  profileStyle: z.enum(["clean-educational", "playful-farm", "playful-holiday", "default"]).default("default"),
  ctaTitle: z.string().optional(),
  ctaDescription: z.string().optional(),
  downloadButton: z.string().optional(),

  // Target Keywords
  primaryKeyword: z.string().optional(),
  secondaryKeywords: z.array(z.string()).default([]),

  // Visual Assets
  featuredImage: imageSchema,
  featuredPinterestImage: imageSchema.optional(),
  worksheetImages: z.array(previewImageSchema).optional(),
  previewImages: z.array(previewImageSchema).default([]),
  gallery: z.array(previewImageSchema).optional(),

  // Printable Document Specs
  pdf: pdfSchema.optional(),
  pdfUrl: z.string().optional(),
  pageCount: z.number().int().positive().optional(),
  paperSize: z.string().default("US Letter (8.5 × 11 in)"),
  colorMode: z.string().default("Black & White (Ink-Friendly)"),
  fileFormat: z.string().default("High-Resolution PDF"),

  // Educational Target & Metadata
  ageRange: z.array(z.string()).default(["Ages 3–6", "Preschool", "Kindergarten"]),
  duration: z.string().optional(),
  skills: z.array(z.string()).default([]),
  activityTypes: z.array(z.string()).default([]),

  // Article Content Sections
  materials: z.array(z.string()).default([]),
  whatIsIncluded: z.union([z.string(), z.array(z.string())]).optional(),
  whatsIncluded: z.union([z.string(), z.array(z.string())]).optional(),
  whoIsThisFor: z.union([z.string(), z.array(z.string())]).optional(),
  whoIsItFor: z.union([z.string(), z.array(z.string())]).optional(),
  howToUse: z.array(z.string()).optional(),
  activities: z.array(activitySchema).default([]),
  sections: z.array(sectionSchema).default([]),
  printingTips: z.array(z.string()).optional(),

  // Discovery & Social
  relatedArticles: z.array(z.string()).default([]),
  pinterestPin: pinterestPinSchema.optional(),

  // FAQs
  faq: z.array(faqSchema).default([]),
  faqs: z.array(faqSchema).optional(),

  // Metadata & Timestamps
  author: z.string().default("Wondoodle"),
  publishedAt: z.coerce.date().default(() => new Date()),
  publicationDate: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
  updatedDate: z.coerce.date().optional(),

  // SEO Configurations
  seo: seoSchema,
});

export type PrintableArticle = z.infer<typeof printableArticleSchema>;
