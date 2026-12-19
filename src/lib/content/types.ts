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
  /** Linha de destaque abaixo do preço (ex.: "Taxa fixa: R$ 6,00"). */
  note?: string;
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
  /** Ilustração real (ex.: /images/exemplo-peso-cubado.webp). Sem ela (ou se falhar), desenha o SVG. */
  imageSrc?: string;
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

/** Etiqueta de envio colada na caixa: plana (lê) ou dobrada na quina (não lê). */
export interface LabelVisual {
  kind: "label";
  state: "flat" | "folded";
  caption?: string;
}

/** Avaliação de cliente no marketplace (estrelas + texto + resposta do vendedor). */
export interface ReviewVisual {
  kind: "review";
  /** 1 a 5 */
  stars: number;
  author: string;
  date?: string;
  /** Linha pequena acima do texto (ex.: "Comprou: Garrafa Térmica"). */
  product?: string;
  text: string;
  /** Resposta pública do vendedor, abaixo da avaliação. */
  reply?: string;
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
  | LabelVisual
  | ReviewVisual
  | ImageVisual;

/* ----------------------------- CARDS ----------------------------- */

export interface Explanation {
  correct: string;
  wrong: string;
  /** Dica extra mostrada no feedback, com ou sem acerto (ex.: "Para escalar"). */
  tip?: string;
}

interface BaseCard {
  id: string;
  /** Ícone do card (aparece na etiqueta acima da pergunta). */
  icon?: IconKey;
}

export interface ChatPillCard extends BaseCard {
  type: "chat_pill";
  /** Quem fala: o mentor (padrão) ou o criador do app (appConfig.creator). */
  speaker?: "mentor" | "creator";
  /** Versão dita pelo mentor, usada enquanto o criador estiver oculto (appConfig.creator.visible = false). */
  mentorFallback?: { badge?: string; title?: string; message: string; highlight?: string };
  /** Selo curto acima da fala (ex.: "Papo Reto"). */
  badge?: string;
  /** Frase de impacto em negrito no topo do balão. */
  title?: string;
  /** Fala do mentor (até ~3 linhas). Use **negrito** para destacar. */
  message: string;
  /** Caixa de destaque ("regra de ouro") abaixo da fala. */
  highlight?: string;
  /** Imagem opcional em /public/images. Enquanto não existir, mostra o `visual`. */
  image?: string;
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

export interface BattleSide {
  label: string;
  visual: Visual;
  /** Revelado só depois de verificar (não entrega a resposta antes). */
  reveal?: string;
}

export interface VisualBattleCard extends BaseCard {
  type: "visual_battle";
  question: string;
  a: BattleSide;
  b: BattleSide;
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
  /** Custo de anúncio como % do preço (ACOS). */
  adsPct?: number;
}

export interface PriceOption {
  price: number;
  /** Ex.: "Kit com 3". Sem label, o botão mostra só o preço. */
  label?: string;
  /** Unidades vendidas nesse preço (kits). Custo = productCost × units. Padrão 1. */
  units?: number;
}

export interface MarginChallengeCard extends BaseCard {
  type: "margin_challenge";
  question: string;
  product: {
    name: string;
    art: ProductArt;
    /** Foto real de 1 unidade (sem ela, usa a ilustração). */
    image?: string;
    /** Foto do kit, mostrada quando a opção escolhida tem mais de 1 unidade. */
    kitImage?: string;
  };
  params: PricingParams;
  /** 0 = basta sair no lucro. */
  targetMarginPct: number;
  competitorPrice?: number;
  mode:
    | { kind: "slider"; min: number; max: number; step: number; start: number }
    | { kind: "choice"; options: PriceOption[] };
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
  /** `role` substitui o "Cliente" no cabeçalho (ex.: "Pré-venda"). */
  customer: {
    name: string;
    initials: string;
    role?: string;
    /** Rosto (quadrado, 384px, mesmo estilo do mentor). Sem arquivo, mostra as iniciais. */
    avatar?: string;
  };
  storeName?: string;
  /** Usados quando o card roda sozinho. No Chefão vale a reputação da lição. */
  startReputation?: number;
  passReputation?: number;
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
  /** Ilustração do botão na trilha (quadrada 256px, fundo lavanda). Sem arquivo, usa o ícone. */
  art?: string;
  /**
   * `challenge`: Desafio de Escala. Fica fora da sequência obrigatória:
   * abre direto para os níveis avançados e, para os outros, depois do Chefão.
   */
  kind: "lesson" | "boss" | "challenge";
  xpReward: number;
  estimatedMinutes?: number;
  /** Só no Chefão: reputação compartilhada por todas as decisões da lição. */
  boss?: BossConfig;
  /** Medalha conquistada ao concluir a lição. */
  reward?: { medal: Medal };
  /** Resumo em 1 frase mostrado na tela de conclusão. */
  summary: string;
  cards: Card[];
}

export interface BossConfig {
  startReputation: number;
  passReputation: number;
  /** Pontos ganhos/perdidos por acerto/erro em cards sem valor próprio. */
  correctDelta: number;
  wrongDelta: number;
}

export interface Medal {
  id: string;
  name: string;
  description: string;
  icon: IconKey;
  /** Medalha ilustrada (quadrada, 256px). Sem arquivo, usa o ícone. */
  image?: string;
}

export interface Module {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: IconKey;
  /** Capinha do cartão do módulo na trilha (quadrada, fundo roxo, 256px). */
  cover?: string;
  premium: boolean;
  /**
   * Módulo de base (ex.: Módulo 0). Obrigatório só para os níveis listados;
   * para os outros aparece recolhido como "opcional".
   */
  starter?: { requiredForLevels: string[] };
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
  /** `avatar`: foto em /public/images (opcional; sem ela usa o avatar em SVG). */
  mentor: { name: string; role: string; avatar?: string };
  onboarding: {
    /** Ilustração da primeira tela de boas-vindas (16:9, com variante -800). */
    welcomeImage?: string;
    levels: OnboardingOption[];
    goals: OnboardingOption[];
    firstLessonId: string;
    /** Níveis que já começam com os Desafios de Escala liberados. */
    advancedLevels?: string[];
  };
  modules: Module[];
}
