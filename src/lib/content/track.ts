import { appConfig } from "@/config/app.config";
import type { Card, Lesson, Module, Phase } from "./types";

export const track = appConfig.track;

export interface LessonRef {
  lesson: Lesson;
  module: Module;
  /** Índice global na trilha (para desbloqueio sequencial). */
  index: number;
}

const flat: LessonRef[] = track.modules
  .flatMap((module) => module.lessons.map((lesson) => ({ lesson, module, index: 0 })))
  .map((ref, index) => ({ ...ref, index }));

export const allLessons = flat;

export function getLesson(id: string): LessonRef | undefined {
  return flat.find((r) => r.lesson.id === id);
}

/* ------------------------------ Fases ------------------------------ */

export const phases: Phase[] = track.phases ?? [];

export function getPhase(id: string): Phase | undefined {
  return phases.find((p) => p.id === id);
}

export function phaseOfModule(moduleId: string): Phase | undefined {
  return phases.find((p) => p.moduleIds.includes(moduleId));
}

export function phaseOfLesson(lessonId: string): Phase | undefined {
  const ref = getLesson(lessonId);
  return ref ? phaseOfModule(ref.module.id) : undefined;
}

/** Lições de uma fase, na ordem da trilha. */
export function phaseLessons(phase: Phase): LessonRef[] {
  return flat.filter((r) => phase.moduleIds.includes(r.module.id));
}

/** Módulos que não estão em nenhuma fase (aparecem no fim da trilha). */
export const modulesWithoutPhase: Module[] = track.modules.filter((m) => !phases.some((p) => p.moduleIds.includes(m.id)));

export function getCard(cardId: string): { card: Card; lesson: Lesson } | undefined {
  for (const { lesson } of flat) {
    const card = lesson.cards.find((c) => c.id === cardId);
    if (card) return { card, lesson };
  }
  return undefined;
}

/** Quantidade de "interações avaliadas" de um card (boss tem várias rodadas). */
export function gradedCount(card: Card): number {
  if (card.type === "chat_pill") return 0;
  if (card.type === "boss_chat") return card.rounds.length;
  return 1; // xray: 1 resposta (certa se achou os erros sem marcar item certo)
}

/** Texto curto para listar um card na aba de revisão. */
export function cardPreview(card: Card): string {
  switch (card.type) {
    case "chat_pill":
      return card.message.replace(/\*\*/g, "");
    case "multiple_choice":
    case "visual_battle":
    case "margin_challenge":
      return card.question;
    case "order_steps":
      return card.instruction;
    case "xray":
      return `Raio-X: ${card.prompt}`;
    case "boss_chat":
      return card.rounds.length > 1
        ? `Atendimento: ${card.customer.name} (${card.rounds.length} rodadas)`
        : `${card.customer.name}: ${card.rounds[0]?.messages[0]?.text ?? "atendimento"}`;
  }
}

export const CARD_TYPE_META: Record<Card["type"], { label: string; icon: import("@/lib/icons").IconKey }> = {
  chat_pill: { label: "Papo rápido", icon: "message" },
  multiple_choice: { label: "Quiz", icon: "target" },
  visual_battle: { label: "Batalha visual", icon: "swords" },
  order_steps: { label: "Monte a ordem", icon: "layers" },
  margin_challenge: { label: "Desafio de margem", icon: "calculator" },
  boss_chat: { label: "Chefão", icon: "crown" },
  xray: { label: "Raio-X", icon: "search" },
};
