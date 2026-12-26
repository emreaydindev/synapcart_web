import type { Metadata } from "next";
import { Suspense } from "react";
import { VerifyEmailFlow } from "@/components/forms/VerifyEmailFlow";
import { alternatesFor } from "@/lib/locale";

// Linked from the backend's emails with ?token=…  Keep this path.
export const metadata: Metadata = {
  title: "E-postanı doğrula",
  description: "SynapCart hesabının e-posta adresini doğrula.",
  alternates: alternatesFor("/verify-email", "tr"),
  robots: { index: false, follow: false },
};

export default function VerifyEmailPage() {
  return (
    <Suspense>
      <VerifyEmailFlow locale="tr" />
    </Suspense>
  );
}
