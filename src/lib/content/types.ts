/**
 * CONTRATO DE CONTEÚDO (white-label)
 * ---------------------------------------------------------------
 * Toda trilha (de qualquer nicho) segue estes tipos. O motor de jogo
 * só conhece estes formatos — nunca o conteúdo em si. Para lançar um
 * app de outro nicho basta criar um novo `track-*.ts` e um novo tema.
 * Tudo aqui é serializável em JSON (sem funções / componentes).
 */

import type { IconKey } from "@/lib/icons";

export type Tone = "primary" | "accent" | "success" | "danger" | "xp" | "neutral";

/* ----------------------------- VISUAIS ----------------------------- */

/** Ilustrações de produto desenhadas em SVG (sem depender de imagem). */
export type ProductArt = "headphone" | "bottle" | "sneaker" | "mug" | "watch";

export type PhotoStyle = "clean" | "cluttered" | "tiny";

export interface AdVisual {
  kind: "ad";
  product: ProductArt;
  photo: PhotoStyle;
  /** Kits: desenha N unidades na foto (1–3). */
  quantity?: number;
  title: string;
  price: number;
  oldPrice?: number;
  rating?: number;
  sold?: string;
  freeShipping?: boolean;
  /** Opcional: foto real em /public/images/... (substitui a ilustração). */
  imageSrc?: string;
  badge?: string;
}

export interface BreakdownVisual {
  kind: "breakdown";
  title: string;
  total: number;
  rows: { label: string; value: number; icon?: IconKey }[];
  resultLabel: string;
  note?: string;
}

export interface CompareVisual {
  kind: "compare";
  items: { label: string; formula: string; value: string; tone: Tone; icon?: IconKey }[];
  footer?: string;
}

export interface SearchVisual {
  kind: "search";
  query: string;
  results: { title: string; match: boolean }[];
}

export interface BoxVisual {
  kind: "box";
  fit: "tight" | "oversized";
  dims: string;
  label: string;
  protectedItem?: boolean;
  weightNote?: string;
}

export interface ChatVisual {
  kind: "chat";
  header?: string;
  messages: { from: "customer" | "seller"; text: string; time?: string }[];
}

export interface ChecklistVisual {
  kind: "checklist";
  title: string;
  items: string[];
}

export interface StatVisual {
  kind: "stat";
  icon: IconKey;
  tone: Tone;
  value: string;
  label: string;
}

export interface ImageVisual {
  kind: "image";
  src: string;
  alt: string;
  /** Mostrado enquanto a imagem não existe em /public/images */
  placeholderIcon?: IconKey;
}

export type Visual =
  | AdVisual
  | BreakdownVisual
  | CompareVisual
  | SearchVisual
  | BoxVisual
  | ChatVisual
  | ChecklistVisual
  | StatVisual
  | ImageVisual;

/* ----------------------------- CARDS ----------------------------- */

export interface Explanation {
  correct: string;
  wrong: string;
}

interface BaseCard {
  id: string;
}

export interface ChatPillCard extends BaseCard {
  type: "chat_pill";
  /** Fala do mentor (até ~3 linhas). Use **negrito** para destacar. */
  message: string;
  visual?: Visual;
  cta?: string;
}

export interface MultipleChoiceCard extends BaseCard {
  type: "multiple_choice";
  question: string;
  visual?: Visual;
  options: { id: string; text: string; icon?: IconKey }[];
  correctId: string;
  explanation: Explanation;
}

export interface VisualBattleCard extends BaseCard {
  type: "visual_battle";
  question: string;
  a: { label: string; visual: Visual };
  b: { label: string; visual: Visual };
  correct: "a" | "b";
  explanation: Explanation;
}

export interface OrderStepsCard extends BaseCard {
  type: "order_steps";
  instruction: string;
  /** Passos JÁ na ordem correta — o player embaralha. */
  steps: { id: string; text: string; icon?: IconKey }[];
  /** Mostra a frase montada ao vivo (ótimo para títulos de anúncio). */
  livePreview?: { label: string; joiner: string };
  explanation: Explanation;
}

export interface PricingParams {
  productCost: number;
  commissionPct: number;
  fixedFee: number;
  taxPct: number;
  shipping: number;
  packaging?: number;
}

export interface MarginChallengeCard extends BaseCard {
  type: "margin_challenge";
  question: string;
  product: { name: string; art: ProductArt };
  params: PricingParams;
  targetMarginPct: number;
  competitorPrice?: number;
  mode:
    | { kind: "slider"; min: number; max: number; step: number; start: number }
    | { kind: "choice"; prices: number[] };
  explanation: Explanation;
}

export interface BossRound {
  id: string;
  title: string;
  icon: IconKey;
  messages: { from: "customer" | "system"; text: string }[];
  options: {
    id: string;
    text: string;
    correct: boolean;
    reputation: number;
    feedback: string;
  }[];
}

export interface BossChatCard extends BaseCard {
  type: "boss_chat";
  customer: { name: string; initials: string };
  storeName: string;
  startReputation: number;
  passReputation: number;
  rounds: BossRound[];
}

export type Card =
  | ChatPillCard
  | MultipleChoiceCard
  | VisualBattleCard
  | OrderStepsCard
  | MarginChallengeCard
  | BossChatCard;

export type CardType = Card["type"];

/* --------------------------- ESTRUTURA --------------------------- */

export interface Lesson {
  id: string;
  code: string; // ex: "1.1"
  title: string;
  subtitle: string;
  icon: IconKey;
  kind: "lesson" | "boss";
  xpReward: number;
  /** Resumo em 1 frase mostrado na tela de conclusão. */
  summary: string;
  cards: Card[];
}

export interface Module {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: IconKey;
  premium: boolean;
  lessons: Lesson[];
}

export interface OnboardingOption {
  id: string;
  label: string;
  description: string;
  icon: IconKey;
}

export interface Track {
  id: string;
  appName: string;
  niche: string;
  mentor: { name: string; role: string };
  onboarding: {
    levels: OnboardingOption[];
    goals: OnboardingOption[];
    firstLessonId: string;
  };
  modules: Module[];
}
