/**
 * VOZ DO MENTOR (Beta 2.0 · Sprint 5)
 * ---------------------------------------------------------------
 * Sorteia falas dos bancos de `track.mentor.voice`, evitando repetir as
 * últimas usadas (memória no aparelho), e escolhe o banco certo para
 * cada momento: acerto, sequência, revanche, Chefão, saudação do dia...
 */
import { track } from "@/lib/content/track";
import type { MentorMood, MentorVoice } from "@/lib/content/types";
import { dailyGoalXp, dayKey, nextLesson, todayXp } from "@/lib/progress/engine";
import type { UserProgress } from "@/lib/progress/types";

export const voice: MentorVoice | undefined = track.mentor.voice;

const RECENT_KEY = "vp:leo:recent";
const RECENT_MAX = 40;

function recent(key = RECENT_KEY): string[] {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]") as string[];
  } catch {
    return [];
  }
}

function remember(line: string, key = RECENT_KEY) {
  try {
    localStorage.setItem(key, JSON.stringify([line, ...recent(key).filter((l) => l !== line)].slice(0, RECENT_MAX)));
  } catch {}
}

/** Troca {n}, {xp}, {aula}, {habilidade}. */
export function fill(text: string, vars: Record<string, string | number> = {}): string {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/**
 * Sorteia uma fala da lista, fugindo das últimas usadas.
 * Em listas curtas, evita pelo menos a última.
 */
export function pick(list: string[] | undefined, vars?: Record<string, string | number>, fallback = "", memory = RECENT_KEY): string {
  if (!list?.length) return fill(fallback, vars);
  const used = recent(memory);
  let pool = list.filter((l) => !used.includes(l));
  if (!pool.length) {
    // Todas já saíram: só não repete a última desta lista
    const lastUsed = used.find((u) => list.includes(u));
    pool = list.length > 1 ? list.filter((l) => l !== lastUsed) : list;
  }
  const line = pool[Math.floor(Math.random() * pool.length)];
  remember(line, memory);
  return fill(line, vars);
}

/* ------------------------------ Feedback ------------------------------ */

export interface FeedbackContext {
  correct: boolean;
  /** Acertos seguidos nesta sessão, contando este. */
  streak: number;
  /** Erros seguidos nesta sessão, contando este. */
  wrongStreak: number;
  /** A resposta anterior foi erro. */
  afterMiss: boolean;
  /** Card que estava na fila de erros (revisão). */
  revenge: boolean;
  boss: boolean;
}

/** Título do feedback conforme a situação. */
export function feedbackTitle(ctx: FeedbackContext): { title: string; mood: MentorMood } {
  const f = voice?.feedback;
  if (ctx.correct) {
    if (ctx.revenge) return { title: pick(f?.revenge, {}, "Revanche vencida!"), mood: "comemorando" };
    if (ctx.streak >= 3 && (ctx.streak === 3 || ctx.streak % 2 === 1)) return { title: pick(f?.streak, { n: ctx.streak }, "Mandou bem!"), mood: "comemorando" };
    if (ctx.afterMiss) return { title: pick(f?.bounceBack, {}, "Mandou bem!"), mood: "feliz" };
    if (ctx.boss) return { title: pick(f?.bossRight, {}, "Mandou bem!"), mood: "feliz" };
    return { title: pick(f?.right, {}, "Mandou bem!"), mood: "feliz" };
  }
  if (ctx.wrongStreak >= 2) return { title: pick(f?.wrongAgain, {}, "Quase lá!"), mood: "pensativo" };
  if (ctx.boss) return { title: pick(f?.bossWrong, {}, "Quase lá!"), mood: "preocupado" };
  return { title: pick(f?.wrong, {}, "Quase lá!"), mood: "pensativo" };
}

/**
 * A explicação começa com uma exclamação curta?
 * - Genérica ("Exato!", "Raio-X perfeito!") → sai do texto e o título vem do banco.
 * - Especial ("Jogada de mestre!") → vira o próprio título.
 */
export function splitOpener(explanation: string): { opener?: string; generic: boolean; body: string } {
  const m = explanation.match(/^([^.!?:\n]{2,32}!)\s+([\s\S]+)$/);
  if (!m) return { generic: false, body: explanation };
  const norm = (s: string) => s.trim().toLowerCase();
  const generic = (voice?.genericOpeners ?? []).some((g) => norm(g) === norm(m[1]));
  return { opener: m[1], generic, body: m[2] };
}

/* ------------------------------ Conclusão ------------------------------ */

export function finishLine(args: { kind: "lesson" | "boss" | "challenge" | "review"; passed: boolean; accuracy: number }): { line: string; mood: MentorMood } {
  const f = voice?.finish;
  if (args.kind === "boss") return args.passed ? { line: pick(f?.bossWin), mood: "comemorando" } : { line: pick(f?.bossFail), mood: "preocupado" };
  if (args.kind === "challenge") return { line: pick(f?.challenge), mood: "comemorando" };
  if (args.accuracy >= 1) return { line: pick(f?.perfect), mood: "comemorando" };
  if (args.accuracy >= 0.7) return { line: pick(f?.good), mood: "feliz" };
  return { line: pick(f?.low), mood: "pensativo" };
}

/* ------------------------------ Saudação ------------------------------ */

function daysBetween(a: string, b: string) {
  return Math.round((new Date(`${b}T12:00:00`).getTime() - new Date(`${a}T12:00:00`).getTime()) / 86400000);
}

/** Fala do mentor no topo da Trilha, pela prioridade do momento. */
export function greeting(p: UserProgress, now = new Date()): { text: string; mood: MentorMood } {
  const g = voice?.greet;
  const today = dayKey(now);
  const last = p.streak.lastActiveDay;
  const next = nextLesson(p);
  const goal = dailyGoalXp(p);
  const xp = todayXp(p, now);

  if (!Object.keys(p.completedLessons).length) return { text: pick(g?.firstTime), mood: "feliz" };
  if (last && daysBetween(last, today) >= 3) return { text: pick(g?.comeback), mood: "feliz" };
  if (!p.pro.active && p.hearts.count <= 0) return { text: pick(g?.noHearts), mood: "preocupado" };
  if (xp >= goal) return { text: pick(g?.goalDone), mood: "comemorando" };
  if (next?.lesson.kind === "boss") return { text: pick(g?.bossAhead, { aula: next.lesson.title }), mood: "pensativo" };
  if (p.streak.count >= 3 && last !== today) return { text: pick(g?.streak, { n: p.streak.count }), mood: "feliz" };
  if (xp > 0) return { text: pick(g?.goalLeft, { xp: goal - xp }), mood: "feliz" };
  const h = now.getHours();
  const bank = h < 12 && h >= 5 ? g?.morning : h < 18 && h >= 5 ? g?.afternoon : g?.night;
  return { text: pick(bank), mood: "feliz" };
}

/** Fala fixa no dia para um lugar (ex.: plaquinha de cada módulo): varia entre lugares e dias, sem piscar. */
export function stableLine(list: string[] | undefined, key: string, now = new Date()): string {
  if (!list?.length) return "";
  let h = 0;
  for (const ch of key + dayKey(now)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}
