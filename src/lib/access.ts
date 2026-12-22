/**
 * ACESSO GRÁTIS × PRO (Beta 2.0)
 * ---------------------------------------------------------------
 * Adaptação do src/data/phases/index.ts da especificação ao formato do app.
 * Funções PURAS: recebem o progresso e respondem o que a pessoa pode abrir.
 *
 * Matriz (com `appConfig.pro.gating` ligado):
 * - Grátis: Fase 0, Fase 1 (M1–M2), Módulo 3, a Aula 4.1 (degustação do M4) e a L.1 do bônus de Live.
 * - Pro: o resto do M4 (com o Desafio de Escala 1), Fases 3 e 4, vidas
 *   ilimitadas, revisão inteligente e as ferramentas desbloqueáveis.
 * - Capítulos de abertura: sempre abertos (prévia de todas as fases).
 * - Aula já concluída: sempre aberta (ninguém perde o que já fez).
 *
 * Com o interruptor desligado (beta), tudo fica liberado para todos.
 */
import { appConfig } from "@/config/app.config";
import { allLessons, getLesson } from "@/lib/content/track";
import type { Lesson, Module, ToolId } from "@/lib/content/types";
import type { UserProgress } from "@/lib/progress/types";

/** O controle Grátis × Pro está valendo? */
export function proGatingOn(): boolean {
  return appConfig.pro.gating;
}

/** A pessoa tem o Pro ativo? */
export function isProActive(p: UserProgress | null | undefined): boolean {
  return !!p?.pro.active;
}

/** Tem acesso a tudo (Pro ativo ou controle desligado)? */
export function hasFullAccess(p: UserProgress | null | undefined): boolean {
  return !proGatingOn() || isProActive(p);
}

/** Nível efetivo da aula: o dela, se tiver; senão herda do módulo ("partial" e "pro" → Pro). */
export function lessonAccess(lesson: Lesson, module: Module): "free" | "pro" {
  if (lesson.access) return lesson.access;
  return module.access === "free" ? "free" : "pro";
}

export interface AccessCheck {
  allowed: boolean;
  reason?: "pro_required";
  /** Aula grátis dentro de um módulo Pro (ex.: 4.1). */
  isFreePreview?: boolean;
}

/** Pode abrir esta aula, Chefão ou Desafio? (Não olha a ordem da trilha, só o plano.) */
export function canAccessLesson(p: UserProgress | null | undefined, lessonId: string): AccessCheck {
  const ref = getLesson(lessonId);
  if (!ref) return { allowed: false, reason: "pro_required" };
  if (hasFullAccess(p) || p?.completedLessons[lessonId]) return { allowed: true };
  if (lessonAccess(ref.lesson, ref.module) === "free") return { allowed: true, isFreePreview: ref.module.access !== "free" };
  return { allowed: false, reason: "pro_required" };
}

/** Resumo do módulo para o cartão da trilha. */
export function moduleAccess(p: UserProgress | null | undefined, module: Module) {
  const free = module.lessons.filter((l) => canAccessLesson(p, l.id).allowed);
  return {
    /** Nenhuma aula do módulo abre: cartão todo trancado. */
    locked: free.length === 0,
    /** Parte aberta, parte Pro (ex.: M4 com a 4.1 de degustação). */
    partial: free.length > 0 && free.length < module.lessons.length,
    freeLessonIds: free.map((l) => l.id),
  };
}

/** Vidas ilimitadas: só no Pro. Com o controle desligado, as vidas continuam como no beta. */
export function hasUnlimitedLives(p: UserProgress | null | undefined): boolean {
  return isProActive(p);
}

/** Revisão Inteligente (treino por ponto fraco). */
export function canUseSmartReview(p: UserProgress | null | undefined): boolean {
  return hasFullAccess(p);
}

/* ------------------------- Ferramentas desbloqueáveis ------------------------- */

/** Ferramentas liberadas pelas aulas concluídas (prêmio do Chefão 5 e do Desafio Final). */
export function unlockedTools(p: UserProgress | null | undefined): ToolId[] {
  if (!p) return [];
  return allLessons.flatMap((r) => (r.lesson.reward?.tool && p.completedLessons[r.lesson.id] ? [r.lesson.reward.tool] : []));
}

/** Aula que libera a ferramenta. */
export function toolSource(tool: ToolId) {
  return allLessons.find((r) => r.lesson.reward?.tool === tool);
}

export function canAccessTool(p: UserProgress | null | undefined, tool: ToolId): { allowed: boolean; reason?: "pro_required" | "not_unlocked_yet" } {
  if (!unlockedTools(p).includes(tool)) return { allowed: false, reason: "not_unlocked_yet" };
  if (!hasFullAccess(p)) return { allowed: false, reason: "pro_required" };
  return { allowed: true };
}

/** Números da trilha (tela do Pro, Sobre). */
export function courseStats() {
  const units = allLessons.length;
  const free = allLessons.filter((r) => lessonAccess(r.lesson, r.module) === "free").length;
  return {
    units,
    lessons: allLessons.filter((r) => r.lesson.kind === "lesson").length,
    bosses: allLessons.filter((r) => r.lesson.kind === "boss").length,
    challenges: allLessons.filter((r) => r.lesson.kind === "challenge").length,
    freeUnits: free,
    proUnits: units - free,
  };
}
