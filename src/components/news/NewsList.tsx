"use client";

import { motion } from "framer-motion";
import { Newspaper } from "lucide-react";
import { useEffect, useState } from "react";
import type { NewsTag } from "@/lib/content/types";
import { NEWS_TAG, news } from "@/lib/content/news";
import { markNewsSeen, useUnseenNews } from "@/lib/content/news-seen";
import { cn } from "@/lib/tones";
import { useWideLayout } from "@/lib/useWideLayout";
import { useProgress } from "@/components/providers/ProgressProvider";
import { AppFooter } from "@/components/layout/AppFooter";
import { BottomNav } from "@/components/layout/BottomNav";
import { TopBar } from "@/components/layout/TopBar";
import { NewsCard } from "./NewsCard";

/** /novidades: artigos curtos, do mais novo para o mais antigo, com filtro por tema. */
export function NewsList() {
  useWideLayout();
  const { progress } = useProgress();
  const [tag, setTag] = useState<NewsTag | "todos">("todos");
  // Guarda quais eram novos ao abrir a tela (o selo "Novo" fica até sair dela)
  const unseen = useUnseenNews(progress);
  const [fresh, setFresh] = useState<string[] | null>(null);
  useEffect(() => {
    if (fresh === null && unseen.length) setFresh(unseen.map((a) => a.slug));
  }, [unseen, fresh]);
  useEffect(() => {
    const t = setTimeout(() => markNewsSeen(), 600);
    return () => clearTimeout(t);
  }, []);

  const used = (Object.keys(NEWS_TAG) as NewsTag[]).filter((t) => news.some((a) => a.tag === t));
  const list = tag === "todos" ? news : news.filter((a) => a.tag === tag);

  return (
    <>
      <TopBar />
      <main className="px-4 pb-32 xl:px-6 xl:pb-12">
        <div className="mt-3 flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_3px_0_var(--vp-accent-dark)]">
            <Newspaper size={24} strokeWidth={2.6} />
          </span>
          <div>
            <h1 className="text-xl font-black leading-tight text-ink">Novidades</h1>
            <p className="text-sm font-bold text-muted">O que mudou e como usar, em 2 minutos</p>
          </div>
        </div>

        <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
          {(["todos", ...used] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={cn(
                "h-9 shrink-0 rounded-full border-2 px-3.5 text-sm font-black transition",
                tag === t ? "border-primary bg-primary text-white" : "border-line bg-white text-slate-500 hover:bg-slate-50",
              )}
            >
              {t === "todos" ? "Todos" : NEWS_TAG[t].label}
            </button>
          ))}
        </div>

        <ul className="mt-3 space-y-3 xl:grid xl:grid-cols-2 xl:gap-3 xl:space-y-0">
          {list.map((a, i) => (
            <motion.li key={a.slug} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 6) * 0.04 }}>
              <NewsCard article={a} read={!!progress?.newsRead?.[a.slug]} fresh={!!fresh?.includes(a.slug)} />
            </motion.li>
          ))}
        </ul>
        <AppFooter className="mt-10" />
      </main>
      <BottomNav />
    </>
  );
}
