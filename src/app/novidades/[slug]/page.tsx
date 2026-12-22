import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsArticleScreen } from "@/components/news/NewsArticleScreen";
import { getNews, news } from "@/lib/content/news";

export function generateStaticParams() {
  return news.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getNews((await params).slug);
  if (!a) return {};
  return {
    title: `${a.title} · VendePlay`,
    description: a.summary,
    openGraph: { type: "article", title: a.title, description: a.summary, publishedTime: a.date, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  };
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getNews(slug)) notFound();
  return <NewsArticleScreen slug={slug} />;
}
