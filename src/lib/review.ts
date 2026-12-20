/**
 * REVISÃO INTELIGENTE (Beta 2.0 · Sprint 4)
 * ---------------------------------------------------------------
 * Agrupa os erros por habilidade (skill tag dos cards), aponta o ponto
 * mais fraco e monta treinos curtos: primeiro os erros pendentes daquela
 * habilidade, depois cards das aulas já concluídas para reforçar.
 */
import { allLessons, gradedCount } from "@/lib/content/track";
import type { Card, SkillTag } from "@/lib/content/types";
import type { IconKey } from "@/lib/icons";
import type { UserProgress } from "@/lib/progress/types";

export const SKILL_META: Record<SkillTag, { label: string; icon: IconKey }> = {
  basico: { label: "Primeiros passos", icon: "sprout" },
  precificacao: { label: "Preço e margem", icon: "calculator" },
  anuncios: { label: "Anúncios e vitrine", icon: "megaphone" },
  logistica: { label: "Logística e estoque", icon: "truck" },
  atendimento: { label: "Atendimento e reputação", icon: "message" },
  ads: { label: "Tráfego pago (Ads)", icon: "target" },
  gestao: { label: "Gestão e escala", icon: "chart" },
};

export const SESSION_SIZE = 8;

export interface SkillReport {
  skill: SkillTag;
  label: string;
  icon: IconKey;
  /** Erros ainda não revisados desta habilidade. */
  pending: number;
  right: number;
  wrong: number;
  /** Acerto histórico (0..1); undefined sem respostas registradas. */
  accuracy?: number;
  /** Cards disponíveis para treino (aulas concluídas + erros). */
  available: number;
  /** Quanto maior, mais fraca (ordena a lista). */
  weakness: number;
}

/** Cards treináveis de aulas concluídas (sem o "papo rápido", que não vale ponto). */
function practiceCards(p: UserProgress) {
  return allLessons
    .filter((r) => p.completedLessons[r.lesson.id])
    .flatMap((r) => r.lesson.cards.filter((c) => c.skill && gradedCount(c) > 0).map((card) => ({ card, lessonId: r.lesson.id })));
}

export function skillReport(p: UserProgress): SkillReport[] {
  const pool = practiceCards(p);
  const cardSkill = new Map<string, SkillTag | undefined>();
  for (const r of allLessons) for (const c of r.lesson.cards) cardSkill.set(c.id, c.skill);

  return (Object.keys(SKILL_META) as SkillTag[])
    .map((skill) => {
      const pending = p.mistakes.filter((m) => cardSkill.get(m.cardId) === skill).length;
      const stat = p.skills?.[skill] ?? { right: 0, wrong: 0 };
      const answered = stat.right + stat.wrong;
      const accuracy = answered > 0 ? stat.right / answered : undefined;
      const available = new Set([
        ...pool.filter((x) => x.card.skill === skill).map((x) => x.card.id),
        ...p.mistakes.filter((m) => cardSkill.get(m.cardId) === skill).map((m) => m.cardId),
      ]).size;
      // Erro pendente pesa mais; depois, a taxa de erro (com um mínimo de respostas para não exagerar)
      const weakness = pending * 2 + (accuracy !== undefined && answered >= 3 ? (1 - accuracy) * 10 : 0);
      return { skill, ...SKILL_META[skill], pending, right: stat.right, wrong: stat.wrong, accuracy, available, weakness };
    })
    .filter((r) => r.available > 0)
    .sort((a, b) => b.weakness - a.weakness || (a.accuracy ?? 1) - (b.accuracy ?? 1));
}

/** Habilidade mais fraca (só se houver algum sinal de dificuldade). */
export function weakestSkill(p: UserProgress): SkillReport | undefined {
  const top = skillReport(p)[0];
  return top && top.weakness > 0 ? top : undefined;
}

function shuffle<T>(list: T[], seed = Date.now()): T[] {
  const a = [...list];
  let s = seed % 2147483647 || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 48271) % 2147483647;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Treino de uma habilidade: erros pendentes primeiro (os mais errados antes), depois reforço. */
export function smartSession(p: UserProgress, skill: SkillTag, size = SESSION_SIZE, seed?: number): { card: Card; lessonId: string }[] {
  const byId = new Map<string, { card: Card; lessonId: string }>();
  for (const r of allLessons) for (const c of r.lesson.cards) byId.set(c.id, { card: c, lessonId: r.lesson.id });

  const mistakes = [...p.mistakes]
    .sort((a, b) => b.misses - a.misses)
    .map((m) => byId.get(m.cardId))
    .filter((x): x is { card: Card; lessonId: string } => !!x && x.card.skill === skill);
  const taken = new Set(mistakes.map((x) => x.card.id));
  const extra = shuffle(
    practiceCards(p).filter((x) => x.card.skill === skill && !taken.has(x.card.id)),
    seed,
  );
  return [...mistakes, ...extra].slice(0, Math.max(size, Math.min(mistakes.length, 12)));
}
