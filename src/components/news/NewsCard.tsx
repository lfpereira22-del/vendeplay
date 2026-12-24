"use client";

import { CircleCheck, Clock } from "lucide-react";
import Link from "next/link";
import type { NewsArticle } from "@/lib/content/types";
import { NEWS_TAG, newsCover, newsDate } from "@/lib/content/news";
import { CARD_IMAGE_SIZES, HERO_WIDTHS, webpSrcSet } from "@/lib/images";
import { useImageState } from "@/components/ui/ArtImage";
import { TONE, cn } from "@/lib/tones";
import { IconBadge } from "@/components/ui/IconBadge";

/** Linha da lista de Novidades: selo do tema, data, título e resumo. */
export function NewsCard({ article, read, fresh }: { article: NewsArticle; read?: boolean; fresh?: boolean }) {
  const tag = NEWS_TAG[article.tag];
  const cover = newsCover(article.slug);
  // Com capa, o cartão vira "revista": imagem em cima e o texto embaixo. Sem capa, fica como antes.
  const hasCover = useImageState(cover, HERO_WIDTHS, CARD_IMAGE_SIZES) === "ok";
  return (
    <Link
      href={`/novidades/${article.slug}`}
      className={cn(
        "flex h-full gap-3 rounded-3xl border-2 border-b-4 border-line bg-white p-3.5 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2",
        hasCover && "flex-col",
      )}
    >
      {hasCover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={cover}
          srcSet={webpSrcSet(cover, HERO_WIDTHS)}
          sizes={CARD_IMAGE_SIZES}
          alt=""
          width={1200}
          height={675}
          loading="lazy"
          decoding="async"
          className="aspect-[2/1] w-full rounded-2xl bg-slate-50 object-cover"
        />
      ) : (
        <IconBadge icon={article.icon} tone={tag.tone} />
      )}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-black uppercase tracking-wide">
          <span className={TONE[tag.tone].text}>{tag.label}</span>
          <span className="text-muted">{newsDate(article.date)}</span>
          {fresh && !read && <span className="rounded-md bg-danger px-1.5 py-px text-[10px] text-white">Novo</span>}
        </span>
        <span className="mt-0.5 block font-black leading-snug text-ink">{article.title}</span>
        <span className="mt-1 line-clamp-2 block text-sm font-semibold leading-snug text-muted">{article.summary}</span>
        <span className={cn("mt-1.5 flex items-center gap-1 text-xs font-extrabold", read ? "text-success" : "text-slate-400")}>
          {read ? (
            <>
              <CircleCheck size={14} strokeWidth={3} /> Lido
            </>
          ) : (
            <>
              <Clock size={13} strokeWidth={3} /> {article.readMinutes} min · +10 XP
            </>
          )}
        </span>
      </span>
    </Link>
  );
}
