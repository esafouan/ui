import { z } from "astro/zod";

export const CANONICAL_CATEGORY_SLUGS = [
  "toilet-roll-crafts",
  "paper-crafts",
  "coloring-pages",
  "preschool-worksheets",
  "alphabet-and-numbers",
  "seasonal-activities",
  "animal-printables",
  "fine-motor-activities",
  "coloring-and-crafts",
] as const;

export const categorySlugSchema = z.enum(CANONICAL_CATEGORY_SLUGS);
export type CategorySlug = z.infer<typeof categorySlugSchema>;

export const subcategorySchema = z.object({
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  icon: z.string().optional(),
  status: z.enum(["available", "coming-soon"]).default("available"),
});
export type Subcategory = z.infer<typeof subcategorySchema>;

export const curriculumPointSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: z.string(),
});
export type CurriculumPoint = z.infer<typeof curriculumPointSchema>;

export const upcomingPackSchema = z.object({
  title: z.string(),
  description: z.string(),
  ageRange: z.string(),
  pageCount: z.number(),
  skills: z.array(z.string()),
});
export type UpcomingPack = z.infer<typeof upcomingPackSchema>;

export const categoryConfigSchema = z.object({
  slug: categorySlugSchema,
  url: z.string(),
  name: z.string(),
  shortDescription: z.string(),
  description: z.string(),
  tagline: z.string(),
  featuredImage: z.string(),
  seoTitle: z.string(),
  metaDescription: z.string(),
  icon: z.string(),
  accentColor: z.string(),
  borderColor: z.string(),
  badgeColor: z.string().optional(),
  showInNav: z.boolean().optional(),
  subcategories: z.array(subcategorySchema),
  curriculumFocus: z.array(curriculumPointSchema),
  upcomingPacks: z.array(upcomingPackSchema).optional(),
  faqs: z.array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  ),
});
export type CategoryConfig = z.infer<typeof categoryConfigSchema>;
