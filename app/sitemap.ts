import type { MetadataRoute } from "next";
import { TRANSLATED_PATHS, localePath } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/privacy", priority: 0.5 },
    { path: "/terms", priority: 0.5 },
    { path: "/support", priority: 0.6 },
    { path: "/delete-account", priority: 0.3 },
  ];
  return pages.flatMap((p) => {
    const entry = { changeFrequency: "monthly" as const, priority: p.priority };
    const path = TRANSLATED_PATHS.find((t) => t === p.path);
    if (!path) return [{ ...entry, url: `${SITE_URL}${p.path}` }];
    const languages = { tr: `${SITE_URL}${path}`, en: `${SITE_URL}${localePath(path, "en")}` };
    return Object.values(languages).map((url) => ({ ...entry, url, alternates: { languages } }));
  });
}
