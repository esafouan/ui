import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import AutoImport from "astro-auto-import";
import gtm from "astro-gtm-lite";
import { defineConfig, sharpImageService } from "astro/config";
import config from "./src/config/config.json";

const isDev = process.argv.includes('dev');
const useCloudflareAdapter = Boolean(process.env.CF_PAGES || process.env.CF_WORKERS || process.env.DEPLOY_CF);

// https://astro.build/config
export default defineConfig({
  site: config.site.base_url ? config.site.base_url : "https://yarnideas.com",
  base: config.site.base_path ? config.site.base_path : "/",
  trailingSlash: config.site.trailing_slash ? "always" : "never",
  output: "static",
  redirects: {
    "/farm-animal-worksheets/": "/animal-printables/farm-animal-worksheets/",
    "/cutting-practice-worksheets/": "/fine-motor-activities/cutting-practice-worksheets/",
    "/dinosaur-worksheets/": "/animal-printables/dinosaur-worksheets/",
  },
  adapter: useCloudflareAdapter ? cloudflare() : undefined,
  image: { service: sharpImageService() },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    react(),
    sitemap(),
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
