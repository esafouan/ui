import type { APIRoute } from "astro";

export const prerender = false;

const BREVO_CONTACTS_URL = "https://api.brevo.com/v3/contacts";
const DEFAULT_LIST_ID = 3;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type RuntimeEnv = Record<string, string | undefined>;

interface SubscribePayload {
  email?: unknown;
  firstName?: unknown;
  website?: unknown;
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

async function getCloudflareEnv(): Promise<RuntimeEnv> {
  // Dynamic specifier keeps `astro dev` working when the Cloudflare adapter is disabled.
  const cfModule = "cloudflare:workers";
  try {
    const mod = await import(/* @vite-ignore */ cfModule);
    if (mod && typeof mod.env === "object" && mod.env !== null) {
      return mod.env as RuntimeEnv;
    }
  } catch {
    // Expected in local `astro dev` without Cloudflare adapter
  }
  return {};
}

function pickEnv(cfEnv: RuntimeEnv, keys: string[]): string | undefined {
  for (const key of keys) {
    const cfValue = cfEnv[key];
    if (typeof cfValue === "string" && cfValue.trim().length > 0) {
      return cfValue.trim();
    }
  }

  if (typeof process !== "undefined" && process.env) {
    try {
      // Load local `.env` into `process.env` during `astro dev` without baking secrets at build time.
      const nodeProcess = process as typeof process & { loadEnvFile?: (path?: string) => void };
      nodeProcess.loadEnvFile?.();
    } catch {
      // `.env` missing or running outside Node dev server
    }

    const processEnv = process.env as RuntimeEnv;
    for (const key of keys) {
      const value = processEnv[key];
      if (typeof value === "string" && value.trim().length > 0) {
        return value.trim();
      }
    }
  }

  return undefined;
}

async function parseRequestBody(request: Request): Promise<SubscribePayload> {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";

  if (contentType.includes("application/json")) {
    const data = await request.json();
    return typeof data === "object" && data !== null ? (data as SubscribePayload) : {};
  }

  if (
    contentType.includes("application/x-www-form-urlencoded") ||
    contentType.includes("multipart/form-data")
  ) {
    const formData = await request.formData();
    return {
      email: formData.get("email") ?? formData.get("email_address"),
      firstName: formData.get("firstName") ?? formData.get("fields[first_name]"),
      website: formData.get("website"),
    };
  }

  return {};
}

export const POST: APIRoute = async ({ request }) => {
  let payload: SubscribePayload;
  try {
    payload = await parseRequestBody(request);
  } catch {
    return jsonResponse({ ok: false, error: "Invalid request payload." }, 400);
  }

  // Honeypot check: silently succeed for bots without calling Brevo
  const honeypot = typeof payload.website === "string" ? payload.website.trim() : "";
  if (honeypot.length > 0) {
    return jsonResponse({
      ok: true,
      message: "You're subscribed! Check your inbox for fresh printable ideas.",
    });
  }

  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return jsonResponse(
      { ok: false, error: "Please enter a valid email address." },
      400,
    );
  }

  const firstName =
    typeof payload.firstName === "string" ? payload.firstName.trim().slice(0, 100) : "";

  const cfEnv = await getCloudflareEnv();
  const apiKey = pickEnv(cfEnv, ["BREVO_API_KEY", "brevo_api"]);
  if (!apiKey) {
    console.error("[subscribe] Missing BREVO_API_KEY / brevo_api environment variable.");
    return jsonResponse(
      { ok: false, error: "Newsletter signup is temporarily unavailable." },
      500,
    );
  }

  const rawListId = pickEnv(cfEnv, ["BREVO_LIST_ID"]);
  const parsedListId = rawListId ? Number.parseInt(rawListId, 10) : DEFAULT_LIST_ID;
  const listId = Number.isFinite(parsedListId) && parsedListId > 0 ? parsedListId : DEFAULT_LIST_ID;

  const brevoBody: Record<string, unknown> = {
    email,
    listIds: [listId],
    updateEnabled: true,
  };

  if (firstName.length > 0) {
    brevoBody.attributes = { FIRSTNAME: firstName };
  }

  try {
    const brevoResponse = await fetch(BREVO_CONTACTS_URL, {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify(brevoBody),
    });

    if (brevoResponse.ok || brevoResponse.status === 201 || brevoResponse.status === 204) {
      return jsonResponse({
        ok: true,
        message: "You're subscribed! Check your inbox for fresh printable ideas.",
      });
    }

    const errorText = await brevoResponse.text().catch(() => "");
    console.error("[subscribe] Brevo API error:", brevoResponse.status, errorText);

    if (brevoResponse.status === 400) {
      return jsonResponse(
        { ok: false, error: "Please enter a valid email address and try again." },
        400,
      );
    }

    return jsonResponse(
      { ok: false, error: "Could not complete signup right now. Please try again shortly." },
      502,
    );
  } catch (err) {
    console.error("[subscribe] Network error calling Brevo:", err);
    return jsonResponse(
      { ok: false, error: "Connection error. Please try again in a moment." },
      502,
    );
  }
};
