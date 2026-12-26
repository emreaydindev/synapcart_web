import type { Metadata } from "next";
import { Suspense } from "react";
import { VerifyEmailFlow } from "@/components/forms/VerifyEmailFlow";
import { alternatesFor } from "@/lib/locale";

// Linked from the backend's emails with ?token=…  Keep this path.
export const metadata: Metadata = {
  title: "Verify your email",
  description: "Confirm the email address of your SynapCart account.",
  alternates: alternatesFor("/verify-email", "en"),
  robots: { index: false, follow: false },
};

export default function VerifyEmailPageEn() {
  return (
    <Suspense>
      <VerifyEmailFlow locale="en" />
    </Suspense>
  );
}
