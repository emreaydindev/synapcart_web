"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CenteredCard } from "@/components/CenteredCard";
import { LanguageLink } from "@/components/LanguageLink";
import { OpenAppButton } from "@/components/OpenAppButton";
import { PasswordInput } from "@/components/PasswordInput";
import { errorMessage, postJson, RequestError } from "@/lib/api";
import type { Locale } from "@/lib/locale";
import styles from "./forms.module.css";
import { SuccessIcon } from "./SuccessIcon";

const tr = {
  homeLabel: "SynapCart ana sayfa",
  home: "Ana sayfaya dön",
  rules: ["En az 8 karakter", "En az bir harf", "En az bir rakam"],
  rulesLabel: "Şifre kuralları",
  met: " (karşılandı)",
  notMet: " (karşılanmadı)",
  badLink: "Bu sıfırlama bağlantısı geçersiz veya eksik.",
  weak: "Şifre en az 8 karakter olmalı ve harf ile rakam içermeli.",
  tooLong: "Şifre çok uzun.",
  mismatch: "Şifreler eşleşmiyor.",
  title: "Yeni şifre belirle",
  subtitle: "Hesabın için güçlü bir şifre oluştur.",
  password: "Yeni şifre",
  passwordHint: "En az 8 karakter",
  repeat: "Şifre tekrar",
  repeatHint: "Şifreyi tekrar gir",
  show: "Şifreyi göster",
  hide: "Şifreyi gizle",
  submit: "Şifremi güncelle",
  submitting: "Güncelleniyor…",
  doneTitle: "Şifren güncellendi",
  done: "Yeni şifrenle uygulamaya giriş yapabilirsin. Güvenliğin için diğer tüm oturumların kapatıldı.",
  openApp: "Uygulamayı aç",
  newTitle: "Yeni bağlantı iste",
  newSubtitle: "Şifre sıfırlama bağlantıları tek kullanımlıktır ve 1 saat geçerlidir.",
  email: "E-posta",
  emailHint: "ornek@eposta.com",
  invalidEmail: "Geçerli bir e-posta adresi gir.",
  send: "Yeni bağlantı gönder",
  sending: "Gönderiliyor…",
  sentTitle: "E-postanı kontrol et",
  sent: "Bu e-posta adresiyle bir hesap varsa yeni bir bağlantı gönderdik.",
  sentNote: "Yeni bağlantı 1 saat geçerlidir. E-posta gelmediyse spam klasörüne bak.",
};

const en: typeof tr = {
  homeLabel: "SynapCart home page (Turkish)",
  home: "Back to the home page",
  rules: ["At least 8 characters", "At least one letter", "At least one digit"],
  rulesLabel: "Password rules",
  met: " (met)",
  notMet: " (not met)",
  badLink: "This reset link is invalid or incomplete.",
  weak: "The password must be at least 8 characters and contain letters and digits.",
  tooLong: "The password is too long.",
  mismatch: "The passwords don’t match.",
  title: "Set a new password",
  subtitle: "Create a strong password for your account.",
  password: "New password",
  passwordHint: "At least 8 characters",
  repeat: "Repeat password",
  repeatHint: "Enter the password again",
  show: "Show password",
  hide: "Hide password",
  submit: "Update my password",
  submitting: "Updating…",
  doneTitle: "Your password is updated",
  done: "You can log in to the app with your new password. For your security, all your other sessions were signed out.",
  openApp: "Open the app",
  newTitle: "Request a new link",
  newSubtitle: "Password reset links work once and are valid for 1 hour.",
  email: "Email",
  emailHint: "you@example.com",
  invalidEmail: "Enter a valid email address.",
  send: "Send a new link",
  sending: "Sending…",
  sentTitle: "Check your email",
  sent: "If there is an account with this email address, we sent it a new link.",
  sentNote: "The new link is valid for 1 hour. If nothing arrives, check your spam folder.",
};

const texts: Record<Locale, typeof tr> = { tr, en };

// Mirrors the backend's validate_new_password: 8–72 bytes, at least one letter and one digit.
const rules = [(p: string) => p.length >= 8, (p: string) => /\p{L}/u.test(p), (p: string) => /\d/.test(p)];
const tooLong = (p: string) => new TextEncoder().encode(p).length > 72;

type Status = "idle" | "loading" | "success" | "error";

export function ResetPasswordFlow({ locale }: { locale: Locale }) {
  const token = useSearchParams().get("token");
  const [linkProblem, setLinkProblem] = useState<string | null>(token ? null : texts[locale].badLink);

  if (linkProblem) return <RequestNewLink reason={linkProblem} locale={locale} />;
  return <ResetForm token={token!} locale={locale} onLinkProblem={setLinkProblem} />;
}

function ResetForm({ token, locale, onLinkProblem }: { token: string; locale: Locale; onLinkProblem: (msg: string) => void }) {
  const t = texts[locale];
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const passed = rules.map((test) => test(password));
  const score = passed.filter(Boolean).length;
  const mismatch = confirm.length > 0 && confirm !== password;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (score < rules.length) {
      setError(t.weak);
      return;
    }
    if (tooLong(password)) {
      setError(t.tooLong);
      return;
    }
    if (password !== confirm) {
      setError(t.mismatch);
      return;
    }
    setStatus("loading");
    try {
      await postJson("/api/v1/auth/reset-password", { token, new_password: password }, locale);
      setStatus("success");
    } catch (err) {
      // 400 = invalid or expired link, which can't be retried; offer a new one instead.
      if (err instanceof RequestError && err.status === 400) {
        onLinkProblem(err.message);
        return;
      }
      setError(errorMessage(err, locale));
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <CenteredCard title={t.doneTitle} subtitle={t.done} homeLabel={t.homeLabel}>
        <div className={styles.stack}>
          <SuccessIcon />
          <OpenAppButton label={t.openApp} />
          <Link href="/" className={styles.textLink}>
            {t.home}
          </Link>
        </div>
      </CenteredCard>
    );
  }

  const meterColor = ["var(--outline)", "var(--error)", "var(--warning)", "var(--primary)"][score];

  return (
    <CenteredCard title={t.title} subtitle={t.subtitle} homeLabel={t.homeLabel}>
      <form onSubmit={submit} className={styles.form} noValidate>
        <PasswordInput
          id="new-password"
          label={t.password}
          value={password}
          onChange={setPassword}
          placeholder={t.passwordHint}
          showLabel={t.show}
          hideLabel={t.hide}
          describedBy="password-rules"
          invalid={status === "error" && score < rules.length}
        />
        <div className={styles.strength}>
          <div className={styles.meter} aria-hidden="true">
            <div className={styles.meterFill} style={{ width: `${(score / rules.length) * 100}%`, background: meterColor }} />
          </div>
          <ul id="password-rules" className={styles.rules} aria-label={t.rulesLabel}>
            {t.rules.map((label, i) => (
              <li key={label} className={passed[i] ? styles.ruleOk : undefined}>
                <span aria-hidden="true">{passed[i] ? "✓" : "•"}</span>
                {label}
                <span className="sr-only">{passed[i] ? t.met : t.notMet}</span>
              </li>
            ))}
          </ul>
        </div>
        <PasswordInput
          id="confirm-password"
          label={t.repeat}
          value={confirm}
          onChange={setConfirm}
          placeholder={t.repeatHint}
          showLabel={t.show}
          hideLabel={t.hide}
          invalid={mismatch}
          describedBy={mismatch ? "mismatch" : undefined}
        />
        {mismatch && (
          <p id="mismatch" className="hint" style={{ color: "var(--error)", marginTop: -8 }}>
            {t.mismatch}
          </p>
        )}
        <div aria-live="polite">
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
        <p className={styles.center}>
          <LanguageLink path="/reset-password" locale={locale} query={`?token=${encodeURIComponent(token)}`} />
        </p>
      </form>
    </CenteredCard>
  );
}

function RequestNewLink({ reason, locale }: { reason: string; locale: Locale }) {
  const t = texts[locale];
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.invalidEmail);
      return;
    }
    setStatus("loading");
    try {
      await postJson("/api/v1/auth/forgot-password", { email: email.trim() }, locale);
      setStatus("success");
    } catch (err) {
      setError(errorMessage(err, locale));
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <CenteredCard title={t.sentTitle} subtitle={t.sent} homeLabel={t.homeLabel}>
        <p className={`muted ${styles.center}`}>{t.sentNote}</p>
      </CenteredCard>
    );
  }

  return (
    <CenteredCard title={t.newTitle} subtitle={t.newSubtitle} homeLabel={t.homeLabel}>
      <form onSubmit={submit} className={styles.form} noValidate>
        <p className="alert alert-error" role="alert">
          {reason}
        </p>
        <div className="field">
          <label htmlFor="email">{t.email}</label>
          <input
            id="email"
            className="input"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t.emailHint}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!error || undefined}
            aria-describedby={error ? "email-error" : undefined}
            required
          />
        </div>
        <div aria-live="polite" id="email-error">
          {error && <p className="alert alert-error">{error}</p>}
        </div>
        <button type="submit" className="btn btn-primary btn-block" disabled={status === "loading"}>
          {status === "loading" ? (
            <>
              <span className="spinner" aria-hidden="true" /> {t.sending}
            </>
          ) : (
            t.send
          )}
        </button>
      </form>
    </CenteredCard>
  );
}
