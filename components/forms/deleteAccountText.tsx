import type { Locale } from "@/lib/locale";
import { site } from "@/lib/site";

const appStore = (label: string) => (
  <a href={site.appleSubscriptionsUrl} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);
const googlePlay = (label: string) => (
  <a href={site.playSubscriptionsUrl} target="_blank" rel="noopener noreferrer">
    {label}
  </a>
);

const tr = {
  homeLabel: "SynapCart ana sayfa",
  home: "Ana sayfaya dön",
  genericError: "Bir hata oluştu.",
  deletedTitle: "Neler silinir?",
  deletedItems: [
    "Hesap bilgilerin (ad, e-posta, şifre, tercihler)",
    "Tüm sohbetlerin ve mesajların",
    "Favorilerin ve fiyat alarmların",
    "Bildirdiğin yapay zekâ cevapları",
  ],
  note: (
    <>
      Silme anında gerçekleşir ve geri alınamaz. Aboneliğin otomatik iptal edilmez; onu {appStore("App Store’dan")} veya{" "}
      {googlePlay("Google Play’den")} ayrıca iptal etmelisin.
    </>
  ),
  request: {
    title: "Hesabını sil",
    subtitle: "SynapCart hesabını ve tüm verilerini kalıcı olarak silebilirsin.",
    inApp: "Uygulamadan sil (önerilen)",
    steps: [
      <>SynapCart uygulamasını aç ve giriş yap.</>,
      <>
        <strong>Profil</strong> ekranını aç.
      </>,
      <>
        <strong>Hesabımı sil</strong>’e dokun ve şifrenle onayla.
      </>,
    ],
    or: "veya",
    onWeb: "Web üzerinden sil",
    onWebText:
      "Uygulamaya erişemiyorsan hesabına bağlı e-posta adresini gir. Silmeyi onaylaman için bir bağlantı göndereceğiz.",
    email: "E-posta",
    placeholder: "ornek@eposta.com",
    invalidEmail: "Geçerli bir e-posta adresi gir.",
    submit: "Onay bağlantısı gönder",
    submitting: "Gönderiliyor…",
    sentTitle: "E-postanı kontrol et",
    sent: "Bu e-posta adresiyle bir hesap varsa onay bağlantısı gönderdik.",
    sentNote: "Bağlantı 24 saat geçerlidir. E-posta gelmediyse spam klasörüne bak ya da birkaç dakika sonra tekrar dene.",
    another: "Başka bir e-posta dene",
  },
  confirm: {
    title: "Hesap silmeyi onayla",
    subtitle: "Bu işlem geri alınamaz. Devam etmeden önce lütfen aşağıdakileri oku.",
    understood: "Hesabımın ve tüm verilerimin kalıcı olarak silineceğini anlıyorum.",
    submit: "Hesabımı kalıcı olarak sil",
    submitting: "Siliniyor…",
    newLink: "Yeni bağlantı iste",
    cancel: "Vazgeç",
    doneTitle: "Hesabın silindi",
    done: "Hesabın ve tüm verilerin kalıcı olarak silindi. SynapCart’ı kullandığın için teşekkürler.",
  },
};

const en: typeof tr = {
  homeLabel: "SynapCart home page (Turkish)",
  home: "Back to the home page",
  genericError: "Something went wrong. Please try again.",
  deletedTitle: "What is deleted?",
  deletedItems: [
    "Your account details (name, email, password, preferences)",
    "All your chats and messages",
    "Your favorites and price alerts",
    "The AI answers you reported",
  ],
  note: (
    <>
      Deletion is immediate and can’t be undone. Your subscription isn’t cancelled automatically; cancel it separately in the{" "}
      {appStore("App Store")} or on {googlePlay("Google Play")}.
    </>
  ),
  request: {
    title: "Delete your account",
    subtitle: "You can permanently delete your SynapCart account and all its data.",
    inApp: "Delete in the app (recommended)",
    steps: [
      <>Open the SynapCart app and log in.</>,
      <>
        Open <strong>Profile</strong>.
      </>,
      <>
        Tap <strong>Delete my account</strong> and confirm with your password.
      </>,
    ],
    or: "or",
    onWeb: "Delete on the web",
    onWebText:
      "If you can’t get into the app, enter the email address of your account. We’ll send you a link to confirm the deletion.",
    email: "Email",
    placeholder: "you@example.com",
    invalidEmail: "Enter a valid email address.",
    submit: "Send confirmation link",
    submitting: "Sending…",
    sentTitle: "Check your email",
    sent: "If there is an account with this email address, we sent it a confirmation link.",
    sentNote:
      "The link is valid for 24 hours. The email is in Turkish; the page it opens has a link to English. If nothing arrives, check your spam folder or try again in a few minutes.",
    another: "Try another email",
  },
  confirm: {
    title: "Confirm account deletion",
    subtitle: "This can’t be undone. Please read the following before you continue.",
    understood: "I understand that my account and all its data will be permanently deleted.",
    submit: "Permanently delete my account",
    submitting: "Deleting…",
    newLink: "Request a new link",
    cancel: "Cancel",
    doneTitle: "Your account is deleted",
    done: "Your account and all its data are permanently deleted. Thank you for using SynapCart.",
  },
};

export const deleteAccountText: Record<Locale, typeof tr> = { tr, en };
