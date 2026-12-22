"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { NEWS_TAG, news } from "@/lib/content/news";
import { useUnseenNews } from "@/lib/content/news-seen";
import { TONE } from "@/lib/tones";
import { IconBadge } from "@/components/ui/IconBadge";
import { useProgress } from "@/components/providers/ProgressProvider";

/** Na Trilha: o artigo mais novo que a pessoa ainda não leu. Some quando leu tudo. */
export function NewsHomeCard() {
  const { progress } = useProgress();
  const unseen = useUnseenNews(progress);
  if (!progress) return null;
  const article = news.find((a) => !progress.newsRead?.[a.slug]);
  if (!article) return null;
  const fresh = unseen.some((a) => a.slug === article.slug);
  const tag = NEWS_TAG[article.tag];
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-4 mt-3">
      <Link
        href={`/novidades/${article.slug}`}
        className="flex items-center gap-3 rounded-3xl border-2 border-b-4 border-line bg-white p-3.5 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
      >
        <IconBadge icon={article.icon} tone={tag.tone} />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide">
            <span className={TONE[tag.tone].text}>Novidade · {tag.label}</span>
            {fresh && <span className="rounded-md bg-danger px-1.5 py-px text-[10px] text-white">Novo</span>}
          </span>
          <span className="line-clamp-2 block font-black leading-snug text-ink">{article.title}</span>
          <span className="block text-xs font-bold text-muted">{article.readMinutes} min de leitura · +10 XP</span>
        </span>
        <ChevronRight size={22} strokeWidth={3} className="shrink-0 text-slate-400" />
      </Link>
    </motion.div>
  );
}
