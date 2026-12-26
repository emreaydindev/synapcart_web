import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { alternatesFor } from "@/lib/locale";
import { site } from "@/lib/site";

// English translation of app/(tr)/privacy/page.tsx. Change both together.
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Which personal data SynapCart processes, why, who it is shared with and how long it is kept.",
  alternates: alternatesFor("/privacy", "en"),
};

const mail = <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>;

const sections: LegalSection[] = [
  {
    id: "controller",
    title: "Data controller",
    body: (
      <>
        <p>
          This policy covers the SynapCart mobile app and the synapcart.emreaydin.dev website (together, the “Service”). The data
          controller under Türkiye’s Personal Data Protection Law No. 6698 (“KVKK”) and the European Union’s General Data
          Protection Regulation (“GDPR”) is <strong>{site.controllerEn}</strong>.
        </p>
        <p>For any question or request about your personal data, write to us at {mail}.</p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    body: (
      <>
        <table>
          <thead>
            <tr>
              <th scope="col">Category</th>
              <th scope="col">Data</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Account details</td>
              <td>
                Email address, full name, password (only as a one-way, salted PBKDF2 hash), language and currency preference, and
                sign-up date.
              </td>
            </tr>
            <tr>
              <td>Chat content</td>
              <td>The messages you write to the assistant, its answers, chat titles and the product results shown with the answers.</td>
            </tr>
            <tr>
              <td>Favorites</td>
              <td>The name, price, currency, store, link and image of the products you save, and the date you saved them.</td>
            </tr>
            <tr>
              <td>Subscription details</td>
              <td>
                If you buy Premium: the purchase identifier from the store (Google Play purchase token or App Store transaction
                ID), the plan type and its end date. We never receive your card details; Apple or Google takes the payment.
              </td>
            </tr>
            <tr>
              <td>Notification details</td>
              <td>If you turn on price alerts: a Firebase Cloud Messaging device token, so we can notify your device.</td>
            </tr>
            <tr>
              <td>AI permission and reports</td>
              <td>
                The date you allowed AI data sharing. If you report an answer: the reason you chose, your comment and a copy of the
                answer.
              </td>
            </tr>
            <tr>
              <td>Technical data</td>
              <td>
                Server logs such as IP address, request time and error records. Message content and passwords are not written to
                logs.
              </td>
            </tr>
            <tr>
              <td>Crash reports</td>
              <td>
                If the app crashes: where in the code it happened, the app and system version, the device model and a random
                installation ID. Your name, email address and messages are not added to the report.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          We show no ads, don’t read your advertising ID and use no tools that track you or analyze how you use the app. We don’t ask for
          access to your location, contacts, camera or microphone.
        </p>
      </>
    ),
  },
  {
    id: "purposes",
    title: "Why we process your data, and on what legal basis",
    body: (
      <ul>
        <li>
          <strong>To create your account and sign you in</strong>: entering into and performing a contract (KVKK Art. 5/2-c, GDPR
          Art. 6(1)(b)).
        </li>
        <li>
          <strong>To answer your questions and search for products</strong>: your message and the last few messages of the chat are
          sent to an AI model to write the answer, and a search phrase taken from your message is sent to the product search
          service. We ask for your explicit consent to this sharing before your first message (KVKK Art. 5/1, GDPR Art. 6(1)(a)).
          You can withdraw it at any time in the app under <strong>Profile › AI data sharing</strong>. Once you do, the assistant
          and product comparison stop working; processing that already took place stays lawful.
        </li>
        <li>
          <strong>To review the AI answers you report</strong>: legitimate interest (KVKK Art. 5/2-f, GDPR Art. 6(1)(f)).
        </li>
        <li>
          <strong>To keep your favorites, chat history and preferences</strong>: performing the contract.
        </li>
        <li>
          <strong>To verify your Premium subscription and send price alerts</strong>: performing the contract.
        </li>
        <li>
          <strong>To send email verification, password reset and account deletion emails</strong>: performing the contract.
        </li>
        <li>
          <strong>To prevent abuse and keep the Service secure</strong> (rate limiting, email verification, fixing errors with crash reports): legitimate interest (KVKK Art.
          5/2-f, GDPR Art. 6(1)(f)).
        </li>
        <li>
          <strong>To meet legal obligations</strong>: legal obligation (KVKK Art. 5/2-ç, GDPR Art. 6(1)(c)).
        </li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "Who we share your data with",
    body: (
      <>
        <p>We don’t sell your data. To run the Service we share it only with the providers below, and only as much as needed:</p>
        <table>
          <thead>
            <tr>
              <th scope="col">Provider</th>
              <th scope="col">Purpose</th>
              <th scope="col">Data shared</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Google (Gemini API)</td>
              <td>Working out whether your question is about shopping, extracting a search phrase and writing the product analysis</td>
              <td>Your message, recent chat history, name, language preference and the products found</td>
            </tr>
            <tr>
              <td>SerpApi (Google Shopping search)</td>
              <td>Searching for products and prices</td>
              <td>Search phrase, language and country/currency</td>
            </tr>
            <tr>
              <td>Cloudflare</td>
              <td>Hosting the server, the database (D1) and the website</td>
              <td>All data stored in the Service; IP address and request details when you use the app or website</td>
            </tr>
            <tr>
              <td>Resend</td>
              <td>Sending email verification, password reset and account deletion emails</td>
              <td>Your email address and the content of the email</td>
            </tr>
            <tr>
              <td>Google Play</td>
              <td>Buying and verifying subscriptions on Android</td>
              <td>Purchase token and subscription status</td>
            </tr>
            <tr>
              <td>Apple (App Store)</td>
              <td>Buying and verifying subscriptions on iPhone</td>
              <td>Transaction ID, subscription status and an anonymous ID linked to your account (appAccountToken)</td>
            </tr>
            <tr>
              <td>Google (Firebase Cloud Messaging)</td>
              <td>Price alert notifications (on iPhone, through the Apple Push Notification service)</td>
              <td>Device token and the content of the notification</td>
            </tr>
            <tr>
              <td>Google (Firebase Crashlytics)</td>
              <td>Finding and fixing app crashes</td>
              <td>Crash report, device model, app and system version, random installation ID</td>
            </tr>
          </tbody>
        </table>
        <p>
          Beyond these, we share your data only with the competent public authorities when the law requires it. When you follow a
          product link to a store, that store’s own privacy policy applies.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Transfers abroad",
    body: (
      <p>
        The servers of the providers above are outside Türkiye, mainly in the US and the EU. Your data is therefore transferred
        abroad under KVKK Art. 9 and Chapter V of the GDPR, on the basis of the providers’ standard contractual clauses and the
        safeguards they offer. By using the Service you acknowledge that this transfer is necessary to provide it.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep your data",
    body: (
      <ul>
        <li>Account details, favorites and preferences: until you delete your account.</li>
        <li>Chats: until you delete the chat or your account. You can delete single chats from the menu in the app.</li>
        <li>The record of your AI permission: until you withdraw it or delete your account.</li>
        <li>Answers you report: until you delete your account. Deleting the chat doesn’t delete the report.</li>
        <li>Email verification links are valid for 48 hours.</li>
        <li>Crash reports: 90 days in Firebase.</li>
        <li>Password reset links are valid for 1 hour and account deletion links for 24 hours. Each works only once.</li>
        <li>Subscription records: for the length of the subscription and any legal retention period.</li>
        <li>Server logs: for the hosting provider’s short retention period.</li>
      </ul>
    ),
  },
  {
    id: "deletion",
    title: "Deleting your account and data",
    body: (
      <>
        <p>
          Use <strong>Profile › Delete my account</strong> in the app, or request deletion with an email confirmation on the{" "}
          <Link href="/en/delete-account">account deletion page</Link>. As soon as you confirm, your account, chats, messages,
          favorites and reports are permanently deleted from our database and you are signed out everywhere.
        </p>
        <p>
          Deleting your account doesn’t cancel an App Store or Google Play subscription. Cancel it separately in the store where
          you bought it.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        All traffic between the app and the server is encrypted with HTTPS. Passwords are hashed with PBKDF2, and verification,
        reset and deletion links are stored only as hashes. Your session token is kept on your device (in the Keychain on iPhone) and left out of backups. When you
        change or reset your password, all your other sessions are signed out. No system is completely secure; if a security breach
        happens, we will inform you and the relevant authorities as the law requires.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under KVKK Art. 11 and the GDPR you have the right to:</p>
        <ul>
          <li>learn whether your personal data is processed, and access it,</li>
          <li>have wrong or incomplete data corrected (you can change your name and preferences in the app yourself),</li>
          <li>have your data deleted or destroyed,</li>
          <li>learn which third parties your data is transferred to,</li>
          <li>object to processing and ask for it to be restricted,</li>
          <li>receive your data in a portable format,</li>
          <li>claim compensation if you suffer damage from unlawful processing.</li>
        </ul>
        <p>
          Send your requests to {mail}; we answer within 30 days at the latest. You can also complain to the Turkish Personal Data
          Protection Authority (Kişisel Verileri Koruma Kurumu) or to the data protection authority where you live.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        The Service is not aimed at children under 13, and we don’t knowingly collect data from them. If you become aware of such a
        case, write to us and we will delete the account.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy from time to time. We announce important changes in the app or by email. The current version is
        always on this page, and the date at the top shows the latest change.
      </p>
    ),
  },
];

export default function PrivacyPageEn() {
  return (
    <LegalPage
      path="/privacy"
      locale="en"
      title="Privacy Policy"
      updated={site.legalUpdatedEn}
      intro={
        <>
          <p>
            Here is, in plain language, which data we process when you use SynapCart, why, and what your rights are. In short: we
            collect only what the Service needs, we don’t advertise or track, and you can delete your account at any time.
          </p>
          <p>This is an English translation of the Turkish policy.</p>
        </>
      }
      sections={sections}
    />
  );
}
