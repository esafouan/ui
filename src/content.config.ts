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

const imageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  width: z.number().optional(),
  height: z.number().optional(),
});

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const curatedPatternSchema = z.object({
  name: z.string().optional(),
  designer: z.string().optional(),
  url: z.string().url().optional(),
  isFree: z.boolean().optional(),
  price: z.string().optional(),
  difficulty: z.string().optional(),
  sizes: z.string().optional(),
  yarnWeight: z.string().optional(),
  hookSize: z.string().optional(),
  construction: z.string().optional(),
  bestFor: z.string().optional(),
  notes: z.string().optional(),
  magicData: z.string().optional(),
  image: imageSchema,
  imageSource: z.string().optional(), // Used if the image is from Etsy reviews or other external sources
});

// Patterns collection schema (now representing Roundups)
const patternsCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/patterns" }),
  schema: z.object({
    title: z.string(),
    description: z.string().min(120).max(170),
    slug: z.string(),
    category: z.enum([
      "Baby Clothes",
      "Baby Blankets",
      "Baby Shoes",
      "Baby Hats",
    ]),
    author: z.object({
      name: z.string(),
      url: z.string().url().optional(),
    }),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    featuredImage: imageSchema,
    curatedPatterns: z.array(curatedPatternSchema).optional(),
    
    // Single Pattern Fields
    isSinglePattern: z.boolean().default(false),
    difficulty: z.string().optional(),
    yarnWeight: z.string().optional(),
    hookSize: z.string().optional(),
    materials: z.array(z.string()).optional(),
    gauge: z.string().optional(),
    abbreviations: z.array(z.object({ short: z.string(), long: z.string() })).optional(),
    
    faq: z.array(faqSchema).default([]),
    pinterestPins: z.array(imageSchema).length(2).optional(),
    seo: z.object({
      metaTitle: z.string().min(30).max(60).optional(),
      metaDescription: z.string().min(120).max(170).optional(),
      keywords: z.array(z.string()).default([]),
    }).optional(),
  }),
});




// Export collections
export const collections = {
  about: aboutCollection,
  contact: contactCollection,
  pages: pagesCollection,
  patterns: patternsCollection,
};
