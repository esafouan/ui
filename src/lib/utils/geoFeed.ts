import { getCollection, type CollectionEntry } from "astro:content";
import config from "@/config/config.json";
import { getArticlesForCategory } from "@/config/categories";
import { getLocalizedCategories, getLocalizedCategoryName } from "@/i18n/categories";
import {
  LOCALE_META,
  localizePath,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/i18n/locales";
import { getUI } from "@/i18n/ui";
import { isPrintableForLocale } from "@/lib/utils/contentFilters";
import { getCategoryUrl } from "@/lib/utils/categoryMap";
import { getPrintablePageCount } from "@/lib/utils/printableMeta";

export const SITE_URL = config.site.base_url.replace(/\/$/, "");

export interface PrintableGeoItem {
  entry: CollectionEntry<"printables">;
  locale: Locale;
  title: string;
  description: string;
  url: string;
  printUrl: string;
  categoryName: string;
  categoryUrl: string;
  ageRangeText: string;
  pageCount: number;
  publishedIso: string;
}

/**
 * Loads all published printable packs for a given locale sorted newest-first.
 */
export async function getGeoPrintables(locale: Locale = "en"): Promise<PrintableGeoItem[]> {
  const entries = await getCollection("printables", ({ data }) => isPrintableForLocale(data, locale));
  const sorted = [...entries].sort(
    (a, b) => new Date(b.data.publishedAt).getTime() - new Date(a.data.publishedAt).getTime()
  );

  return sorted.map((entry) => {
    const { title, description, slug, category, ageRange, ageGroup, publishedAt } = entry.data;
    const catPath = getCategoryUrl(category);
    const articlePath = localizePath(`${catPath}${slug}/`, locale);
    const localizedCatPath = localizePath(catPath, locale);
    const ui = getUI(locale);
    const ageRangeText =
      Array.isArray(ageRange) && ageRange.length > 0
        ? ageRange.join(", ")
        : ageGroup || ui.common.defaultAge;

    return {
      entry,
      locale,
      title,
      description,
      url: `${SITE_URL}${articlePath}`,
      printUrl: `${SITE_URL}${articlePath}print/`,
      categoryName: getLocalizedCategoryName(category, locale),
      categoryUrl: `${SITE_URL}${localizedCatPath}`,
      ageRangeText,
      pageCount: getPrintablePageCount(entry.data),
      publishedIso: new Date(publishedAt).toISOString(),
    };
  });
}

/**
 * Returns all localized category summaries with live published pack counts.
 */
export function getGeoCategories(items: PrintableGeoItem[], locale: Locale = "en") {
  const entries = items.map((i) => i.entry);
  return getLocalizedCategories(locale).map((cat) => ({
    name: cat.name,
    url: `${SITE_URL}${localizePath(cat.url, locale)}`,
    description: cat.shortDescription,
    count: getArticlesForCategory(cat.slug, entries).length,
  }));
}

/**
 * Normalizes single-string or array metadata fields into bullet lines.
 */
export function toMarkdownList(val: unknown): string[] {
  if (typeof val === "string") {
    const trimmed = val.trim();
    return trimmed ? [trimmed] : [];
  }
  if (Array.isArray(val)) {
    return val
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter(Boolean);
  }
  return [];
}

/**
 * Builds an llms.txt document for the specified locale (root EN also links to FR/DE/ES digests).
 */
export async function renderLlmsTxt(locale: Locale): Promise<string> {
  const items = await getGeoPrintables(locale);
  const categories = getGeoCategories(items, locale);
  const meta = LOCALE_META[locale];
  const ui = getUI(locale);
  const homeUrl = `${SITE_URL}${localizePath("/", locale)}`;
  const aboutUrl = `${SITE_URL}${localizePath("/about/", locale)}`;
  const llmsFullUrl = `${SITE_URL}${localizePath("/llms-full.txt", locale)}`;
  const rssUrl = `${SITE_URL}${localizePath("/rss.xml", locale)}`;

  const lines: string[] = [
    `# Wondoodle (${meta.nativeName}) — ${ui.meta.homeTitle}`,
    "",
    `> ${ui.meta.homeDescription} (${homeUrl})`,
    "",
    `Language: ${meta.nativeName} (${meta.schemaLang})`,
    "",
    "## Core Site Resources",
    `- [${ui.common.home}](${homeUrl}): ${ui.meta.homeDescription}`,
    `- [${ui.footer.aboutLink}](${aboutUrl}): ${ui.meta.aboutDescription}`,
    `- [Complete Content Digest (llms-full.txt)](${llmsFullUrl}): Full structured summaries and FAQs for all ${items.length} packs`,
    `- [RSS Feed](${rssUrl})`,
    `- [XML Sitemap](${SITE_URL}/sitemap-index.xml)`,
    "",
    "## Language Editions",
    ...SUPPORTED_LOCALES.map(
      (loc) =>
        `- **${LOCALE_META[loc].nativeName} (${LOCALE_META[loc].schemaLang})**: ${SITE_URL}${localizePath("/llms.txt", loc)} | ${SITE_URL}${localizePath("/llms-full.txt", loc)}`
    ),
    "",
    "## Categories",
    ...categories.map(
      (cat) => `- [${cat.name}](${cat.url}) (${cat.count} ${cat.count === 1 ? ui.common.pack : ui.common.packs}): ${cat.description}`
    ),
    "",
    `## All Published Printable Packs (${items.length})`,
    ...items.map(
      (item) =>
        `- [${item.title}](${item.url}) (${item.categoryName}, ${item.ageRangeText}, ${item.pageCount} ${ui.common.sheets}): ${item.description}`
    ),
  ];

  return lines.join("\n") + "\n";
}

/**
 * Builds an llms-full.txt knowledge digest for the specified locale.
 */
export async function renderLlmsFullTxt(locale: Locale): Promise<string> {
  const items = await getGeoPrintables(locale);
  const categories = getGeoCategories(items, locale);
  const meta = LOCALE_META[locale];
  const ui = getUI(locale);

  const sections: string[] = [
    `# Wondoodle (${meta.nativeName}) — Complete Printable Catalog & Knowledge Base`,
    "",
    `Source: ${SITE_URL}${localizePath("/", locale)}`,
    `Language: ${meta.nativeName} (${meta.schemaLang})`,
    `Published Printable Packs: ${items.length}`,
    "",
    "## Categories",
    ...categories.map((cat) => `- **${cat.name}** (${cat.url}) — ${cat.description} (${cat.count})`),
    "",
    "---",
  ];

  for (const item of items) {
    const d = item.entry.data;
    const whatsIncluded = toMarkdownList(d.whatsIncluded ?? d.whatIsIncluded);
    const whoFor = toMarkdownList(d.whoIsThisFor ?? d.whoIsItFor);
    const howTo = toMarkdownList(d.howToUse);
    const previews = d.worksheetImages || d.previewImages || d.gallery || [];
    const faqs = (d.faq && d.faq.length > 0 ? d.faq : d.faqs) || [];
    const body = (item.entry.body || "").trim();

    sections.push(`## ${item.title}`);
    sections.push("");
    sections.push(`- **URL:** ${item.url}`);
    sections.push(`- **Print URL:** ${item.printUrl}`);
    sections.push(`- **Language:** ${meta.schemaLang}`);
    sections.push(`- **Category:** ${item.categoryName} (${item.categoryUrl})`);
    sections.push(`- **Age Range:** ${item.ageRangeText}`);
    sections.push(`- **Sheets:** ${item.pageCount}`);
    sections.push(`- **Published:** ${item.publishedIso.slice(0, 10)}`);
    sections.push("");
    sections.push(item.description);

    if (previews.length > 0) {
      sections.push("");
      sections.push(`### ${ui.article.sheetPreview}`);
      previews.forEach((p: any, idx: number) => {
        sections.push(`${idx + 1}. ${p.caption || p.alt || `${ui.common.sheet} ${idx + 1}`}`);
      });
    }
    if (whatsIncluded.length > 0) {
      sections.push("");
      sections.push(`### ${ui.article.whatsIncluded}`);
      whatsIncluded.forEach((line) => sections.push(`- ${line}`));
    }
    if (whoFor.length > 0) {
      sections.push("");
      sections.push(`### ${ui.article.whoIsThisFor}`);
      whoFor.forEach((line) => sections.push(`- ${line}`));
    }
    if (howTo.length > 0) {
      sections.push("");
      sections.push(`### ${ui.article.howToUse}`);
      howTo.forEach((line, idx) => sections.push(`${idx + 1}. ${line}`));
    }
    if (body) {
      sections.push("");
      sections.push(body);
    }
    if (faqs.length > 0) {
      sections.push("");
      sections.push(`### ${ui.article.faqTitle}`);
      faqs.forEach((f) => {
        sections.push(`- **Q: ${f.question}**`);
        sections.push(`  A: ${f.answer}`);
      });
    }
    sections.push("");
    sections.push("---");
  }

  return sections.join("\n") + "\n";
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Builds an RSS 2.0 XML feed for the specified locale.
 */
export async function renderRssXml(locale: Locale): Promise<string> {
  const items = await getGeoPrintables(locale);
  const meta = LOCALE_META[locale];
  const ui = getUI(locale);
  const homeUrl = `${SITE_URL}${localizePath("/", locale)}`;
  const selfUrl = `${SITE_URL}${localizePath("/rss.xml", locale)}`;
  const nowRfc = new Date().toUTCString();

  const itemXml = items
    .map((item) => {
      const pubRfc = new Date(item.publishedIso).toUTCString();
      return [
        "    <item>",
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(item.url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(item.url)}</guid>`,
        `      <pubDate>${pubRfc}</pubDate>`,
        `      <category>${escapeXml(item.categoryName)}</category>`,
        `      <description>${escapeXml(`${item.description} (${item.ageRangeText}, ${item.pageCount} ${ui.common.sheets})`)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(ui.meta.homeTitle)}</title>
    <link>${homeUrl}</link>
    <description>${escapeXml(ui.meta.homeDescription)}</description>
    <language>${meta.rssLang}</language>
    <lastBuildDate>${nowRfc}</lastBuildDate>
    <atom:link href="${selfUrl}" rel="self" type="application/rss+xml" />
${itemXml}
  </channel>
</rss>
`;
}
