/**
 * Regras do jogo — funções PURAS (sem React, sem storage).
 * Recebem um progresso e devolvem um novo. Fáceis de testar e de
 * reaproveitar num backend (ex.: Edge Function do Supabase).
 */
import { appConfig } from "@/config/app.config";
import { canAccessLesson } from "@/lib/access";
import { allLessons, getCard, phaseLessons, phases, track } from "@/lib/content/track";
import type { SkillTag } from "@/lib/content/types";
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

export function recordAnswer(p: UserProgress, correct: boolean, skill?: SkillTag, now = new Date()): UserProgress {
  const next = {
    ...p,
    stats: { answered: p.stats.answered + 1, correct: p.stats.correct + (correct ? 1 : 0) },
  };
  if (!skill) return next;
  const cur = p.skills?.[skill] ?? { right: 0, wrong: 0 };
  const stat = correct ? { ...cur, right: cur.right + 1 } : { ...cur, wrong: cur.wrong + 1, lastErrorAt: now.toISOString() };
  return { ...next, skills: { ...p.skills, [skill]: stat } };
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

export function completeLesson(p: UserProgress, args: { lessonId: string; xp: number; accuracy: number; passed: boolean }, now = new Date()): UserProgress {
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

/** Módulo 0 obrigatório? Só para o nível iniciante e enquanto a pessoa não tiver avançado além dele. */
export function starterRequired(p: UserProgress): boolean {
  if (p.onboarding.skipStarter) return false;
  const level = p.onboarding.level;
  const required = track.modules.some((m) => m.starter && level && m.starter.requiredForLevels.includes(level));
  if (!required) return false;
  // Quem já jogou lições além do básico (ex.: testou antes do Módulo 0 existir) não volta pra trás
  return !allLessons.some((r) => !r.module.starter && r.lesson.kind !== "challenge" && p.completedLessons[r.lesson.id]);
}

/** Desafios de Escala liberados desde o início (nível avançado)? */
export function isAdvanced(p: UserProgress): boolean {
  const level = p.onboarding.level;
  return !!level && (track.onboarding.advancedLevels ?? []).includes(level);
}

/** Sequência obrigatória da trilha: sem desafios, sem módulos bônus e, se não for obrigatório, sem o módulo de base. */
function requiredChain(p: UserProgress) {
  const withStarter = starterRequired(p);
  return allLessons.filter((r) => r.lesson.kind !== "challenge" && !r.module.bonus && (!r.module.starter || withStarter));
}

export function lessonStatus(p: UserProgress, lessonId: string): LessonStatus {
  const ref = allLessons.find((r) => r.lesson.id === lessonId);
  if (!ref) return "locked";
  // Aula concluída fica sempre aberta; o resto respeita o plano (Grátis × Pro)
  if (p.completedLessons[lessonId]) return "completed";
  if (!canAccessLesson(p, lessonId).allowed) return "premium";

  const { lesson, module } = ref;
  // Desafio: abre para o avançado ou depois de vencer todo o resto do módulo
  if (lesson.kind === "challenge") {
    const rest = module.lessons.filter((l) => l.kind !== "challenge");
    return isAdvanced(p) || rest.every((l) => p.completedLessons[l.id]) ? "current" : "locked";
  }
  const chain = requiredChain(p);
  const pos = chain.findIndex((r) => r.lesson.id === lessonId);
  if (pos === -1) {
    // Módulo de base opcional ou módulo bônus: segue a ordem só dentro dele
    const inModule = module.lessons.filter((l) => l.kind !== "challenge");
    const prev = inModule[inModule.findIndex((l) => l.id === lessonId) - 1];
    return !prev || p.completedLessons[prev.id] ? "current" : "locked";
  }
  const prev = chain[pos - 1];
  if (!prev || p.completedLessons[prev.lesson.id]) return "current";
  // Quem já passou daqui (aula nova entrou antes de uma que a pessoa já fez) não fica travado.
  // Quem é novo segue a ordem nova normalmente.
  return chain.slice(pos + 1).some((r) => p.completedLessons[r.lesson.id]) ? "current" : "locked";
}

/** Marca o capítulo de abertura da fase como lido. */
/** XP por ler um artigo das Novidades até o fim (uma vez por artigo). */
export const NEWS_XP = 10;

export function readNews(p: UserProgress, slug: string, now = new Date()): UserProgress {
  if (p.newsRead?.[slug]) return p;
  return { ...addXp(p, NEWS_XP, now), newsRead: { ...p.newsRead, [slug]: now.toISOString() } };
}

/* ------------------------------ Missões práticas ------------------------------ */

/** XP de uma missão concluída (vale uma vez só). */
export const MISSION_XP = 30;

/** Marca ou desmarca um passo da missão. */
export function toggleMissionStep(p: UserProgress, missionId: string, stepId: string): UserProgress {
  const cur = p.missions?.[missionId] ?? { steps: [] };
  const steps = cur.steps.includes(stepId) ? cur.steps.filter((s) => s !== stepId) : [...cur.steps, stepId];
  return { ...p, missions: { ...p.missions, [missionId]: { ...cur, steps } } };
}

/** Conclui a missão: +XP (conta para a meta do dia e a ofensiva) na primeira vez. */
export function completeMission(p: UserProgress, missionId: string, now = new Date()): UserProgress {
  const cur = p.missions?.[missionId] ?? { steps: [] };
  if (cur.doneAt) return p;
  return { ...addXp(p, MISSION_XP, now), missions: { ...p.missions, [missionId]: { ...cur, doneAt: now.toISOString() } } };
}

export function seeChapter(p: UserProgress, phaseId: string, now = new Date()): UserProgress {
  if (p.chapters?.[phaseId]) return p;
  return { ...p, chapters: { ...p.chapters, [phaseId]: now.toISOString() } };
}

/**
 * Antes da primeira aula de uma fase, mostra o capítulo de abertura.
 * Não mostra para quem já leu nem para quem já fez alguma aula da fase.
 */
export function shouldShowChapter(p: UserProgress, phaseId: string): boolean {
  if (p.chapters?.[phaseId]) return false;
  const phase = phases.find((ph) => ph.id === phaseId);
  if (!phase || !phase.moduleIds.length) return false;
  return !phaseLessons(phase).some((r) => p.completedLessons[r.lesson.id]);
}

/** A próxima lição da sequência obrigatória (a que ganha o "Começar" na trilha). */
export function nextLesson(p: UserProgress) {
  return requiredChain(p).find((r) => !p.completedLessons[r.lesson.id] && lessonStatus(p, r.lesson.id) === "current");
}

/** Primeira lição logo depois do cadastro, conforme o nível escolhido. */
export function firstLessonFor(level?: string): string {
  const starter = track.modules.find((m) => m.starter && level && m.starter.requiredForLevels.includes(level));
  return starter?.lessons[0]?.id ?? track.onboarding.firstLessonId;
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
