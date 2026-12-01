import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { printableArticleSchema } from "@/lib/schemas/printableArticleSchema";

// Strongly typed Articles / Printables schema supporting automated JSON inputs, MD, and MDX
const printablesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx,json}", base: "src/content/printables" }),
  schema: printableArticleSchema,
});

export const collections = {
  printables: printablesCollection,
};
