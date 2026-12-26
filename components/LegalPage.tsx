import type { Locale, TranslatedPath } from "@/lib/locale";
import { LanguageLink } from "./LanguageLink";
import styles from "./LegalPage.module.css";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

/** Long-form document layout with a table of contents (privacy, terms, support). */
export function LegalPage({
  path,
  locale = "tr",
  title,
  intro,
  updated,
  sections,
}: {
  path: TranslatedPath;
  locale?: Locale;
  title: string;
  intro?: React.ReactNode;
  updated?: string;
  sections: LegalSection[];
}) {
  const en = locale === "en";
  const contents = en ? "Contents" : "İçindekiler";
  return (
    <div className={`container ${styles.wrap}`}>
      <header className={styles.head}>
        <h1>{title}</h1>
        {updated && <p className={styles.updated}>{en ? "Last updated" : "Son güncelleme"}: {updated}</p>}
        {intro && <div className={styles.intro}>{intro}</div>}
        <p className={styles.language}>
          <LanguageLink path={path} locale={locale} />
        </p>
      </header>
      <div className={styles.layout}>
        <nav className={styles.toc} aria-label={contents}>
          <p className={styles.tocTitle}>{contents}</p>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className={styles.prose}>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
              <h2 id={`${s.id}-h`}>
                <span className={styles.num}>{i + 1}.</span> {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
