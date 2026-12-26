import Link from "next/link";
import type { Locale } from "@/lib/locale";
import { nav, navEn, site } from "@/lib/site";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label={en ? "SynapCart home page (Turkish)" : "SynapCart ana sayfa"}>
          <Logo size={30} />
        </Link>
        <nav aria-label={en ? "Main menu" : "Ana menü"} className={styles.nav}>
          {(en ? navEn : nav).map((item) => (
            <Link key={item.href} href={item.href} className={styles.link}>
              {item.label}
            </Link>
          ))}
        </nav>
        {(site.appStoreLive || site.playStoreLive) && (
          <Link href="/#indir" className={`btn btn-primary ${styles.cta}`}>
            {en ? "Get the app" : "Uygulamayı indir"}
          </Link>
        )}
      </div>
    </header>
  );
}
