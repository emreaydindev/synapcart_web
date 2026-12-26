import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordFlow } from "@/components/forms/ResetPasswordFlow";
import { alternatesFor } from "@/lib/locale";

// Linked from the backend's emails with ?token=…  Keep this path.
export const metadata: Metadata = {
  title: "Yeni şifre belirle",
  description: "SynapCart hesabın için yeni bir şifre belirle.",
  alternates: alternatesFor("/reset-password", "tr"),
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordFlow locale="tr" />
    </Suspense>
  );
}
