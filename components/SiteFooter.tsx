import Link from "next/link";
import type { Locale } from "@/lib/locale";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import styles from "./SiteFooter.module.css";

const groups = [
  {
    title: "Ürün",
    links: [
      { href: "/#ozellikler", label: "Özellikler" },
      { href: "/#fiyatlandirma", label: "Fiyatlandırma" },
      { href: "/#sss", label: "Sık sorulan sorular" },
    ],
  },
  {
    title: "Yardım",
    links: [
      { href: "/support", label: "Destek" },
      { href: "/delete-account", label: "Hesabı sil" },
      { href: `mailto:${site.supportEmail}`, label: site.supportEmail },
    ],
  },
  {
    title: "Yasal",
    links: [
      { href: "/privacy", label: "Gizlilik Politikası" },
      { href: "/terms", label: "Kullanım Koşulları" },
    ],
  },
];

const groupsEn = [
  {
    title: "Help",
    links: [
      { href: "/en/support", label: "Support" },
      { href: "/en/delete-account", label: "Delete account" },
      { href: `mailto:${site.supportEmail}`, label: site.supportEmail },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/en/privacy", label: "Privacy Policy" },
      { href: "/en/terms", label: "Terms of Use" },
    ],
  },
];

export function SiteFooter({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <Logo size={28} />
          <p className="muted">
            {en
              ? "Your AI shopping assistant. Say what you're looking for and SynapCart does the rest."
              : "Yapay zekâ destekli alışveriş asistanın. Ne aradığını söyle, gerisini SynapCart halletsin."}
          </p>
        </div>
        {(en ? groupsEn : groups).map((g) => (
          <nav key={g.title} aria-label={g.title} className={styles.group}>
            <h2 className={styles.title}>{g.title}</h2>
            <ul>
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={styles.link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className={`container ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} SynapCart</span>
        <span>
          {en
            ? "Apple, the Apple logo and App Store are trademarks of Apple Inc. Google Play and the Google Play logo are trademarks of Google LLC."
            : "Apple, Apple logosu ve App Store, Apple Inc.'in ticari markalarıdır. Google Play ve Google Play logosu Google LLC'nin ticari markalarıdır."}
        </span>
      </div>
    </footer>
  );
}
