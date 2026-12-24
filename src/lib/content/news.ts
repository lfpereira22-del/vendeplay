import type { NewsArticle, NewsTag, Tone } from "@/lib/content/types";
import { track } from "./track";

/** Artigos das Novidades, do mais novo para o mais antigo. */
export const news: NewsArticle[] = track.news ?? [];

export const NEWS_TAG: Record<NewsTag, { label: string; tone: Tone }> = {
  taxas: { label: "Taxas", tone: "danger" },
  dicas: { label: "Dicas", tone: "success" },
  tendencias: { label: "Tendências", tone: "accent" },
  datas: { label: "Datas", tone: "xp" },
  impostos: { label: "Impostos", tone: "primary" },
};

/** Capa da Novidade (16:9, com versão -800). Sem o arquivo, o app mostra o ícone. */
export function newsCover(slug: string) {
  return `/images/novidade-${slug}.webp`;
}

export function getNews(slug: string) {
  return news.find((a) => a.slug === slug);
}

/** "22 de dez." */
export function newsDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("pt-BR", { day: "numeric", month: "short" });
}
