/**
 * FORMATO DE CONTEÚDO DA BETA 2.0 (o mesmo do VENDEPLAY_V2_SPEC.md)
 * ---------------------------------------------------------------
 * Os módulos novos são escritos neste formato, mais fácil de redigir
 * (mentor_talk, quiz com 4 opções, client_chat...). O tradutor
 * `fromV2Module` converte para os tipos do motor (`types.ts`), então
 * nenhuma tela precisa saber que o conteúdo veio deste formato.
 */
import type { IconKey } from "@/lib/icons";
import type { BossChatCard, Callout, Card, InfoVisual, Lesson, MarginChallengeCard, Medal, Module, Phase, ProductArt, SkillTag, ToolId } from "./types";

export type { Callout as CalloutBox, SkillTag };

export interface VisualComparisonItem {
  title: string;
  subtitle?: string;
  highlight?: string;
  bullets?: string[];
  badge?: string;
}

export interface VisualCard {
  kind: "comparison" | "breakdown" | "sku_grid" | "funnel" | "checklist";
  title: string;
  caption?: string;
  items: VisualComparisonItem[];
}

export interface MentorTalkActivity {
  id: string;
  type: "mentor_talk";
  speaker: "leo" | "creator";
  badge: string;
  headline: string;
  paragraphs: string[];
  visualCard?: VisualCard;
  callout?: Callout;
  /** Ilustração opcional do balão (mesmas imagens das aulas antigas). */
  image?: string;
  /** Versão exibida quando o Modo Criador está ligado. */
  creatorVariant?: { headline: string; paragraphs: string[]; callout?: Callout };
}

export interface QuizActivity {
  id: string;
  type: "quiz";
  skillTag: SkillTag;
  question: string;
  contextNote?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  feedbackCorrect: string;
  feedbackWrong: string;
  callout?: Callout;
}

export interface VisualBattleOption {
  id: "A" | "B";
  label: string;
  title: string;
  details: string[];
  highlightMetric?: string;
}

export interface VisualBattleActivity {
  id: string;
  type: "visual_battle";
  skillTag: SkillTag;
  prompt: string;
  optionA: VisualBattleOption;
  optionB: VisualBattleOption;
  correctOption: "A" | "B";
  feedbackCorrect: string;
  feedbackWrong: string;
  callout?: Callout;
}

export interface OrderStepsActivity {
  id: string;
  type: "order_steps";
  skillTag: SkillTag;
  prompt: string;
  /** Ordem correta: o app embaralha. */
  correctOrder: string[];
  feedbackCorrect: string;
  feedbackWrong: string;
  callout?: Callout;
}

export interface XRayZone {
  id: string;
  label: string;
  value?: string;
  isError: boolean;
  feedback: string;
}

export interface XRayActivity {
  id: string;
  type: "xray";
  skillTag: SkillTag;
  scenarioType: "listing" | "statement" | "shipping" | "dashboard";
  prompt: string;
  headerTitle: string;
  headerSubtitle?: string;
  requiredErrors: number;
  zones: XRayZone[];
  summaryCallout?: Callout;
  /** Opcionais: sem eles, o app usa um texto padrão. */
  feedbackCorrect?: string;
  feedbackWrong?: string;
}

export interface ChatTurnOption {
  id: string;
  text: string;
  isCorrect: boolean;
  characterReaction: string;
  feedback: string;
}

export interface ChatRound {
  id: string;
  incomingMessage: string;
  options: [ChatTurnOption, ChatTurnOption, ChatTurnOption];
}

export type CharacterId = "bia" | "carlos" | "marina" | "juliana" | "rafael" | "marta" | "carla" | "paula" | "distribuidora";

export interface ClientChatActivity {
  id: string;
  type: "client_chat";
  skillTag: SkillTag;
  characterId: CharacterId;
  characterName: string;
  characterRole: string;
  contextBanner: string;
  rounds: ChatRound[];
  callout?: Callout;
}

/** Slider livre de preço (VENDEPLAY_V2_SPEC: margin_slider). Valores por pedido. */
export interface MarginSliderActivity {
  id: string;
  type: "margin_slider";
  skillTag: SkillTag;
  mode: "free_slider";
  prompt: string;
  productLabel: string;
  /** Ilustração do produto no app (não existe no spec). */
  productArt: ProductArt;
  productImage?: string;
  productCost: number;
  commissionPct: number;
  fixedFee: number;
  taxPct: number;
  packagingAndShipping: number;
  adsPct?: number;
  /** Nome do custo de adsPct na tela (padrão "Anúncio (ACOS)"), ex.: "Afiliada". */
  adsLabel?: string;
  /** Nome da comissão na tela (padrão "Comissão"), ex.: "Pagamento" na loja própria. */
  commissionLabel?: string;
  minPrice: number;
  maxPrice: number;
  step: number;
  initialPrice: number;
  targetMarginMinPct: number;
  maxCompetitorPrice?: number;
  /** Nome do teto no veredito. Padrão: "Rival". */
  competitorLabel?: string;
  disclaimerNote?: string;
  feedbackSuccess: string;
  feedbackTooLow: string;
  feedbackTooHigh?: string;
  callout?: Callout;
}

export type LessonActivity =
  | MentorTalkActivity
  | QuizActivity
  | VisualBattleActivity
  | OrderStepsActivity
  | XRayActivity
  | ClientChatActivity
  | MarginSliderActivity;

export interface V2Lesson {
  id: string;
  code: string;
  title: string;
  takeaway: string;
  xpReward: number;
  estimatedMinutes: number;
  kind: "lesson" | "boss";
  /** Opcional: sem valor, herda do módulo (ex.: Aula 4.1 "free" dentro do M4 "partial"). */
  access?: "free" | "pro";
  bossConfig?: {
    startReputationPct: number;
    winReputationPct: number;
    correctDeltaPct: number;
    wrongDeltaPct: number;
    medalId: string;
    medalTitle: string;
  };
  activities: LessonActivity[];
}

export interface V2Module {
  id: string;
  phaseId: string;
  order: number;
  title: string;
  subtitle: string;
  access: "free" | "partial" | "pro";
  lessons: V2Lesson[];
}

export interface V2Phase {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  access: "free" | "partial" | "pro";
  optionalForExperienced: boolean;
  chapter: {
    headline: string;
    heroImage: string;
    paragraphs: string[];
    keyOutcomes: [string, string, string];
    callout: Callout;
  };
  moduleIds: string[];
}

/* ------------------------------ Tradutor ------------------------------ */

/** Textos padrão do Raio-X: variam por card (sempre o mesmo texto para o mesmo card). */
const XRAY_RIGHT = [
  "Você achou todos os erros sem marcar nenhum ponto que estava certo.",
  "Olho clínico: todos os problemas encontrados e nenhum alarme falso.",
  "Achou cada erro e deixou em paz o que estava certo. Leitura de profissional.",
  "Nenhum erro escapou e nenhum acerto foi marcado à toa.",
];
const XRAY_WRONG = [
  "Você achou os erros, mas marcou pontos que estavam certos. Releia a explicação de cada um.",
  "Os erros estão aí, mas alguns pontos certos entraram na lista. Confira o porquê de cada um.",
  "Achou os problemas, mas marcou também o que estava certo. Veja a explicação ponto a ponto.",
  "Quase: os erros foram encontrados, mas sobrou marcação em ponto certo. Releia cada explicação.",
];

function variant(list: string[], id: string): string {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return list[h % list.length];
}

/** Rostos dos personagens em /public/images. Sem arquivo, o app mostra as iniciais. */
const AVATARS: Partial<Record<CharacterId, string>> = {
  bia: "/images/cliente-bia.webp",
  carlos: "/images/cliente-carlos.webp",
  marina: "/images/cliente-marina.webp",
  juliana: "/images/cliente-juliana.webp",
  rafael: "/images/cliente-rafael.webp",
  marta: "/images/cliente-marta.webp",
  carla: "/images/contadora-carla.webp",
  paula: "/images/cliente-paula.webp",
  distribuidora: "/images/distribuidora-real.webp",
};

const LETTERS = ["a", "b", "c", "d"] as const;
/** Pontos de reputação por resposta na conversa com cliente. */
const CHAT_DELTA = 15;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** "Módulo 0 · Primeiros Passos" → "Primeiros Passos" (a trilha já mostra "Módulo 0"). */
const stripPrefix = (title: string) => title.replace(/^(Módulo|Fase)\s+\d+\s*·\s*/i, "");

function toInfoVisual(v: VisualCard): InfoVisual {
  return { kind: "info", variant: v.kind, title: v.title, caption: v.caption, items: v.items };
}

function toCard(a: LessonActivity): Card {
  switch (a.type) {
    case "mentor_talk":
      return {
        id: a.id,
        type: "chat_pill",
        speaker: a.speaker === "creator" ? "creator" : "mentor",
        badge: a.badge,
        title: a.headline,
        message: a.paragraphs.join("\n\n"),
        callout: a.callout,
        visual: a.visualCard ? toInfoVisual(a.visualCard) : undefined,
        image: a.image,
        creatorVariant: a.creatorVariant
          ? { title: a.creatorVariant.headline, message: a.creatorVariant.paragraphs.join("\n\n"), callout: a.creatorVariant.callout }
          : undefined,
      };

    case "quiz":
      return {
        id: a.id,
        type: "multiple_choice",
        skill: a.skillTag,
        question: a.contextNote ? `${a.question}\n${a.contextNote}` : a.question,
        options: a.options.map((text, i) => ({ id: LETTERS[i], text })),
        correctId: LETTERS[a.correctIndex],
        explanation: { correct: a.feedbackCorrect, wrong: a.feedbackWrong, callout: a.callout },
      };

    case "visual_battle": {
      const side = (o: VisualBattleOption) => ({
        label: o.label,
        visual: { kind: "option" as const, title: o.title, details: o.details, metric: o.highlightMetric },
      });
      return {
        id: a.id,
        type: "visual_battle",
        skill: a.skillTag,
        question: a.prompt,
        a: side(a.optionA),
        b: side(a.optionB),
        correct: a.correctOption === "A" ? "a" : "b",
        explanation: { correct: a.feedbackCorrect, wrong: a.feedbackWrong, callout: a.callout },
      };
    }

    case "order_steps":
      return {
        id: a.id,
        type: "order_steps",
        skill: a.skillTag,
        instruction: a.prompt,
        steps: a.correctOrder.map((text, i) => ({ id: `s${i + 1}`, text })),
        explanation: { correct: a.feedbackCorrect, wrong: a.feedbackWrong, callout: a.callout },
      };

    case "xray":
      return {
        id: a.id,
        type: "xray",
        icon: "search",
        skill: a.skillTag,
        scenario: a.scenarioType,
        prompt: a.prompt,
        headerTitle: a.headerTitle,
        headerNote: a.headerSubtitle,
        requiredErrors: a.requiredErrors,
        zones: a.zones,
        explanation: {
          correct: a.feedbackCorrect ?? variant(XRAY_RIGHT, a.id),
          wrong: a.feedbackWrong ?? variant(XRAY_WRONG, a.id),
          callout: a.summaryCallout,
        },
      };

    case "margin_slider": {
      const card: MarginChallengeCard = {
        id: a.id,
        type: "margin_challenge",
        icon: "sliders",
        skill: a.skillTag,
        question: a.prompt,
        product: { name: a.productLabel, art: a.productArt, image: a.productImage },
        params: {
          productCost: a.productCost,
          commissionPct: a.commissionPct,
          fixedFee: a.fixedFee,
          taxPct: a.taxPct,
          shipping: 0,
          packaging: a.packagingAndShipping,
          adsPct: a.adsPct,
          adsLabel: a.adsLabel,
          commissionLabel: a.commissionLabel,
        },
        targetMarginPct: a.targetMarginMinPct,
        competitorPrice: a.maxCompetitorPrice,
        competitorLabel: a.competitorLabel,
        mode: { kind: "slider", min: a.minPrice, max: a.maxPrice, step: a.step, start: a.initialPrice },
        explanation: {
          correct: a.feedbackSuccess,
          wrong: a.feedbackTooLow,
          callout: a.callout ?? (a.disclaimerNote ? { type: "warning", title: "Confira seu canal", body: a.disclaimerNote } : undefined),
        },
        expensiveFeedback: a.feedbackTooHigh,
      };
      return card;
    }

    case "client_chat": {
      const card: BossChatCard = {
        id: a.id,
        type: "boss_chat",
        skill: a.skillTag,
        customer: { name: a.characterName, initials: initials(a.characterName), role: a.characterRole, avatar: AVATARS[a.characterId] },
        rounds: a.rounds.map((r, i) => ({
          id: r.id,
          title: `Mensagem ${i + 1}`,
          icon: "message",
          messages: [
            ...(i === 0 && a.contextBanner ? [{ from: "system" as const, text: a.contextBanner }] : []),
            { from: "customer" as const, text: r.incomingMessage },
          ],
          options: r.options.map((o) => ({
            id: o.id,
            text: o.text,
            correct: o.isCorrect,
            reputation: o.isCorrect ? CHAT_DELTA : -CHAT_DELTA,
            feedback: o.feedback,
            reaction: o.characterReaction,
          })),
        })),
        callout: a.callout,
      };
      return card;
    }
  }
}

/** O que o formato 2.0 não traz e a trilha precisa (id estável, ícone, ilustração...). */
export interface V2LessonMeta {
  /** Id usado no progresso. Para aula que já existia, mantenha o id antigo! */
  id: string;
  subtitle: string;
  icon: IconKey;
  art?: string;
  /** Medalha do Chefão (mantém a ilustração que já existe). */
  medal?: Medal;
  /** Ferramenta liberada ao vencer (ex.: Checklist Anti-Erro no Chefão 5). */
  tool?: ToolId;
}

export interface V2ModuleMeta {
  number: number;
  icon: IconKey;
  cover?: string;
  starter?: Module["starter"];
  bonus?: boolean;
  /** Uma entrada por aula do módulo, pela id do formato 2.0. */
  lessons: Record<string, V2LessonMeta>;
}

export function fromV2Module(m: V2Module, meta: V2ModuleMeta): Module {
  return {
    id: m.id,
    number: meta.number,
    title: stripPrefix(m.title),
    subtitle: m.subtitle,
    icon: meta.icon,
    cover: meta.cover,
    access: m.access,
    starter: meta.starter,
    bonus: meta.bonus,
    lessons: m.lessons.map((l): Lesson => {
      const lm = meta.lessons[l.id];
      if (!lm) throw new Error(`Conteúdo 2.0: falta a ficha da aula "${l.id}" no módulo ${m.id}`);
      const boss = l.kind === "boss" && l.bossConfig;
      return {
        id: lm.id,
        code: l.code,
        title: l.title,
        subtitle: lm.subtitle,
        icon: lm.icon,
        art: lm.art,
        kind: l.kind,
        access: l.access,
        xpReward: l.xpReward,
        estimatedMinutes: l.estimatedMinutes,
        summary: l.takeaway,
        boss: boss
          ? {
              startReputation: boss.startReputationPct,
              passReputation: boss.winReputationPct,
              correctDelta: boss.correctDeltaPct,
              wrongDelta: Math.abs(boss.wrongDeltaPct),
            }
          : undefined,
        reward: boss
          ? {
              medal: lm.medal ?? { id: boss.medalId, name: boss.medalTitle, description: l.takeaway, icon: "medal" },
              tool: lm.tool,
            }
          : undefined,
        cards: l.activities.map(toCard),
      };
    }),
  };
}

/** Capítulo da fase no formato 2.0 → fase da trilha (mantém o id e a imagem que a trilha já usa). */
export function fromV2Phase(p: V2Phase, meta: { id: string; icon: IconKey; heroImage?: string; moduleIds?: string[] }): Phase {
  return {
    id: meta.id,
    order: p.order,
    title: stripPrefix(p.title),
    subtitle: p.subtitle,
    icon: meta.icon,
    access: p.access,
    moduleIds: meta.moduleIds ?? p.moduleIds,
    chapter: {
      headline: p.chapter.headline,
      heroImage: meta.heroImage ?? p.chapter.heroImage,
      paragraphs: p.chapter.paragraphs,
      keyOutcomes: p.chapter.keyOutcomes,
      callout: p.chapter.callout,
    },
  };
}
