"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createProgressRepository, progressStamp, type ProgressRepository, type SyncStatus, type UserProgress } from "@/lib/progress";
import * as engine from "@/lib/progress/engine";
import { track } from "@/lib/analytics";
import { getCard } from "@/lib/content/track";

type Updater = (p: UserProgress) => UserProgress;

interface ProgressContextValue {
  progress: UserProgress | null;
  ready: boolean;
  /** Onde o progresso está salvo agora (aparelho / nuvem). */
  syncStatus: SyncStatus;
  update: (fn: Updater) => void;
  actions: {
    finishOnboarding: (data: { level: string; goal?: string; dailyMinutes: number }) => void;
    /** Objetivo, perguntado na vitória da 1ª aula (Beta 2.9: saiu do cadastro). */
    setGoal: (goal: string) => void;
    answer: (args: { correct: boolean; cardId: string; lessonId: string; review?: boolean }) => void;
    completeLesson: (args: { lessonId: string; xp: number; accuracy: number; passed: boolean }) => void;
    completeReview: (xp: number) => void;
    joinProWaitlist: () => void;
    /** Iniciante que já sabe o básico: libera o Módulo 1 sem fazer o Módulo 0. */
    skipStarter: () => void;
    /** Marca o capítulo de abertura da fase como lido. */
    seeChapter: (phaseId: string) => void;
    /** Leu um artigo das Novidades até o fim: +10 XP na primeira vez. */
    readNews: (slug: string) => void;
    /** Missões práticas: marcar passo e concluir (+30 XP na primeira vez). */
    toggleMissionStep: (missionId: string, stepId: string) => void;
    completeMission: (missionId: string) => void;
    reset: () => Promise<void>;
  };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  // Criado só no navegador (o cliente do Supabase não deve nascer no servidor)
  const repo = useRef<ProgressRepository | null>(null);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("local");

  useEffect(() => {
    const r = (repo.current ??= createProgressRepository());
    let alive = true;
    const unsubscribe = r.subscribe?.({
      onStatus: (s) => alive && setSyncStatus(s),
      // Versão mais nova vinda de outro aparelho: só substitui se for mesmo mais recente
      onRemoteProgress: (remote) => alive && setProgress((cur) => (!cur || progressStamp(remote) > progressStamp(cur) ? engine.normalize(remote) : cur)),
    });
    r.load()
      .catch(() => null)
      .then((loaded) => {
        if (!alive) return;
        setProgress((cur) => cur ?? engine.normalize(loaded ?? engine.createInitialProgress()));
      });
    return () => {
      alive = false;
      unsubscribe?.();
    };
  }, []);

  // Persiste a cada mudança
  useEffect(() => {
    if (progress) void repo.current?.save(progress).catch(() => undefined);
  }, [progress]);

  /** Toda ação do usuário passa aqui e recebe o carimbo de tempo da sincronização. */
  const update = useCallback((fn: Updater) => {
    setProgress((p) => (p ? { ...fn(p), updatedAt: new Date().toISOString() } : p));
  }, []);

  const actions = useMemo<ProgressContextValue["actions"]>(
    () => ({
      finishOnboarding: (data) => {
        track("onboarding_complete", { props: { level: data.level, goal: data.goal, daily_minutes: data.dailyMinutes } });
        update((p) => ({ ...p, onboarding: { completed: true, ...data } }));
      },

      setGoal: (goal) => {
        track("goal_set", { props: { goal } });
        update((p) => ({ ...p, onboarding: { ...p.onboarding, goal } }));
      },

      answer: ({ correct, cardId, lessonId, review }) =>
        update((p) => {
          let next = engine.recordAnswer(p, correct, getCard(cardId)?.card.skill);
          if (!correct) {
            next = engine.loseHeart(next);
            next = engine.addMistake(next, cardId, lessonId);
          }
          // Só erro de verdade revisado devolve vida (treino de reforço não vira fábrica de vidas)
          if (correct && review && p.mistakes.some((m) => m.cardId === cardId)) next = engine.gainHeart(next);
          return next;
        }),

      completeLesson: (args) => update((p) => engine.completeLesson(p, args)),

      completeReview: (xp) => update((p) => engine.addXp(p, xp)),

      joinProWaitlist: () => {
        track("pro_waitlist");
        update((p) => ({ ...p, pro: { ...p.pro, waitlist: true } }));
      },

      skipStarter: () => update((p) => ({ ...p, onboarding: { ...p.onboarding, skipStarter: true } })),

      seeChapter: (phaseId) => update((p) => engine.seeChapter(p, phaseId)),

      readNews: (slug) => update((p) => engine.readNews(p, slug)),

      toggleMissionStep: (missionId, stepId) => update((p) => engine.toggleMissionStep(p, missionId, stepId)),

      completeMission: (missionId) => {
        track("mission_complete", { props: { mission: missionId } });
        update((p) => engine.completeMission(p, missionId));
      },

      reset: async () => {
        await repo.current?.reset();
        setProgress(engine.createInitialProgress());
      },
    }),
    [update],
  );

  /** Resolver erro fica separado: só no FIM do card de revisão. */
  const value = useMemo<ProgressContextValue>(
    () => ({ progress, ready: progress !== null, syncStatus, update, actions }),
    [progress, syncStatus, update, actions],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress precisa estar dentro de <ProgressProvider>");
  return ctx;
}
