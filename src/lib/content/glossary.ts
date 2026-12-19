import type { UserProgress } from "@/lib/progress/types";
import { allLessons, phases, track, type LessonRef } from "./track";
import type { Callout, Card, GlossaryTerm } from "./types";

/** Dicionário do Vendedor: termos, busca e o selo "Já visto na trilha". */
export const glossaryCategories = track.glossary?.categories ?? [];
export const glossaryTerms: GlossaryTerm[] = track.glossary?.terms ?? [];

export function getTerm(id: string): GlossaryTerm | undefined {
  return glossaryTerms.find((t) => t.id === id);
}

/** Selos "Traduzindo" (e qualquer selo com termo) de um cartão. */
function cardTermIds(c: Card): string[] {
  const out: (Callout | undefined)[] = [];
  if (c.type === "chat_pill") out.push(c.callout, c.creatorVariant?.callout);
  if (c.type === "boss_chat") out.push(c.callout);
  if ("explanation" in c) out.push(c.explanation.callout);
  return out.filter((x): x is Callout => !!x?.glossaryTermId).map((x) => x.glossaryTermId!);
}

/** Em quais aulas cada termo aparece: selos com o termo + o mapa `seenIn` do conteúdo. */
const lessonsByTerm: Record<string, LessonRef[]> = (() => {
  const map: Record<string, Set<string>> = {};
  const add = (term: string, lesson: string) => (map[term] ??= new Set()).add(lesson);
  for (const ref of allLessons) for (const c of ref.lesson.cards) for (const t of cardTermIds(c)) add(t, ref.lesson.id);
  for (const [term, lessons] of Object.entries(track.glossary?.seenIn ?? {})) for (const l of lessons) add(term, l);
  return Object.fromEntries(Object.entries(map).map(([t, ids]) => [t, allLessons.filter((r) => ids.has(r.lesson.id))]));
})();

export function termLessons(id: string): LessonRef[] {
  return lessonsByTerm[id] ?? [];
}

/** Termo já estudado: alguma aula em que ele aparece foi concluída. */
export function isTermSeen(p: UserProgress | null | undefined, id: string): boolean {
  return !!p && termLessons(id).some((r) => p.completedLessons[r.lesson.id]);
}

/** Onde a pessoa pratica o termo: a primeira aula em que aparece ou, se ainda não tem aula, a fase. */
export function termWhere(t: GlossaryTerm): string {
  const first = termLessons(t.id)[0];
  if (first) return first.lesson.kind === "lesson" ? `Aula ${first.lesson.code} · ${first.lesson.title}` : first.lesson.title;
  const ph = phases.find((p) => p.order === t.phaseOrder);
  return ph ? `Fase ${ph.order} · ${ph.title}` : `Fase ${t.phaseOrder}`;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

const haystacks = new Map(glossaryTerms.map((t) => [t.id, norm([t.term, t.shortName ?? "", t.oneLineDef, ...t.synonyms].join(" "))]));

/** Busca sem acento e sem maiúsculas; com várias palavras, todas precisam aparecer. Termos com o nome batendo vêm primeiro. */
export function searchTerms(query: string, category: string = "todos"): GlossaryTerm[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  const list = glossaryTerms.filter((t) => (category === "todos" || t.category === category) && words.every((w) => haystacks.get(t.id)!.includes(w)));
  if (!words.length) return list;
  const inName = (t: GlossaryTerm) => words.every((w) => norm(`${t.term} ${t.shortName ?? ""}`).includes(w));
  return [...list.filter(inName), ...list.filter((t) => !inName(t))];
}
