"use client";

import { Check, ChevronRight, Clock, Lock, Target } from "lucide-react";
import Link from "next/link";
import { missionCounts, missions, missionSourceLabel, missionStatus } from "@/lib/content/missions";
import { getIcon } from "@/lib/icons";
import { MISSION_XP } from "@/lib/progress/engine";
import { cn } from "@/lib/tones";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { useProgress } from "@/components/providers/ProgressProvider";

export default function MissionsPage() {
  return (
    <RequireOnboarding>
      <TopBar title="Missões" />
      <MissionsList />
      <BottomNav />
    </RequireOnboarding>
  );
}

function MissionsList() {
  const { progress } = useProgress();
  if (!progress) return null;
  const { done, total } = missionCounts(progress);

  return (
    <main className="space-y-5 px-4 pb-36 pt-4">
      <div className="relative overflow-hidden rounded-3xl border-b-[6px] border-accent-dark bg-accent p-4 text-white">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <Target size={26} strokeWidth={2.4} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-black leading-tight">Da aula para a sua loja</h2>
            <p className="text-sm font-semibold text-white/85">Uma tarefa real por módulo. Cada uma vale +{MISSION_XP} XP.</p>
          </div>
        </div>
        <div className="relative mt-4">
          <div className="mb-1.5 flex justify-between text-xs font-black uppercase tracking-wider text-white/85">
            <span>Missões cumpridas</span>
            <span>
              {done}/{total}
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-white/25">
            <div className="h-full rounded-full bg-white transition-[width] duration-500" style={{ width: `${(done / Math.max(total, 1)) * 100}%` }} />
          </div>
        </div>
      </div>

      <ul className="space-y-2">
        {missions.map((m) => {
          const st = missionStatus(progress, m);
          const Icon = getIcon(m.icon);
          const steps = progress.missions?.[m.id]?.steps.length ?? 0;
          return (
            <li key={m.id}>
              <Link
                href={`/missoes/${m.id}`}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border-2 border-b-4 p-3.5 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2",
                  st === "done" ? "border-success/40 bg-success-soft" : st === "locked" ? "border-line bg-slate-50" : "border-accent/40 bg-white",
                )}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl",
                    st === "done" ? "bg-success text-white" : st === "locked" ? "bg-slate-200 text-slate-400" : "bg-accent text-white",
                  )}
                >
                  {st === "done" ? (
                    <Check size={22} strokeWidth={3} />
                  ) : st === "locked" ? (
                    <Lock size={18} strokeWidth={2.6} />
                  ) : (
                    <Icon size={22} strokeWidth={2.4} />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block font-black leading-tight", st === "locked" ? "text-slate-500" : "text-ink")}>{m.title}</span>
                  <span className="mt-0.5 flex items-center gap-1 text-xs font-bold text-muted">
                    {st === "locked" ? (
                      <>Libera na {missionSourceLabel(m)}</>
                    ) : st === "done" ? (
                      <span className="text-success-dark">Cumprida</span>
                    ) : st === "doing" ? (
                      <span className="text-accent-dark">
                        Em andamento · {steps}/{m.steps.length} passos
                      </span>
                    ) : (
                      <>
                        <Clock size={12} strokeWidth={3} /> {m.minutes} min · liberada
                      </>
                    )}
                  </span>
                </span>
                <ChevronRight size={20} strokeWidth={3} className="text-slate-300" />
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
