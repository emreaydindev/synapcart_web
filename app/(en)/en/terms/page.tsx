import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { alternatesFor } from "@/lib/locale";
import { plans, site } from "@/lib/site";

// English translation of app/(tr)/terms/page.tsx. Change both together.
export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using the SynapCart app and the Premium subscription.",
  alternates: alternatesFor("/terms", "en"),
};

const mail = <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>;

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Accepting these terms",
    body: (
      <p>
        By using the SynapCart mobile app or website (the “Service”) you accept these Terms of Use and the{" "}
        <Link href="/en/privacy">Privacy Policy</Link>. If you don’t accept them, don’t use the Service. The Service is provided by{" "}
        {site.controllerEn}.
      </p>
    ),
  },
  {
    id: "service",
    title: "What the Service is",
    body: (
      <>
        <p>
          SynapCart is a shopping assistant that searches for products based on what you describe in your own words, lists prices
          from stores and gives a short AI analysis.
        </p>
        <p>
          <strong>SynapCart is not a seller or a marketplace.</strong> It doesn’t sell products or take payments for them, and it
          is not a party to delivery, warranty or returns. When you follow a product link you go to that store’s site, and the
          purchase is subject to that store’s terms.
        </p>
      </>
    ),
  },
  {
    id: "ai",
    title: "AI answers and prices",
    body: (
      <ul>
        <li>The assistant’s answers are generated automatically by AI and may be wrong, incomplete or out of date.</li>
        <li>
          Prices and availability come from third-party sources at the time of the search, may be cached for a short time and may
          differ from the store’s final price. Check the seller’s page before you buy.
        </li>
        <li>Answers are not professional, legal or financial advice. The decision to buy is entirely yours.</li>
      </ul>
    ),
  },
  {
    id: "account",
    title: "Your account",
    body: (
      <ul>
        <li>You must be at least 13 to use the Service. If you are under 18, use it with the consent of a parent or guardian.</li>
        <li>Give correct information when you sign up and keep your password secret. You are responsible for activity in your account.</li>
        <li>
          You can delete your account at any time in the app or on the <Link href="/en/delete-account">account deletion page</Link>.
        </li>
      </ul>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>When using the Service, you agree not to:</p>
        <ul>
          <li>search for illegal products or services, or use the Service for illegal purposes,</li>
          <li>query the Service in bulk with automated tools, scrape it or try to get around usage limits,</li>
          <li>try to access our systems without permission, bypass security or disrupt the Service,</li>
          <li>steer the assistant into producing content that is harmful, hateful or violates the rights of others.</li>
        </ul>
        <p>We may suspend or close your account if you break these rules.</p>
      </>
    ),
  },
  {
    id: "plans",
    title: "The free plan and Premium",
    body: (
      <p>
        The free plan includes {plans.free.messages} messages a day and {plans.free.products} products per search. Premium offers
        higher limits ({plans.premium.messages} messages a day, {plans.premium.products} products per search), deep analysis,{" "}
        {plans.premium.alerts} price alerts, product comparison and unlimited chat history. Limits and features may change to keep the Service sustainable; we
        announce important changes that disadvantage Premium subscribers in advance.
      </p>
    ),
  },
  {
    id: "subscription",
    title: "Subscription, renewal and cancellation",
    body: (
      <ul>
        <li>
          Premium is sold as a monthly or yearly auto-renewing subscription, through the App Store on iPhone and Google Play on
          Android. The current price is shown on the purchase screen.
        </li>
        <li>Payment is charged to your Apple Account (App Store) or Google Play account when you confirm the purchase.</li>
        <li>
          The subscription renews automatically for the same period and price unless you cancel at least 24 hours before the
          current period ends. The renewal is charged within the 24 hours before the period ends. The store tells you in advance
          about price changes.
        </li>
        <li>
          You can cancel at any time: on iPhone in <strong>Settings › [your name] › Subscriptions</strong>, on Android in{" "}
          <strong>Google Play › Profile › Payments &amp; subscriptions › Subscriptions</strong>. After you cancel, Premium continues
          until the end of the period you paid for.
        </li>
        <li>If a free trial is offered, it turns into a paid subscription unless you cancel before the trial ends.</li>
        <li>Deleting your account doesn’t cancel the subscription. Cancel it separately in the store where you bought it.</li>
        <li>
          For the app downloaded from the App Store, Apple’s{" "}
          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">
            standard End User License Agreement (EULA)
          </a>{" "}
          applies in addition to these terms.
        </li>
      </ul>
    ),
  },
  {
    id: "refunds",
    title: "Refunds",
    body: (
      <p>
        Apple or Google processes the payments, so refund requests are subject to the policy of the store where you bought the
        subscription: for App Store purchases{" "}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">
          reportaproblem.apple.com
        </a>
        , for Google Play purchases the{" "}
        <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer">
          Google Play refund policy
        </a>
        . If a technical problem kept you from using Premium, write to {mail} and we will help as far as the store allows. Your
        rights under Türkiye’s Consumer Protection Law No. 6502 are reserved.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <p>
        The SynapCart name, logo, app and website belong to us. Product names, images and brands belong to their owners and are
        shown for information only. You keep the rights to the messages you write, and you allow us to process them so that we can
        provide the Service.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        The Service is provided “as is”. We don’t guarantee that it will run without interruptions or errors. To the extent the
        applicable law allows, we are not liable for damage arising from the products, prices, delivery or returns of third-party
        stores, or from decisions you make based on AI answers. This limitation doesn’t apply in cases of intent or gross
        negligence, or where mandatory consumer law says otherwise.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Ending the Service",
    body: (
      <p>
        You can delete your account at any time. We may close your account if you break these terms. If we end the Service entirely,
        we will announce it a reasonable time in advance.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms. We announce important changes in the app or by email. If you keep using the Service after a
        change, you accept the current terms.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law and contact",
    body: (
      <p>
        These terms are governed by the law of the Republic of Türkiye. For consumer transactions, the Turkish Consumer Arbitration
        Committees and Consumer Courts have jurisdiction. If you have questions, write to {mail}.
      </p>
    ),
  },
];

export default function TermsPageEn() {
  return (
    <LegalPage
      path="/terms"
      locale="en"
      title="Terms of Use"
      updated={site.legalUpdatedEn}
      intro={
        <>
          <p>
            Please read these terms before you use SynapCart. The sections on the Premium subscription and refunds are especially
            important.
          </p>
          <p>This is an English translation of the Turkish terms.</p>
        </>
      }
      sections={sections}
    />
  );
}
