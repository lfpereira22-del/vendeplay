import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsArticleScreen } from "@/components/news/NewsArticleScreen";
import { appConfig } from "@/config/app.config";
import { getNews, news, newsCover } from "@/lib/content/news";

/** A capa do artigo, se o arquivo existir (no build); senão, a imagem geral do app. */
function shareImage(slug: string) {
  const cover = newsCover(slug);
  return fs.existsSync(path.join(process.cwd(), "public", cover)) ? { url: cover, width: 1200, height: 675 } : { url: "/og.jpg", width: 1200, height: 630 };
}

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
    alternates: { canonical: `/novidades/${a.slug}` },
    openGraph: {
      type: "article",
      url: `/novidades/${a.slug}`,
      title: a.title,
      description: a.summary,
      publishedTime: a.date,
      images: [shareImage(a.slug)],
    },
    twitter: { card: "summary_large_image", images: [shareImage(a.slug).url] },
  };
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getNews(slug);
  if (!a) notFound();
  // Dados estruturados (schema.org): ajudam o Google a mostrar o artigo com título e data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.summary,
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: "pt-BR",
    mainEntityOfPage: `${appConfig.url}/novidades/${a.slug}`,
    image: `${appConfig.url}${shareImage(a.slug).url}`,
    author: { "@type": "Organization", name: appConfig.name, url: appConfig.url },
    publisher: { "@type": "Organization", name: appConfig.name, logo: { "@type": "ImageObject", url: `${appConfig.url}/icons/apple-touch-icon.png` } },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <NewsArticleScreen slug={slug} />
    </>
  );
}
