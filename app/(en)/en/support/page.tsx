import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { alternatesFor } from "@/lib/locale";
import { site } from "@/lib/site";

// English translation of app/(tr)/support/page.tsx. Change both together.
export const metadata: Metadata = {
  title: "Support",
  description: "Help with SynapCart: resetting your password, managing your subscription, deleting your account and contact.",
  alternates: alternatesFor("/support", "en"),
};

const mail = <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>;

const sections: LegalSection[] = [
  {
    id: "contact",
    title: "Contact us",
    body: (
      <>
        <p>For questions, suggestions and bug reports, write to {mail}. We usually answer within 2 business days.</p>
        <p>If you are reporting a bug, these details help us help you faster:</p>
        <ul>
          <li>your phone model and iOS or Android version,</li>
          <li>the app version (at the bottom of the Profile screen),</li>
          <li>what you did, what you expected and what happened, with a screenshot if you have one.</li>
        </ul>
        <p>Never share your password in an email.</p>
      </>
    ),
  },
  {
    id: "password",
    title: "I forgot my password",
    body: (
      <ol>
        <li>
          On the login screen in the app, tap <strong>Forgot password?</strong>
        </li>
        <li>Enter the email address of your account.</li>
        <li>Open the link in the email within 1 hour and set a new password. The email and that page are in Turkish.</li>
      </ol>
    ),
  },
  {
    id: "subscription",
    title: "Managing your Premium subscription",
    body: (
      <>
        <p>
          The store where you bought it manages your subscription. Use <strong>Profile › Manage subscription</strong> in the app, or
          open the store directly:
        </p>
        <ul>
          <li>
            <strong>iPhone:</strong> Settings › [your name] › Subscriptions, or{" "}
            <a href={site.appleSubscriptionsUrl} target="_blank" rel="noopener noreferrer">
              App Store subscriptions
            </a>
            . To get Premium back on a new device, use <strong>Restore purchases</strong> on the Premium screen.
          </li>
          <li>
            <strong>Android:</strong>{" "}
            <a href={site.playSubscriptionsUrl} target="_blank" rel="noopener noreferrer">
              Google Play subscriptions
            </a>
            .
          </li>
        </ul>
        <p>
          Refunds are requested from the store where you bought the subscription. See the{" "}
          <Link href="/en/terms#refunds">Terms of Use</Link> for details.
        </p>
      </>
    ),
  },
  {
    id: "delete-account",
    title: "I want to delete my account",
    body: (
      <p>
        Use <strong>Profile › Delete my account</strong> in the app. If you can’t get into the app, request deletion with an email
        confirmation on the <Link href="/en/delete-account">account deletion page</Link>.
      </p>
    ),
  },
  {
    id: "common-problems",
    title: "Common problems",
    body: (
      <>
        <h3>The assistant is slow to answer</h3>
        <p>
          The assistant searches stores and analyzes the results, so an answer can take a few seconds. If it keeps happening, check
          your internet connection and try again.
        </p>
        <h3>I’ve used up today’s limit</h3>
        <p>The free plan has a daily message limit that resets every day. For more messages, you can go Premium.</p>
        <h3>The price is different in the store</h3>
        <p>Prices are taken at the time of the search and cached for a short time. Check the final price in the store before you buy.</p>
        <h3>Changing the language</h3>
        <p>
          Choose the language of the assistant’s answers under <strong>Profile › Language</strong>. On Android this also changes the
          app’s language; on iPhone, change the app’s language in the SynapCart section of iPhone Settings.
        </p>
      </>
    ),
  },
];

export default function SupportPageEn() {
  return (
    <LegalPage
      path="/support"
      locale="en"
      title="Support"
      intro={<p>Need help with SynapCart? Find the most common topics below, or write to us directly.</p>}
      sections={sections}
    />
  );
}
