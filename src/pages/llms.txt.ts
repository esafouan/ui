import type { APIRoute } from "astro";
import { renderLlmsTxt } from "@/lib/utils/geoFeed";

export const prerender = true;

export const GET: APIRoute = async () => {
  const body = await renderLlmsTxt("en");
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
