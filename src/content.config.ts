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

const stepSchema = z.object({
  number: z.number(),
  instruction: z.string(),
});

const stepGroupSchema = z.object({
  id: z.string(),
  title: z.string(),
  steps: z.array(stepSchema).min(1),
  image: imageSchema,
});

const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

// Patterns collection schema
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
    subStyle: z.string().optional(),
    difficulty: z.enum([
      "Beginner",
      "Easy",
      "Intermediate",
      "Advanced",
    ]),
    free: z.literal(true),
    language: z.string().default("en-US"),
    author: z.object({
      name: z.string(),
      url: z.string().url().optional(),
    }),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    ageRange: z.string().optional(),
    finishedSize: z.string().optional(),
    construction: z.string().optional(),
    yarn: z.object({
      name: z.string().optional(),
      weight: z.string(),
      amount: z.string().optional(),
      colors: z.array(z.string()).optional(),
    }),
    hook: z.object({
      size: z.string(),
      type: z.string().optional(),
    }),
    additionalMaterials: z.array(z.string()).default([]),
    gauge: z.string().optional(),
    abbreviations: z.array(
      z.object({
        abbreviation: z.string(),
        meaning: z.string(),
      })
    ).default([]),
    specialStitches: z.array(
      z.object({
        name: z.string(),
        abbreviation: z.string().optional(),
        instructions: z.string(),
      })
    ).default([]),
    featuredImage: imageSchema,
    middleImage: imageSchema.optional(),
    stepGroups: z.array(stepGroupSchema).min(1),
    tips: z.array(z.string()).default([]),
    notes: z.array(z.string()).default([]),
    faq: z.array(faqSchema).default([]),
    pinterestPins: z.array(imageSchema).length(2),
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
