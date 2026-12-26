import Link from "next/link";
import { localePath, type Locale, type TranslatedPath } from "@/lib/locale";

/** Link to the same page in the other language. `query` keeps e.g. a deletion token. */
export function LanguageLink({ path, locale, query = "" }: { path: TranslatedPath; locale: Locale; query?: string }) {
  const other: Locale = locale === "en" ? "tr" : "en";
  return (
    <Link href={localePath(path, other) + query} hrefLang={other} lang={other} className="lang-link">
      {other === "en" ? "Read in English" : "Türkçe oku"}
    </Link>
  );
}
