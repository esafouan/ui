import type { APIRoute } from "astro";
import { NON_DEFAULT_LOCALES, type Locale } from "@/i18n/locales";
import { renderLlmsFullTxt } from "@/lib/utils/geoFeed";

export const prerender = true;

export function getStaticPaths() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ params: { locale } }));
}

export const GET: APIRoute = async ({ params }) => {
  const locale = (params.locale || "fr") as Locale;
  const body = await renderLlmsFullTxt(locale);
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
