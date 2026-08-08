import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// About collection schema
const aboutCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/about" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().optional(),
    what_i_do: z.object({
      title: z.string(),
      items: z.array(
        z.object({
          title: z.string(),
          description: z.string(),
        }),
      ),
    }),
  }),
});

// Contact collection schema
const contactCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/contact" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

// Authors collection schema
const authorsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/authors" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    image: z.string().optional(),
    description: z.string().optional(),
    social: z
      .object({
        facebook: z.url().optional(),
        x: z.url().optional(),
        instagram: z.url().optional(),
        linkedin: z.url().optional(),
        github: z.url().optional(),
        website: z.url().optional(),
        youtube: z.url().optional(),
      })
      .optional(),
  }),
});

// Posts collection schema
const postsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/posts" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    image: z.string().optional(),
    categories: z.array(z.string()).default(() => ["others"]),
    authors: z.array(z.string()).default(() => ["Admin"]),
    tags: z.array(z.string()).default(() => ["others"]),
    draft: z.boolean().optional(),
  }),
});

// Pages collection schema
const pagesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pages" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    layout: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

// Patterns collection schema (Data)
const patternsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{json,yaml,yml}", base: "src/content/patterns" }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    designer: z.string(),
    designerUrl: z.string().url(),
    sourceUrl: z.string().url(),
    category: z.enum(['Blanket', 'Clothes', 'Shoes']),
    subStyle: z.string(), // e.g. "Granny Square", "Cardigan", "Bootie"
    difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']),
    yarnWeight: z.string(),
    hookSize: z.string(),
    ageRange: z.string(),
    finishedSize: z.string().optional(),
    materials: z.array(z.string()).optional(),
    galleryImages: z.array(z.string()).optional(),
    pinterestPins: z.array(z.string()).optional(),
    relatedPatternIds: z.array(z.string()).optional(),
    free: z.boolean(),
    language: z.string(),
    hasVideo: z.boolean(),
    videoEmbeddable: z.boolean(),
    videoUrl: z.string().url().optional(),
    imageSource: z.enum(['own_generated', 'linked_only']),
    safetyNotes: z.string().optional(),
    lastChecked: z.coerce.date(),
  }),
});

// Roundups collection schema
const roundupsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/roundups" }),
  schema: z.object({
    title: z.string(),
    targetKeyword: z.string(),
    cluster: z.string(),
    description: z.string().optional(),
    image: z.string().optional(),
    readingTime: z.string().optional(),
    updatedDate: z.coerce.date().optional(),
    disclosureText: z.string().optional(),
    patternIds: z.array(z.string()),
    methodologyNote: z.string(),
    pinterestPins: z.array(z.string()).optional(),
    relatedRoundupIds: z.array(z.string()).optional(),
    relatedGuideIds: z.array(z.string()).optional(),
    lastReviewed: z.coerce.date(),
    author: z.string(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

// Pattern Articles collection schema
const patternArticlesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pattern-articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    image: z.string().optional(),
    targetKeyword: z.string(),
    cluster: z.string(),
    patternId: z.string(),
    readingTime: z.string().optional(),
    updatedDate: z.coerce.date().optional(),
    disclosureText: z.string().optional(),
    lastReviewed: z.coerce.date(),
    author: z.string(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

// Guides collection schema
const guidesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/guides" }),
  schema: z.object({
    title: z.string(),
    targetKeyword: z.string(),
    lastReviewed: z.coerce.date(),
    author: z.string(),
    sources: z.array(z.string().url()).optional(),
  }),
});

// Export collections
export const collections = {
  posts: postsCollection,
  about: aboutCollection,
  contact: contactCollection,
  authors: authorsCollection,
  pages: pagesCollection,
  patterns: patternsCollection,
  roundups: roundupsCollection,
  patternArticles: patternArticlesCollection,
  guides: guidesCollection,
};
