export const SUPPORTED_LOCALES = ["en", "fr", "de", "es"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const NON_DEFAULT_LOCALES: readonly Exclude<Locale, "en">[] = ["fr", "de", "es"];

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  ogLocale: string;
  schemaLang: string;
  rssLang: string;
  shortLabel: string;
  nativeName: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    schemaLang: "en-US",
    rssLang: "en-us",
    shortLabel: "EN",
    nativeName: "English",
  },
  fr: {
    code: "fr",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    schemaLang: "fr-FR",
    rssLang: "fr-fr",
    shortLabel: "FR",
    nativeName: "Français",
  },
  de: {
    code: "de",
    htmlLang: "de",
    ogLocale: "de_DE",
    schemaLang: "de-DE",
    rssLang: "de-de",
    shortLabel: "DE",
    nativeName: "Deutsch",
  },
  es: {
    code: "es",
    htmlLang: "es",
    ogLocale: "es_ES",
    schemaLang: "es-ES",
    rssLang: "es-es",
    shortLabel: "ES",
    nativeName: "Español",
  },
};

const NON_TRANSLATED_PREFIXES = [
  "/privacy-policy",
  "/terms-of-use",
  "/disclaimer",
  "/affiliate-disclosure",
  "/copyright-and-dmca",
  "/api",
  "/images",
  "/sitemap",
];

/**
 * Extracts a supported locale from a pathname prefix, defaulting to "en".
 */
export function getLocaleFromPath(pathname: string): Locale {
  const match = (pathname || "/").match(/^\/(fr|de|es)(?:\/|$)/i);
  if (match) {
    return match[1].toLowerCase() as Locale;
  }
  return DEFAULT_LOCALE;
}

/**
 * Strips any leading /fr, /de, or /es prefix and returns a normalized leading-slash path.
 */
export function stripLocaleFromPath(pathname: string): string {
  const clean = (pathname || "/").replace(/^\/(fr|de|es)(?=\/|$)/i, "");
  return clean === "" ? "/" : clean.startsWith("/") ? clean : `/${clean}`;
}

/**
 * Maps a root path (e.g. "/about/", "/animal-printables/") to a target locale URL.
 */
export function localizePath(rawPath: string, locale: Locale): string {
  if (!rawPath) return locale === DEFAULT_LOCALE ? "/" : `/${locale}/`;
  if (/^https?:\/\//i.test(rawPath) || rawPath.startsWith("mailto:") || rawPath.startsWith("#")) {
    return rawPath;
  }

  const hashIdx = rawPath.indexOf("#");
  const hash = hashIdx >= 0 ? rawPath.slice(hashIdx) : "";
  const withoutHash = hashIdx >= 0 ? rawPath.slice(0, hashIdx) : rawPath;

  const queryIdx = withoutHash.indexOf("?");
  const query = queryIdx >= 0 ? withoutHash.slice(queryIdx) : "";
  const pathPart = queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash;

  const basePath = stripLocaleFromPath(pathPart);

  if (NON_TRANSLATED_PREFIXES.some((prefix) => basePath.startsWith(prefix))) {
    return `${basePath}${query}${hash}`;
  }

  const localized =
    locale === DEFAULT_LOCALE
      ? basePath
      : basePath === "/"
        ? `/${locale}/`
        : `/${locale}${basePath}`;

  return `${localized}${query}${hash}`;
}

/**
 * Returns true if the current path supports localized EN/FR/DE/ES counterparts for hreflang.
 */
export function supportsAlternates(pathname: string): boolean {
  const base = stripLocaleFromPath(pathname);
  if (base === "/404" || base === "/404.html" || base.endsWith("/print/")) return false;
  return !NON_TRANSLATED_PREFIXES.some((prefix) => base.startsWith(prefix));
}
