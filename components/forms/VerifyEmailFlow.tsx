"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CenteredCard } from "@/components/CenteredCard";
import { LanguageLink } from "@/components/LanguageLink";
import { OpenAppButton } from "@/components/OpenAppButton";
import { errorMessage, postJson } from "@/lib/api";
import type { Locale } from "@/lib/locale";
import styles from "./forms.module.css";
import { SuccessIcon } from "./SuccessIcon";

const text = {
  tr: {
    homeLabel: "SynapCart ana sayfa",
    title: "E-postanı doğrula",
    subtitle: "Asistanı kullanmaya başlamak için e-posta adresini onayla.",
    submit: "E-postamı doğrula",
    submitting: "Doğrulanıyor…",
    doneTitle: "E-posta adresin doğrulandı",
    done: "Artık uygulamaya dönüp asistana soru sorabilirsin.",
    openApp: "Uygulamayı aç",
    missing: "Bu doğrulama bağlantısı geçersiz veya eksik.",
    newLink: "Yeni bir bağlantı için uygulamada asistana bir soru yaz ve “Bağlantıyı tekrar gönder”e dokun.",
  },
  en: {
    homeLabel: "SynapCart home page (Turkish)",
    title: "Verify your email",
    subtitle: "Confirm your email address to start using the assistant.",
    submit: "Verify my email",
    submitting: "Verifying…",
    doneTitle: "Your email is verified",
    done: "You can go back to the app and ask the assistant a question.",
    openApp: "Open the app",
    missing: "This verification link is invalid or incomplete.",
    newLink: "For a new link, ask the assistant a question in the app and tap “Send the link again”.",
  },
};

/** Needs a tap: mail scanners open links by themselves, and must not verify an address. */
export function VerifyEmailFlow({ locale }: { locale: Locale }) {
  const t = text[locale];
  const token = useSearchParams().get("token");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState(token ? "" : t.missing);

  const verify = async () => {
    setError("");
    setStatus("loading");
    try {
      await postJson("/api/v1/auth/verify-email", { token }, locale);
      setStatus("done");
    } catch (err) {
      setError(errorMessage(err, locale));
      setStatus("idle");
    }
  };

  if (status === "done") {
    return (
      <CenteredCard title={t.doneTitle} subtitle={t.done} homeLabel={t.homeLabel}>
        <div className={styles.stack}>
          <SuccessIcon />
          <OpenAppButton label={t.openApp} />
        </div>
      </CenteredCard>
    );
  }

  return (
    <CenteredCard title={t.title} subtitle={t.subtitle} homeLabel={t.homeLabel}>
      <div className={styles.stack}>
        <div aria-live="polite">
          {error && (
            <p className="alert alert-error" role="alert">
              {error} {t.newLink}
            </p>
          )}
        </div>
        {token && (
          <button type="button" className="btn btn-primary btn-block" onClick={verify} disabled={status === "loading"}>
            {status === "loading" ? (
              <>
                <span className="spinner" aria-hidden="true" /> {t.submitting}
              </>
            ) : (
              t.submit
            )}
          </button>
        )}
        <p className={styles.center}>
          <LanguageLink path="/verify-email" locale={locale} query={token ? `?token=${encodeURIComponent(token)}` : ""} />
        </p>
      </div>
    </CenteredCard>
  );
}
