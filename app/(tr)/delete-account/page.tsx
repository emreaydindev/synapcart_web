import type { Metadata } from "next";
import { Suspense } from "react";
import { DeleteAccountFlow } from "@/components/forms/DeleteAccountFlow";
import { alternatesFor } from "@/lib/locale";

export const metadata: Metadata = {
  title: "Hesabı sil",
  description: "SynapCart hesabını ve tüm verilerini kalıcı olarak silme talebi oluştur.",
  alternates: alternatesFor("/delete-account", "tr"),
};

export default function DeleteAccountPage() {
  return (
    <Suspense>
      <DeleteAccountFlow locale="tr" />
    </Suspense>
  );
}
