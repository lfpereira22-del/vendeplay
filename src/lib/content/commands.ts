import { hasFullAccess, proGatingOn } from "@/lib/access";
import { getLesson, track } from "@/lib/content/track";
import type { AiCommand } from "@/lib/content/types";
import type { UserProgress } from "@/lib/progress/types";

/** Comandos de IA prontos da trilha. */
export const commands = track.commands;

export function getCommand(id: string): AiCommand | undefined {
  return commands?.items.find((c) => c.id === id);
}

/** Monta o texto final: `{campo}` vira o que a pessoa digitou (vazio fica [CAMPO] para ela completar na IA). */
export function fillCommand(c: AiCommand, values: Record<string, string>): string {
  return c.template.replace(/\{(\w+)\}/g, (_, id: string) => {
    const v = values[id]?.trim();
    if (v) return v;
    const f = c.fields.find((x) => x.id === id);
    return `[${(f?.label ?? id).toUpperCase()}]`;
  });
}

/** Endereço que abre o ChatGPT com o comando já digitado. */
export function chatGptUrl(text: string): string {
  return `https://chatgpt.com/?q=${encodeURIComponent(text)}`;
}

/** Pode usar este comando? Os marcados `pro` pedem o Pro quando o controle estiver ligado. */
export function canUseCommand(p: UserProgress | null | undefined, c: AiCommand): boolean {
  return !c.pro || !proGatingOn() || hasFullAccess(p);
}

/** "Aprenda na Aula 3.2". */
export function commandLessonLabel(c: AiCommand): string | null {
  const ref = c.lessonId ? getLesson(c.lessonId) : undefined;
  if (!ref) return null;
  return ref.lesson.kind === "lesson" ? `Aula ${ref.lesson.code}` : ref.lesson.title;
}
