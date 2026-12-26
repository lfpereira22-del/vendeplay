"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Clock, GraduationCap, Lock, PartyPopper, Sparkles, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { getCommand } from "@/lib/content/commands";
import { getMission, missions, missionSourceLabel, missionStatus } from "@/lib/content/missions";
import { getIcon } from "@/lib/icons";
import { MISSION_XP } from "@/lib/progress/engine";
import { playSfx } from "@/lib/sound";
import { cn } from "@/lib/tones";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { useProgress } from "@/components/providers/ProgressProvider";
import { Button, buttonClass } from "@/components/ui/Button";
import { Confetti } from "@/components/ui/Confetti";

export function MissionScreen({ id }: { id: string }) {
  return (
    <RequireOnboarding>
      <TopBar title="Missão" />
      <Mission id={id} />
      <BottomNav />
    </RequireOnboarding>
  );
}

function Mission({ id }: { id: string }) {
  const { progress, actions } = useProgress();
  const m = getMission(id);
  const status = m ? missionStatus(progress, m) : "locked";

  useEffect(() => {
    if (m && status !== "locked") track("mission_open", { props: { mission: m.id } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m?.id]);

  if (!m || !progress) return null;
  const Icon = getIcon(m.icon);
  const checked = progress.missions?.[m.id]?.steps ?? [];
  const done = status === "done";
  const allSteps = m.steps.every((s) => checked.includes(s.id));
  const command = m.commandId ? getCommand(m.commandId) : undefined;
  const nextIdx = missions.findIndex((x) => x.id === m.id) + 1;
  const next = missions.slice(nextIdx).find((x) => missionStatus(progress, x) === "open" || missionStatus(progress, x) === "doing");

  const toggle = (stepId: string) => {
    if (done) return;
    playSfx("tap");
    actions.toggleMissionStep(m.id, stepId);
  };
  const finish = () => {
    playSfx("complete");
    actions.completeMission(m.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="space-y-5 px-4 pb-36 pt-4">
      <Link href="/missoes" className="inline-flex items-center gap-1 text-sm font-black text-primary">
        <ArrowLeft size={16} strokeWidth={3} /> Missões práticas
      </Link>

      <div
        className={cn(
          "relative overflow-hidden rounded-3xl border-b-[6px] p-4 text-white",
          done ? "border-success-dark bg-success" : "border-accent-dark bg-accent",
        )}
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <p className="relative flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-white/85">
          <Clock size={13} strokeWidth={3} /> {m.minutes} min · <Zap size={13} strokeWidth={3} className="fill-white" /> +{MISSION_XP} XP
        </p>
        <div className="relative mt-2 flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            {done ? <PartyPopper size={26} strokeWidth={2.4} /> : <Icon size={26} strokeWidth={2.4} />}
          </span>
          <h2 className="min-w-0 flex-1 text-xl font-black leading-tight">{m.title}</h2>
        </div>
        <p className="relative mt-3 rounded-2xl bg-white/15 px-3 py-2.5 text-sm font-bold leading-snug">🎯 {m.goal}</p>
      </div>

      {status === "locked" ? (
        <div className="rounded-3xl border-2 border-line bg-white p-5 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Lock size={22} strokeWidth={2.6} />
          </span>
          <p className="mt-3 font-black text-ink">Libera ao concluir a {missionSourceLabel(m)}</p>
          <p className="mt-1 text-sm font-semibold text-muted">Primeiro a aula ensina, depois a missão leva para a sua loja.</p>
          <Link href={`/licao/${m.afterLessonId}`} className={cn(buttonClass({ size: "md" }), "mt-4")}>
            <GraduationCap size={18} strokeWidth={2.6} /> Ir para a aula
          </Link>
        </div>
      ) : (
        <>
          {done && (
            <>
              <Confetti pieces={60} />
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-3xl border-2 border-success/30 bg-success-soft p-4 text-center"
              >
                <p className="text-lg font-black text-success-dark">Missão cumprida! 🎉</p>
                <p className="mt-1 text-sm font-bold text-ink">Isso já é a sua loja andando, não só estudo. +{MISSION_XP} XP</p>
              </motion.div>
            </>
          )}

          <section>
            <div className="mb-2 flex items-center justify-between px-1 text-xs font-black uppercase tracking-wider text-muted">
              <span>Passo a passo</span>
              <span className={allSteps ? "text-success" : undefined}>
                {m.steps.filter((s) => checked.includes(s.id)).length}/{m.steps.length}
              </span>
            </div>
            <ul className="space-y-2">
              {m.steps.map((s, i) => {
                const on = done || checked.includes(s.id);
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      disabled={done}
                      onClick={() => toggle(s.id)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-2xl border-2 border-b-4 p-3.5 text-left transition-[transform,border-width,background-color] duration-75 enabled:active:translate-y-0.5 enabled:active:border-b-2",
                        on ? "border-success/40 bg-success-soft" : "border-line bg-white",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 text-xs font-black",
                          on ? "border-success bg-success text-white" : "border-slate-300 text-slate-400",
                        )}
                      >
                        {on ? <Check size={16} strokeWidth={3.5} /> : i + 1}
                      </span>
                      <span className={cn("text-[15px] font-bold leading-snug", on ? "text-success-dark" : "text-ink")}>{s.text}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          {(command || m.action) && (
            <section className="space-y-2">
              <h3 className="px-1 text-xs font-black uppercase tracking-wider text-muted">Ajuda para esta missão</h3>
              {command && (
                <Link
                  href={`/calculadora/comandos?c=${command.id}`}
                  className="flex items-center gap-3 rounded-2xl border-2 border-b-4 border-primary/25 bg-primary-soft p-3.5 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
                    <Sparkles size={20} strokeWidth={2.4} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-black uppercase tracking-wider text-primary">Comando de IA</span>
                    <span className="block font-black leading-tight text-ink">{command.title}</span>
                  </span>
                  <ArrowRight size={20} strokeWidth={3} className="text-primary" />
                </Link>
              )}
              {m.action && (
                <Link href={m.action.href} className={buttonClass({ variant: "white", size: "md", full: true })}>
                  {m.action.label} <ArrowRight size={18} strokeWidth={3} />
                </Link>
              )}
            </section>
          )}

          {m.tip && <p className="rounded-2xl bg-xp-soft px-3.5 py-3 text-[13px] font-bold leading-snug text-ink">💡 {m.tip}</p>}

          {done ? (
            next ? (
              <Link href={`/missoes/${next.id}`} className={buttonClass({ variant: "success", full: true })}>
                Próxima missão <ArrowRight size={20} strokeWidth={3} />
              </Link>
            ) : (
              <Link href="/" className={buttonClass({ variant: "success", full: true })}>
                Voltar para a trilha <ArrowRight size={20} strokeWidth={3} />
              </Link>
            )
          ) : (
            <div>
              <Button full variant="success" disabled={!allSteps} onClick={finish}>
                <Check size={20} strokeWidth={3} /> Concluí a missão · +{MISSION_XP} XP
              </Button>
              {!allSteps && (
                <p className="mt-2 text-center text-xs font-bold text-muted">Marque os passos conforme for fazendo. Pode voltar depois: fica salvo.</p>
              )}
            </div>
          )}
        </>
      )}
    </main>
  );
}
