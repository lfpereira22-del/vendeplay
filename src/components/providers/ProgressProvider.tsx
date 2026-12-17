"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createProgressRepository, type UserProgress } from "@/lib/progress";
import * as engine from "@/lib/progress/engine";

type Updater = (p: UserProgress) => UserProgress;

interface ProgressContextValue {
  progress: UserProgress | null;
  ready: boolean;
  update: (fn: Updater) => void;
  actions: {
    finishOnboarding: (data: { level: string; goal: string; dailyMinutes: number }) => void;
    answer: (args: { correct: boolean; cardId: string; lessonId: string; review?: boolean }) => void;
    completeLesson: (args: { lessonId: string; xp: number; accuracy: number; passed: boolean }) => void;
    completeReview: (xp: number) => void;
    joinProWaitlist: () => void;
    reset: () => Promise<void>;
  };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const repo = useRef(createProgressRepository());
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    let alive = true;
    repo.current
      .load()
      .catch(() => null)
      .then((loaded) => {
        if (!alive) return;
        setProgress(engine.normalize(loaded ?? engine.createInitialProgress()));
      });
    return () => {
      alive = false;
    };
  }, []);

  // Persiste a cada mudança
  useEffect(() => {
    if (progress) void repo.current.save(progress).catch(() => undefined);
  }, [progress]);

  const update = useCallback((fn: Updater) => {
    setProgress((p) => (p ? fn(p) : p));
  }, []);

  const actions = useMemo<ProgressContextValue["actions"]>(
    () => ({
      finishOnboarding: (data) =>
        update((p) => ({ ...p, onboarding: { completed: true, ...data } })),

      answer: ({ correct, cardId, lessonId, review }) =>
        update((p) => {
          let next = engine.recordAnswer(p, correct);
          if (!correct) {
            next = engine.loseHeart(next);
            next = engine.addMistake(next, cardId, lessonId);
          }
          if (correct && review) next = engine.gainHeart(next);
          return next;
        }),

      completeLesson: (args) => update((p) => engine.completeLesson(p, args)),

      completeReview: (xp) => update((p) => engine.addXp(p, xp)),

      joinProWaitlist: () => update((p) => ({ ...p, pro: { ...p.pro, waitlist: true } })),

      reset: async () => {
        await repo.current.reset();
        setProgress(engine.createInitialProgress());
      },
    }),
    [update],
  );

  /** Resolver erro fica separado: só no FIM do card de revisão. */
  const value = useMemo<ProgressContextValue>(
    () => ({ progress, ready: progress !== null, update, actions }),
    [progress, update, actions],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress precisa estar dentro de <ProgressProvider>");
  return ctx;
}
