import type { MetadataRoute } from "next";
import { appConfig } from "@/config/app.config";
import { news } from "@/lib/content/news";

/** Mapa do site para o Google: páginas abertas e cada artigo das Novidades. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = appConfig.url;
  const newest = news[0]?.date;
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/novidades`, lastModified: newest, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/termos`, changeFrequency: "yearly", priority: 0.2 },
    ...news.map((a) => ({ url: `${base}/novidades/${a.slug}`, lastModified: a.date, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
