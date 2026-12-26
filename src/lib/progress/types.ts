import type { SkillTag } from "@/lib/content/types";

export interface LessonRecord {
  completedAt: string;
  bestAccuracy: number;
  xpEarned: number;
}

export interface MistakeEntry {
  cardId: string;
  lessonId: string;
  addedAt: string;
  misses: number;
}

/** Tudo o que é salvo do usuário. Mesmo formato no localStorage e no Supabase. */
export interface UserProgress {
  version: 1;
  /** Momento da última ação do usuário (ISO). Decide quem vence na sincronização. */
  updatedAt?: string;
  onboarding: {
    completed: boolean;
    level?: string;
    goal?: string;
    dailyMinutes?: number;
    /** Escolheu pular o módulo de base mesmo tendo marcado "começando do zero". */
    skipStarter?: boolean;
  };
  xp: number;
  /** XP por dia (YYYY-MM-DD) — usado na meta diária. */
  xpByDay: Record<string, number>;
  streak: { count: number; best: number; lastActiveDay: string | null };
  hearts: { count: number; lastRefillDay: string | null };
  completedLessons: Record<string, LessonRecord>;
  /** Fila de revisão: cards errados ainda não corrigidos. */
  mistakes: MistakeEntry[];
  pro: { active: boolean; waitlist: boolean };
  /** Capítulos de abertura já lidos: id da fase → quando (ISO). Opcional: progresso antigo não tem. */
  chapters?: Record<string, string>;
  /** Artigos da seção Novidades lidos até o fim: slug → quando (ISO). Dá XP uma vez só. */
  newsRead?: Record<string, string>;
  /**
   * Missões práticas (Beta 2.12): id → passos marcados e quando concluiu (ISO).
   * Opcional: progresso antigo não tem.
   */
  missions?: Record<string, { steps: string[]; doneAt?: string }>;
  /** Avatar escolhido no Perfil (ex.: "avatar-3"). Sem ele, a letra V. */
  avatar?: string;
  stats: { answered: number; correct: number };
  /**
   * Acertos e erros por habilidade (Revisão Inteligente). Opcional: progresso
   * antigo não tem, e a revisão usa os erros pendentes como ponto de partida.
   */
  skills?: Partial<Record<SkillTag, SkillStat>>;
}

export interface SkillStat {
  right: number;
  wrong: number;
  /** Último erro (ISO). */
  lastErrorAt?: string;
}
