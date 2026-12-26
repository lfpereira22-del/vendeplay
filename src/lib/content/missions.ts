import { getLesson, track } from "@/lib/content/track";
import type { Mission } from "@/lib/content/types";
import type { UserProgress } from "@/lib/progress/types";

/** Missões práticas da trilha, na ordem dos módulos. */
export const missions: Mission[] = track.missions ?? [];

export function getMission(id: string): Mission | undefined {
  return missions.find((m) => m.id === id);
}

/** Missão que libera ao concluir esta aula. */
export function missionAfter(lessonId: string): Mission | undefined {
  return missions.find((m) => m.afterLessonId === lessonId);
}

export type MissionStatus = "locked" | "open" | "doing" | "done";

export function missionStatus(p: UserProgress | null | undefined, m: Mission): MissionStatus {
  const s = p?.missions?.[m.id];
  if (s?.doneAt) return "done";
  if (!p?.completedLessons[m.afterLessonId]) return "locked";
  return s?.steps.length ? "doing" : "open";
}

/** Rótulo da aula que libera a missão (ex.: "Aula 3.2"). */
export function missionSourceLabel(m: Mission): string {
  const ref = getLesson(m.afterLessonId);
  if (!ref) return "a aula";
  return ref.lesson.kind === "lesson" ? `Aula ${ref.lesson.code}` : ref.lesson.title;
}

/** A próxima missão para mostrar no início: a em andamento, senão a primeira liberada. */
export function nextMission(p: UserProgress | null | undefined): Mission | undefined {
  return missions.find((m) => missionStatus(p, m) === "doing") ?? missions.find((m) => missionStatus(p, m) === "open");
}

export function missionCounts(p: UserProgress | null | undefined) {
  return { done: missions.filter((m) => missionStatus(p, m) === "done").length, total: missions.length };
}
