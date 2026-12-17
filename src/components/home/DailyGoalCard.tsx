"use client";

import { ChevronRight, PartyPopper, Target } from "lucide-react";
import Link from "next/link";
import { allLessons } from "@/lib/content/track";
import { dailyGoalXp, lessonStatus, todayXp } from "@/lib/progress/engine";
import { useProgress } from "@/components/providers/ProgressProvider";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function DailyGoalCard() {
  const { progress } = useProgress();
  if (!progress) return null;
  const goal = dailyGoalXp(progress);
  const today = todayXp(progress);
  const hit = today >= goal;
  const next = allLessons.find((r) => lessonStatus(progress, r.lesson.id) === "current");

  return (
    <div className="mx-4 mt-4 rounded-3xl border border-line bg-white p-4 shadow-[0_2px_0_var(--vp-line)]">
      <div className="flex items-center gap-3">
        <span className={hit ? "flex h-11 w-11 items-center justify-center rounded-2xl bg-xp-soft text-xp" : "flex h-11 w-11 items-center justify-center rounded-2xl bg-xp-soft text-xp-dark"}>
          {hit ? <PartyPopper size={24} strokeWidth={2.4} aria-hidden /> : <Target size={24} strokeWidth={2.4} aria-hidden />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-extrabold text-ink">{hit ? "Meta do dia batida!" : "Meta do dia"}</p>
          <p className="text-xs font-bold text-muted">
            {hit ? `${today} XP hoje · meta de ${goal} XP` : `${today}/${goal} XP · ${progress.onboarding.dailyMinutes ?? 5} min por dia`}
          </p>
        </div>
      </div>
      <ProgressBar value={today / goal} color="bg-xp" className="mt-3" height="h-3.5" />
      {next && (
        <Link
          href={`/licao/${next.lesson.id}`}
          className="mt-3 flex items-center gap-2 rounded-2xl bg-primary-soft px-3 py-2.5 text-sm font-extrabold text-primary transition active:scale-[0.98]"
        >
          <span className="flex-1 truncate">
            Continuar: {next.lesson.kind === "boss" ? "Chefão" : next.lesson.code} · {next.lesson.title}
          </span>
          <ChevronRight size={18} strokeWidth={3} />
        </Link>
      )}
    </div>
  );
}
