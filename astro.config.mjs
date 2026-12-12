import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import AutoImport from "astro-auto-import";
import gtm from "astro-gtm-lite";
import { defineConfig, sharpImageService } from "astro/config";
import fs from "node:fs";
import path from "node:path";
import config from "./src/config/config.json";

const isDev = process.argv.includes('dev');

function getPopulatedRoutes() {
  const taxonomy = new Set();
  const articles = new Set();
  const contentDir = path.resolve("./src/content/printables");
  if (!fs.existsSync(contentDir)) return { taxonomy, articles };

  const normalize = (s = "") =>
    s.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");

  for (const dir of fs.readdirSync(contentDir)) {
    const file = path.join(contentDir, dir, "article.mdx");
    if (!fs.existsSync(file)) continue;
    const raw = fs.readFileSync(file, "utf8");
    const fm = raw.match(/^---\s*\n([\s\S]*?)\n---/)?.[1] || "";
    const status = fm.match(/^status:\s*["']?([^"'\n]+)["']?/m)?.[1]?.trim();
    const draft = fm.match(/^draft:\s*(true|false)/m)?.[1];
    const published = status ? status === "published" : draft !== "true";
    if (!published) continue;

    const category = fm.match(/^category:\s*["']?([^"'\n]+)["']?/m)?.[1]?.trim();
    const slug = fm.match(/^slug:\s*["']?([^"'\n]+)["']?/m)?.[1]?.trim();
    const sub = fm.match(/^subcategory:\s*["']?([^"'\n]+)["']?/m)?.[1]?.trim();
    const noindex = fm.match(/^\s*noindex:\s*(true|false)/m)?.[1] === "true";
    if (noindex || !category) continue;

    taxonomy.add(`/${category}/`);
    if (sub) taxonomy.add(`/${category}/${normalize(sub)}/`);
    if (slug) articles.add(`/${category}/${slug}/`);
  }
  return { taxonomy, articles };
}

const { taxonomy: populatedTaxonomyPaths, articles: publishedArticlePaths } = getPopulatedRoutes();
const categoriesRaw = fs.readFileSync(path.resolve("./src/config/categories.ts"), "utf8");
const knownSubcategorySlugs = new Set([...categoriesRaw.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]));
const excludedExactPaths = new Set([
  "/search/",
  "/privacy-policy/",
  "/terms-of-use/",
  "/disclaimer/",
  "/affiliate-disclosure/",
  "/copyright-and-dmca/",
]);
const taxonomyCategories = new Set([
  "animal-printables",
  "fine-motor-activities",
  "alphabet-and-numbers",
  "preschool-worksheets",
  "coloring-and-crafts",
  "seasonal-activities",
]);

// https://astro.build/config
export default defineConfig({
  site: config.site.base_url ? config.site.base_url : "https://yarnideas.com",
  base: config.site.base_path ? config.site.base_path : "/",
  trailingSlash: config.site.trailing_slash ? "always" : "never",
  output: "static",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr", "de", "es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    "/farm-animal-worksheets/": "/animal-printables/farm-animal-worksheets/",
    "/cutting-practice-worksheets/": "/fine-motor-activities/cutting-practice-worksheets/",
    "/dinosaur-worksheets/": "/animal-printables/dinosaur-worksheets/",
  },
  adapter: isDev ? undefined : cloudflare(),
  image: { service: sharpImageService() },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: "en",
        locales: {
          en: "en-US",
          fr: "fr-FR",
          de: "de-DE",
          es: "es-ES",
        },
      },
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname.endsWith("/print/")) return false;
        const strippedPath = pathname.replace(/^\/(fr|de|es)(?=\/|$)/i, "") || "/";
        if (excludedExactPaths.has(strippedPath)) return false;

        const segments = strippedPath.split("/").filter(Boolean);
        if (segments.length >= 1 && taxonomyCategories.has(segments[0])) {
          if (segments.length === 1) {
            return populatedTaxonomyPaths.has(`/${segments[0]}/`);
          }
          if (segments.length === 2) {
            if (publishedArticlePaths.has(strippedPath)) return true;
            if (knownSubcategorySlugs.has(segments[1])) {
              return populatedTaxonomyPaths.has(`/${segments[0]}/${segments[1]}/`);
            }
          }
        }
        return true;
      },
    }),
    AutoImport({
      imports: [
        "@/shortcodes/Button",
        "@/shortcodes/Accordion",
        "@/shortcodes/Notice",
        "@/shortcodes/Video",
        "@/shortcodes/Youtube",
        "@/shortcodes/Tabs",
        "@/shortcodes/Tab",
      ],
    }),
    mdx(),
    gtm({
      enable: config.google_tag_manager.enable,
      id: config.google_tag_manager.gtm_id,
      devMode: true,
    }),
  ],
  markdown: {
    processor: unified(),
    shikiConfig: { theme: "one-dark-pro", wrap: true },
  },
});
