import type { Metadata } from "next";
import Link from "next/link";
import { CenteredCard } from "@/components/CenteredCard";
import { SITE_URL } from "@/lib/site";
import { jakarta } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sayfa bulunamadı · SynapCart",
};

/** 404 for every unknown URL. It bypasses both root layouts, so it speaks both languages. */
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={jakarta.variable}>
      <body>
        <main>
          <CenteredCard title="Sayfa bulunamadı" subtitle="Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Link href="/" className="btn btn-primary btn-block">
                Ana sayfaya dön
              </Link>
              <Link href="/support" className="btn btn-secondary btn-block">
                Destek
              </Link>
              <p lang="en" className="muted" style={{ textAlign: "center" }}>
                Page not found.{" "}
                <Link href="/en/support" className="lang-link">
                  Support in English
                </Link>
              </p>
            </div>
          </CenteredCard>
        </main>
      </body>
    </html>
  );
}
