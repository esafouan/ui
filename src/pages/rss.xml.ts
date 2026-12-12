import type { APIRoute } from "astro";
import { renderRssXml } from "@/lib/utils/geoFeed";

export const prerender = true;

export const GET: APIRoute = async () => {
  const body = await renderRssXml("en");
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
