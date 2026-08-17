import { z } from 'astro/zod';

export const PatternCandidateSchema = z.object({
  title: z.string().describe("Title of the pattern"),
  designer: z.string().describe("Name of the designer"),
  designerUrl: z.string().url().describe("URL to the designer's main website or profile"),
  sourceUrl: z.string().url().describe("URL to the actual pattern page"),
  category: z.enum(['Blanket', 'Clothes', 'Shoes', 'Hats']).describe("Category of the item"),
  subStyle: z.string().describe("Sub style, e.g. Granny Square, Cardigan"),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe("Difficulty level"),
  yarnWeight: z.string().describe("Weight of the yarn used"),
  hookSize: z.string().describe("Hook size required"),
  ageRange: z.string().describe("Target age range (e.g. 0-3 months)"),
  free: z.boolean().describe("Whether the pattern is completely free"),
  language: z.string().describe("Language of the pattern"),
  hasVideo: z.boolean().describe("Whether a video tutorial is available"),
  videoUrl: z.string().url().optional().describe("URL to the video tutorial if available"),
  imageSource: z.enum(['own_generated', 'linked_only']).describe("Source rule for images"),
  notes: z.string().describe("Any extra research notes"),
});

export const ValidationResultSchema = z.object({
  status: z.enum(['VALID', 'INVALID', 'NEEDS_REVIEW']),
  reasons: z.array(z.string()).describe("List of reasons for the validation status"),
  candidate: PatternCandidateSchema.optional(),
});

export const EnrichedPatternSchema = PatternCandidateSchema.extend({
  style: z.string(),
  constructionType: z.string(),
  season: z.string(),
  intendedUse: z.string(),
  beginnerSuitability: z.string(),
  giftSuitability: z.string(),
  visualCharacteristics: z.string(),
  yarnConsiderations: z.string(),
  editorialSummary: z.string(),
  tags: z.array(z.string()),
});

export const ScrapedImageSchema = z.object({
  imageName: z.string().describe("Descriptive name of the image"),
  savedPath: z.string().describe("The local path where the image was successfully saved (e.g. public/images/hero.png)"),
  originalLink: z.string().url().describe("The URL to the original designer's image that was scraped"),
  type: z.enum(['featured', 'supporting', 'pinterest', 'social']).describe("Role of this image"),
});

export const ScraperResultSchema = z.object({
  images: z.array(ScrapedImageSchema),
});

export const SEOMetadataSchema = z.object({
  title: z.string(),
  metaDescription: z.string(),
  slug: z.string(),
  targetKeyword: z.string(),
  secondaryKeywords: z.array(z.string()),
  canonical: z.string().optional(),
});

export const InternalLinkSchema = z.object({
  text: z.string(),
  url: z.string(),
  type: z.enum(['pattern', 'roundup', 'guide']),
});

export const QAResultSchema = z.object({
  status: z.enum(['PASS', 'FAIL']),
  issues: z.array(z.string()),
});

// --- ASTRO FRONTMATTER SCHEMAS ---
// The writer/publisher must ensure the generated MDX frontmatter matches these precisely.

export const ArticleFrontmatterSchema = z.object({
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
});

export const RoundupFrontmatterSchema = z.object({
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
});
