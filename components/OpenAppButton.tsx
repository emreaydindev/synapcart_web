"use client";

import { useRouter } from "next/navigation";
import { site } from "@/lib/site";

/** Opens the app through its URL scheme, or the home page when the app isn't installed. */
export function OpenAppButton({ label }: { label: string }) {
  const router = useRouter();
  const openApp = () => {
    const fallback = window.setTimeout(() => {
      if (!document.hidden) router.push("/");
    }, 1500);
    document.addEventListener("visibilitychange", () => window.clearTimeout(fallback), { once: true });
    window.location.href = site.appScheme;
  };
  return (
    <button type="button" className="btn btn-primary btn-block" onClick={openApp}>
      {label}
    </button>
  );
}
