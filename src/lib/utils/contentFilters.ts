/**
 * Content filtering utilities for Wondoodle
 * Guarantees that draft, assets_pending, ready_for_review, or unapproved articles
 * are never published to live production routes or sitemaps.
 */

export interface PublishableItem {
  data: {
    status?: "draft" | "assets_pending" | "ready_for_review" | "approved" | "published";
    draft?: boolean;
    [key: string]: any;
  };
}

/**
 * Checks if a printable item is officially published.
 * Respects both modern `status === "published"` and legacy `!draft`.
 */
export function isPrintablePublished(data: {
  status?: string;
  draft?: boolean;
}): boolean {
  if (data.status) {
    return data.status === "published";
  }
  return !data.draft;
}

/**
 * Returns whether an article is in a pending/unverified state
 * (assets_pending, draft, ready_for_review, approved).
 */
export function isPrintablePending(data: {
  status?: string;
  draft?: boolean;
}): boolean {
  return !isPrintablePublished(data);
}

import type { Locale } from "@/i18n/locales";

/**
 * Checks if a printable item is published and matches a given locale.
 */
export function isPrintableForLocale(
  data: { status?: string; draft?: boolean; lang?: string },
  locale: Locale = "en"
): boolean {
  return isPrintablePublished(data) && (data.lang || "en") === locale;
}

/**
 * Filters an array of content collection items, returning only published items.
 */
export function filterPublishedPrintables<T extends PublishableItem>(items: T[]): T[] {
  return items.filter((item) => isPrintablePublished(item.data));
}
