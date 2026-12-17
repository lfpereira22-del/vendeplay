/**
 * Regras do jogo — funções PURAS (sem React, sem storage).
 * Recebem um progresso e devolvem um novo. Fáceis de testar e de
 * reaproveitar num backend (ex.: Edge Function do Supabase).
 */
import { appConfig } from "@/config/app.config";
import { allLessons, getCard } from "@/lib/content/track";
import type { UserProgress } from "./types";

const MAX_HEARTS = appConfig.game.maxHearts;

export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function yesterdayKey(now: Date): string {
  const d = new Date(now);
  d.setDate(d.getDate() - 1);
  return dayKey(d);
}

export function createInitialProgress(): UserProgress {
  return {
    version: 1,
    onboarding: { completed: false },
    xp: 0,
    xpByDay: {},
    streak: { count: 0, best: 0, lastActiveDay: null },
    hearts: { count: MAX_HEARTS, lastRefillDay: dayKey() },
    completedLessons: {},
    mistakes: [],
    pro: { active: false, waitlist: false },
    stats: { answered: 0, correct: 0 },
  };
}

/** Aplicado ao carregar: recarrega vidas no novo dia e zera ofensiva quebrada. */
export function normalize(p: UserProgress, now = new Date()): UserProgress {
  const today = dayKey(now);
  let next = p;
  if (p.hearts.lastRefillDay !== today) {
    next = { ...next, hearts: { count: MAX_HEARTS, lastRefillDay: today } };
  }
  const last = p.streak.lastActiveDay;
  if (last && last !== today && last !== yesterdayKey(now) && p.streak.count > 0) {
    next = { ...next, streak: { ...next.streak, count: 0 } };
  }
  // Conteúdo atualizado: descarta erros de cards que não existem mais.
  const mistakes = next.mistakes.filter((m) => getCard(m.cardId));
  if (mistakes.length !== next.mistakes.length) next = { ...next, mistakes };
  return next;
}

export function recordAnswer(p: UserProgress, correct: boolean): UserProgress {
  return {
    ...p,
    stats: { answered: p.stats.answered + 1, correct: p.stats.correct + (correct ? 1 : 0) },
  };
}

export function loseHeart(p: UserProgress): UserProgress {
  if (p.pro.active) return p;
  return { ...p, hearts: { ...p.hearts, count: Math.max(0, p.hearts.count - 1) } };
}

export function gainHeart(p: UserProgress, amount = 1): UserProgress {
  return { ...p, hearts: { ...p.hearts, count: Math.min(MAX_HEARTS, p.hearts.count + amount) } };
}

export function addMistake(p: UserProgress, cardId: string, lessonId: string): UserProgress {
  const existing = p.mistakes.find((m) => m.cardId === cardId);
  const mistakes = existing
    ? p.mistakes.map((m) => (m.cardId === cardId ? { ...m, misses: m.misses + 1 } : m))
    : [...p.mistakes, { cardId, lessonId, addedAt: new Date().toISOString(), misses: 1 }];
  return { ...p, mistakes };
}

export function resolveMistake(p: UserProgress, cardId: string): UserProgress {
  return { ...p, mistakes: p.mistakes.filter((m) => m.cardId !== cardId) };
}

/** Soma XP e atualiza a ofensiva (1x por dia). */
export function addXp(p: UserProgress, amount: number, now = new Date()): UserProgress {
  const today = dayKey(now);
  const last = p.streak.lastActiveDay;
  let count = p.streak.count;
  if (last !== today) count = last === yesterdayKey(now) ? count + 1 : 1;
  return {
    ...p,
    xp: p.xp + amount,
    xpByDay: { ...p.xpByDay, [today]: (p.xpByDay[today] ?? 0) + amount },
    streak: { count, best: Math.max(p.streak.best, count), lastActiveDay: today },
  };
}

export function completeLesson(
  p: UserProgress,
  args: { lessonId: string; xp: number; accuracy: number; passed: boolean },
  now = new Date(),
): UserProgress {
  let next = addXp(p, args.xp, now);
  if (args.passed) {
    const prev = next.completedLessons[args.lessonId];
    next = {
      ...next,
      completedLessons: {
        ...next.completedLessons,
        [args.lessonId]: {
          completedAt: now.toISOString(),
          bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, args.accuracy),
          xpEarned: (prev?.xpEarned ?? 0) + args.xp,
        },
      },
    };
  }
  return next;
}

/* -------------------------- Consultas -------------------------- */

export type LessonStatus = "completed" | "current" | "locked" | "premium";

export function lessonStatus(p: UserProgress, lessonId: string): LessonStatus {
  const ref = allLessons.find((r) => r.lesson.id === lessonId);
  if (!ref) return "locked";
  if (ref.module.premium && !p.pro.active) return "premium";
  if (p.completedLessons[lessonId]) return "completed";
  const prev = allLessons[ref.index - 1];
  if (!prev || p.completedLessons[prev.lesson.id]) return "current";
  return "locked";
}

export function todayXp(p: UserProgress, now = new Date()): number {
  return p.xpByDay[dayKey(now)] ?? 0;
}

export function dailyGoalXp(p: UserProgress): number {
  const goal = appConfig.game.dailyGoals.find((g) => g.minutes === p.onboarding.dailyMinutes);
  return goal?.xp ?? appConfig.game.dailyGoals[1].xp;
}

export function calcLessonXp(correct: number, graded: number, base: number): number {
  const perfect = graded > 0 && correct === graded;
  return base + correct * appConfig.game.xpPerCorrect + (perfect ? appConfig.game.perfectBonusXp : 0);
}
