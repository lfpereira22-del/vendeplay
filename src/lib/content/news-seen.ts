"use client";

import { useEffect, useState } from "react";
import type { UserProgress } from "@/lib/progress/types";
import { news } from "./news";

/* ------- "novo": artigos que a pessoa ainda não viu na lista (só no aparelho) ------- */

const SEEN_KEY = "vp:news:seen";
const EVENT = "vp:news:seen";

function readSeen(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(SEEN_KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

/** Marca todos os artigos como vistos (ao abrir a lista ou um artigo). */
export function markNewsSeen(slugs: string[] = news.map((a) => a.slug)) {
  try {
    const all = Array.from(new Set([...readSeen(), ...slugs]));
    localStorage.setItem(SEEN_KEY, JSON.stringify(all));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* modo privado: tudo bem, a bolinha só não some */
  }
}

/** Artigos ainda não vistos nem lidos. Vazio no servidor e antes de montar. */
export function useUnseenNews(progress: UserProgress | null) {
  const [seen, setSeen] = useState<string[] | null>(null);
  useEffect(() => {
    const sync = () => setSeen(readSeen());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  if (!seen) return [];
  return news.filter((a) => !seen.includes(a.slug) && !progress?.newsRead?.[a.slug]);
}
