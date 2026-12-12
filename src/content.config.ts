import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { printableArticleSchema } from "@/lib/schemas/printableArticleSchema";

// Strongly typed Articles / Printables schema supporting localized EN/FR/DE/ES MDX entries
const printablesCollection = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx,json}",
    base: "src/content/printables",
    generateId: ({ entry }) => entry.replace(/\.(md|mdx|json)$/i, ""),
  }),
  schema: printableArticleSchema,
});

export const collections = {
  printables: printablesCollection,
};
