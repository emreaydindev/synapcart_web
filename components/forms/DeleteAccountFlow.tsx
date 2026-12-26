"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CenteredCard } from "@/components/CenteredCard";
import { LanguageLink } from "@/components/LanguageLink";
import { postJson, RequestError } from "@/lib/api";
import { localePath, type Locale } from "@/lib/locale";
import { deleteAccountText } from "./deleteAccountText";
import styles from "./forms.module.css";

type Status = "idle" | "loading" | "done" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** The server's messages are Turkish, so the English page picks its text by status code. */
function errorText(err: unknown, locale: Locale): string {
  const t = deleteAccountText[locale];
  if (locale === "tr") return err instanceof Error ? err.message : t.genericError;
  const status = err instanceof RequestError ? err.status : -1;
  if (status === 0) return "Couldn’t reach the server. Check your internet connection and try again.";
  if (status === 400) return "This link is invalid, already used or expired.";
  if (status === 422) return t.request.invalidEmail;
  if (status === 429) return "Too many attempts. Please wait a little and try again.";
  if (status >= 500) return "The server isn’t responding right now. Please try again in a few minutes.";
  return t.genericError;
}

export function DeleteAccountFlow({ locale }: { locale: Locale }) {
  const token = useSearchParams().get("token");
  return token ? <ConfirmDeletion token={token} locale={locale} /> : <RequestDeletion locale={locale} />;
}

function DeletedData({ locale }: { locale: Locale }) {
  const t = deleteAccountText[locale];
  return (
    <div className={styles.infoBox}>
      <p className={styles.infoTitle}>{t.deletedTitle}</p>
      <ul className={styles.infoList}>
        {t.deletedItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className={styles.infoNote}>{t.note}</p>
    </div>
  );
}

function RequestDeletion({ locale }: { locale: Locale }) {
  const { request: t, home, homeLabel } = deleteAccountText[locale];
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!EMAIL_RE.test(email.trim())) {
      setError(t.invalidEmail);
      return;
    }
    setStatus("loading");
    try {
      await postJson("/api/v1/auth/delete-request", { email: email.trim() });
      setStatus("done");
    } catch (err) {
      setError(errorText(err, locale));
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <CenteredCard title={t.sentTitle} subtitle={t.sent} homeLabel={homeLabel}>
        <div className={styles.stack}>
          <p className={`muted ${styles.center}`}>{t.sentNote}</p>
          <button type="button" className="btn btn-secondary btn-block" onClick={() => setStatus("idle")}>
            {t.another}
          </button>
          <Link href="/" className="btn btn-secondary btn-block">
            {home}
          </Link>
        </div>
      </CenteredCard>
    );
  }

  return (
    <CenteredCard wide title={t.title} subtitle={t.subtitle} homeLabel={homeLabel}>
      <div className={styles.stack}>
        <section aria-labelledby="uygulamada" className={styles.option}>
          <h2 id="uygulamada" className={styles.optionTitle}>
            {t.inApp}
          </h2>
          <ol className={styles.steps}>
            {t.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </section>

        <div className={styles.divider}>
          <span>{t.or}</span>
        </div>

        <section aria-labelledby="web-ile" className={styles.option}>
          <h2 id="web-ile" className={styles.optionTitle}>
            {t.onWeb}
          </h2>
          <p className="muted">{t.onWebText}</p>
          <form onSubmit={submit} className={styles.form} noValidate>
            <div className="field">
              <label htmlFor="email">{t.email}</label>
              <input
                id="email"
                className="input"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder={t.placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!error || undefined}
                aria-describedby={error ? "email-error" : undefined}
                required
              />
            </div>
            <div aria-live="polite" id="email-error">
              {error && (
                <p className="alert alert-error" role="alert">
                  {error}
                </p>
              )}
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={status === "loading"}>
              {status === "loading" ? (
                <>
                  <span className="spinner" aria-hidden="true" /> {t.submitting}
                </>
              ) : (
                t.submit
              )}
            </button>
          </form>
        </section>

        <DeletedData locale={locale} />
        <p className={styles.center}>
          <LanguageLink path="/delete-account" locale={locale} />
        </p>
      </div>
    </CenteredCard>
  );
}

function ConfirmDeletion({ token, locale }: { token: string; locale: Locale }) {
  const { confirm: t, home, homeLabel } = deleteAccountText[locale];
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [understood, setUnderstood] = useState(false);

  const confirm = async () => {
    setError("");
    setStatus("loading");
    try {
      await postJson("/api/v1/auth/delete-confirm", { token });
      setStatus("done");
    } catch (err) {
      setError(errorText(err, locale));
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <CenteredCard title={t.doneTitle} subtitle={t.done} homeLabel={homeLabel}>
        <div className={styles.stack}>
          <div className={styles.successIcon} aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <Link href="/" className="btn btn-secondary btn-block">
            {home}
          </Link>
        </div>
      </CenteredCard>
    );
  }

  const expired = status === "error";

  return (
    <CenteredCard title={t.title} subtitle={t.subtitle} homeLabel={homeLabel}>
      <div className={styles.stack}>
        <DeletedData locale={locale} />
        <label className={styles.check}>
          <input type="checkbox" checked={understood} onChange={(e) => setUnderstood(e.target.checked)} />
          <span>{t.understood}</span>
        </label>
        <div aria-live="polite">
          {error && (
            <p className="alert alert-error" role="alert">
              {error}
            </p>
          )}
        </div>
        <button
          type="button"
          className="btn btn-danger btn-block"
          onClick={confirm}
          disabled={!understood || status === "loading"}
        >
          {status === "loading" ? (
            <>
              <span className="spinner" aria-hidden="true" /> {t.submitting}
            </>
          ) : (
            t.submit
          )}
        </button>
        {expired && (
          <Link href={localePath("/delete-account", locale)} className="btn btn-secondary btn-block">
            {t.newLink}
          </Link>
        )}
        <Link href="/" className={styles.textLink}>
          {t.cancel}
        </Link>
        <p className={styles.center}>
          <LanguageLink path="/delete-account" locale={locale} query={`?token=${encodeURIComponent(token)}`} />
        </p>
      </div>
    </CenteredCard>
  );
}
