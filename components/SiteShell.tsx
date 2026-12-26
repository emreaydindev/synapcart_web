import { jakarta } from "@/app/fonts";
import type { Locale } from "@/lib/locale";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** The document around every page, shared by the Turkish and English root layouts. */
export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={jakarta.variable}>
      <body>
        <a href="#icerik" className="skip-link">
          {locale === "en" ? "Skip to content" : "İçeriğe geç"}
        </a>
        <SiteHeader locale={locale} />
        <main id="icerik">{children}</main>
        <SiteFooter locale={locale} />
      </body>
    </html>
  );
}
