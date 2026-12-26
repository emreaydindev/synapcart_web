import type { Metadata } from "next";
import { Suspense } from "react";
import { ResetPasswordFlow } from "@/components/forms/ResetPasswordFlow";
import { alternatesFor } from "@/lib/locale";

// Linked from the backend's emails with ?token=…  Keep this path.
export const metadata: Metadata = {
  title: "Set a new password",
  description: "Choose a new password for your SynapCart account.",
  alternates: alternatesFor("/reset-password", "en"),
  robots: { index: false, follow: false },
};

export default function ResetPasswordPageEn() {
  return (
    <Suspense>
      <ResetPasswordFlow locale="en" />
    </Suspense>
  );
}
