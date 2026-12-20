"use client";

import { motion } from "framer-motion";
import { ChevronRight, Heart, RotateCcw } from "lucide-react";
import Link from "next/link";
import { weakestSkill } from "@/lib/review";
import { useProgress } from "@/components/providers/ProgressProvider";

/** Atalho para a revisão na Trilha: só aparece quando há erros na fila. */
export function ReviewCard() {
  const { progress } = useProgress();
  const n = progress?.mistakes.length ?? 0;
  if (!n || !progress) return null;
  const weak = weakestSkill(progress);
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-4 mt-3">
      <Link
        href="/revisar"
        className="flex items-center gap-3 rounded-3xl border-2 border-b-4 border-danger/25 bg-danger-soft p-3.5 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
      >
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-danger text-white shadow-[0_3px_0_var(--vp-danger-dark)]">
          <RotateCcw size={22} strokeWidth={2.8} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-black text-ink">
            Revisar {n} {n === 1 ? "erro" : "erros"}
          </span>
          <span className="flex items-center gap-1 text-xs font-bold text-danger-dark">
            <Heart size={12} strokeWidth={3} className="fill-danger text-danger" /> Cada acerto devolve 1 vida
          </span>
          {weak && <span className="block truncate text-xs font-bold text-muted">Ponto fraco: {weak.label}</span>}
        </span>
        <ChevronRight size={22} strokeWidth={3} className="text-danger" />
      </Link>
    </motion.div>
  );
}
