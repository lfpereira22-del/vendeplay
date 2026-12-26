"use client";

import { motion } from "framer-motion";
import { ChevronRight, Target } from "lucide-react";
import Link from "next/link";
import { nextMission } from "@/lib/content/missions";
import { MISSION_XP } from "@/lib/progress/engine";
import { useProgress } from "@/components/providers/ProgressProvider";

/** Na Trilha: a missão prática em andamento ou a próxima liberada. Some quando não há nenhuma. */
export function MissionHomeCard() {
  const { progress } = useProgress();
  const m = nextMission(progress);
  if (!progress || !m) return null;
  const steps = progress.missions?.[m.id]?.steps.length ?? 0;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-4 mt-3">
      <Link
        href={`/missoes/${m.id}`}
        className="flex items-center gap-3 rounded-3xl border-2 border-b-4 border-accent/30 bg-accent-soft p-3.5 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_3px_0_var(--vp-accent-dark)]">
          <Target size={22} strokeWidth={2.6} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-black uppercase tracking-wide text-accent-dark">
            {steps ? `Missão em andamento · ${steps}/${m.steps.length}` : "Missão prática liberada"}
          </span>
          <span className="line-clamp-2 block font-black leading-snug text-ink">{m.title}</span>
          <span className="block text-xs font-bold text-muted">
            {m.minutes} min na sua loja · +{MISSION_XP} XP
          </span>
        </span>
        <ChevronRight size={22} strokeWidth={3} className="shrink-0 text-accent" />
      </Link>
    </motion.div>
  );
}
