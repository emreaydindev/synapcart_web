import type { Metadata } from "next";

/** Turkish pages live at the root and English ones under /en. Only the landing page has no English version. */
export type Locale = "tr" | "en";

export const TRANSLATED_PATHS = ["/privacy", "/terms", "/support", "/delete-account", "/reset-password", "/verify-email"] as const;
export type TranslatedPath = (typeof TRANSLATED_PATHS)[number];

export const localePath = (path: TranslatedPath, locale: Locale) => (locale === "en" ? `/en${path}` : path);

/** Canonical URL plus hreflang links between the two versions of a page. */
export const alternatesFor = (path: TranslatedPath, locale: Locale): Metadata["alternates"] => ({
  canonical: localePath(path, locale),
  languages: { tr: path, en: localePath(path, "en"), "x-default": path },
});
