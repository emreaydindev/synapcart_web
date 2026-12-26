import type { Metadata } from "next";
import { Suspense } from "react";
import { DeleteAccountFlow } from "@/components/forms/DeleteAccountFlow";
import { alternatesFor } from "@/lib/locale";

export const metadata: Metadata = {
  title: "Delete account",
  description: "Request permanent deletion of your SynapCart account and all its data.",
  alternates: alternatesFor("/delete-account", "en"),
};

export default function DeleteAccountPageEn() {
  return (
    <Suspense>
      <DeleteAccountFlow locale="en" />
    </Suspense>
  );
}
