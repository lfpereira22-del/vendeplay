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
export type ProductArt = "headphone" | "bottle" | "sneaker" | "mug" | "watch" | "organizer" | "backpack" | "grinder" | "jar" | "lamp" | "rug";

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

/**
 * Cartão visual genérico (formato da Beta 2.0): comparação, divisão de valor,
 * grade de SKUs, funil ou lista. Cada item tem título, detalhe e um destaque.
 */
export interface InfoVisual {
  kind: "info";
  variant: "comparison" | "breakdown" | "sku_grid" | "funnel" | "checklist";
  title: string;
  caption?: string;
  items: { title: string; subtitle?: string; highlight?: string; bullets?: string[]; badge?: string }[];
}

/** Uma opção de estratégia na Batalha Visual: título, pontos e um número de destaque. */
export interface OptionVisual {
  kind: "option";
  title: string;
  details: string[];
  metric?: string;
}

export type Visual =
  | InfoVisual
  | OptionVisual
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

/* ----------------------------- SELOS ----------------------------- */

/**
 * Os 4 selos visuais da trilha:
 * - `shortcut` Pulo do Gato: atalho que economiza tempo ou aumenta a margem.
 * - `warning` Olho no Prejuízo: armadilha que faz o vendedor perder dinheiro.
 * - `translate` Traduzindo: termo técnico em palavras simples (abre o Dicionário).
 * - `takeaway` Guarde Isso: a regra de ouro da aula, em 1 frase.
 */
export type CalloutType = "shortcut" | "warning" | "translate" | "takeaway";

export interface Callout {
  type: CalloutType;
  /** Sem título, usa o nome padrão do selo. */
  title?: string;
  /** Use **negrito** para destacar. */
  body: string;
  /** Só no `translate`: id do termo no Dicionário do Vendedor. */
  glossaryTermId?: string;
}

/* ----------------------------- CARDS ----------------------------- */

export interface Explanation {
  correct: string;
  wrong: string;
  /** Dica extra mostrada no feedback, com ou sem acerto (ex.: "Para escalar"). */
  tip?: string;
  /** Selo mostrado no feedback, com ou sem acerto. */
  callout?: Callout;
}

/** Competência treinada pelo cartão (base da Revisão Inteligente). */
export type SkillTag = "basico" | "precificacao" | "anuncios" | "logistica" | "atendimento" | "ads" | "gestao";

interface BaseCard {
  id: string;
  /** Ícone do card (aparece na etiqueta acima da pergunta). */
  icon?: IconKey;
  skill?: SkillTag;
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
  /** Caixa de destaque antiga (amarela). Prefira `callout`. */
  highlight?: string;
  /** Selo abaixo da fala (Pulo do Gato, Olho no Prejuízo, Traduzindo, Guarde Isso). */
  callout?: Callout;
  /** Fala alternativa do criador, usada quando o Modo Criador está ligado. */
  creatorVariant?: { title?: string; message: string; callout?: Callout };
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
  /** Nome da linha do custo variável extra (padrão: "Anúncio (ACOS)"), ex.: "Afiliada". */
  adsLabel?: string;
  /** Nome da linha da comissão (padrão: "Comissão"), ex.: "Pagamento" na loja própria. */
  commissionLabel?: string;
}

export interface PriceOffer {
  /** Ex.: "1 unidade", "Kit com 3". */
  label: string;
  /** Unidades vendidas no pedido. Custo = productCost × units; taxa fixa, frete e embalagem uma vez só. */
  units: number;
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
  /**
   * Teto de preço POR UNIDADE (concorrente, campanha, preço cheio...). Acima dele a resposta não vale.
   * Com kits, compara o preço de cada unidade do kit.
   */
  competitorPrice?: number;
  /** Nome do teto no chip e no veredito. Padrão: "Rival". Ex.: "Teto da campanha", "Preço cheio". */
  competitorLabel?: string;
  /** Beta 2.0: sempre slider livre. Valores em preço POR UNIDADE. */
  mode: {
    kind: "slider";
    min: number;
    max: number;
    step: number;
    start: number;
    /** Ofertas para escolher antes de deslizar (ex.: avulso × kit com 3). Sem isso, é 1 unidade. */
    offers?: PriceOffer[];
  };
  explanation: Explanation;
  /** Feedback quando o preço passa do teto (sem ele, usa `explanation.wrong`). */
  expensiveFeedback?: string;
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
    /** Resposta do personagem depois que o vendedor envia essa opção. */
    reaction?: string;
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
  /** Selo mostrado no feedback da última rodada. */
  callout?: Callout;
}

/** Raio-X / Caça ao Erro: um pedaço do artefato que pode ser tocado. */
export interface XRayZone {
  id: string;
  /** Nome curto da parte (ex.: "Título", "Foto principal"). */
  label: string;
  /** O que aparece escrito nessa parte (ex.: o título do anúncio). */
  value?: string;
  icon?: IconKey;
  isError: boolean;
  /** 1 frase: por que isso derruba vendas/lucro (erro) ou por que está certo (acerto). */
  feedback: string;
}

/**
 * Raio-X: a pessoa analisa um anúncio, extrato, envio ou painel simulado
 * e precisa tocar nos erros escondidos. Tocar num item certo custa 1 vida
 * (no máximo 1 por cartão) ou 10 pontos de reputação no Chefão.
 */
export interface XRayCard extends BaseCard {
  type: "xray";
  scenario: "listing" | "statement" | "shipping" | "dashboard";
  /** Instrução (ex.: "Ache os 3 erros que estão travando as vendas"). */
  prompt: string;
  /** Título do artefato simulado (ex.: "Anúncio da Garrafa Térmica"). */
  headerTitle: string;
  /** Subtítulo pequeno do artefato (ex.: "Mercado Livre · Clássico"). */
  headerNote?: string;
  /** Quantos erros precisa achar. Padrão: todos os `isError`. */
  requiredErrors?: number;
  /** 5 ou 6 zonas, das quais normalmente 3 são erros. */
  zones: XRayZone[];
  /** `correct`: achou sem marcar item certo; `wrong`: marcou algum item certo no caminho. */
  explanation: Explanation;
}

export type Card = ChatPillCard | XRayCard | MultipleChoiceCard | VisualBattleCard | OrderStepsCard | MarginChallengeCard | BossChatCard;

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
  /** Sem valor, herda do módulo ("free" → grátis; "partial"/"pro" → Pro). Ex.: Aula 4.1 grátis dentro do M4. */
  access?: "free" | "pro";
  /** Medalha conquistada ao concluir a lição e, se houver, a ferramenta que ela libera. */
  reward?: { medal: Medal; tool?: ToolId };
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
  /**
   * Plano (Beta 2.0): "free" = grátis; "partial" = só as aulas com `access: "free"`
   * são grátis (degustação); "pro" = só no Pro. Só vale com o interruptor
   * `appConfig.pro.gating` ligado (ver src/lib/access.ts).
   */
  access: "free" | "partial" | "pro";
  /**
   * Módulo de base (ex.: Módulo 0). Obrigatório só para os níveis listados;
   * para os outros aparece recolhido como "opcional".
   */
  starter?: { requiredForLevels: string[] };
  /**
   * Módulo bônus (ex.: Live Commerce): aparece na fase com o selo "Bônus" e fica
   * fora da sequência obrigatória. A ordem vale só dentro dele.
   */
  bonus?: boolean;
  /** Módulo ainda incompleto: aviso no fim do mapa (ex.: "Mais 3 aulas e o Chefão chegam em breve"). */
  comingSoon?: string;
  lessons: Lesson[];
}

/**
 * Fase: agrupa módulos e abre com um Capítulo (texto curto de leitura,
 * ilustração 16:9, 3 ganhos práticos e o botão "Iniciar Fase").
 */
export interface Phase {
  id: string;
  /** 0 a 4: aparece como "Fase N". */
  order: number;
  title: string;
  subtitle: string;
  icon: IconKey;
  chapter: {
    headline: string;
    /** 16:9 em /public/images, com variantes -800 e -1200. Sem arquivo, mostra um fundo ilustrado. */
    heroImage?: string;
    /** Até 4 parágrafos curtos (cabe em 1 tela do celular). */
    paragraphs: string[];
    /** 3 frases do que a pessoa vai dominar. */
    keyOutcomes: string[];
    callout?: Callout;
  };
  /** Vazio = fase ainda em produção ("Em breve"). */
  moduleIds: string[];
  access: "free" | "partial" | "pro";
}

/* --------------------------- DICIONÁRIO --------------------------- */

export type GlossaryCategory = "basico" | "financas" | "anuncios" | "logistica" | "escala";

export interface GlossaryTerm {
  id: string;
  /** Ex.: "ACOS e ROAS" */
  term: string;
  /** Subtítulo curto em linguagem simples. */
  shortName?: string;
  category: GlossaryCategory;
  /** Fase da trilha em que o termo é praticado (0 a 4). */
  phaseOrder: 0 | 1 | 2 | 3 | 4;
  /** Módulo da Beta 2.0 em que o termo é praticado (m0 a m9). */
  moduleId: string;
  /** Outras palavras que levam a este termo na busca. */
  synonyms: string[];
  /** Definição direta em 1 frase. */
  oneLineDef: string;
  /** Exemplo com números em R$. */
  realExample: string;
  /** Erro típico do vendedor (vira o selo "Olho no Prejuízo"). */
  commonMistake: string;
}

export interface OnboardingOption {
  id: string;
  label: string;
  description: string;
  icon: IconKey;
}

/* ------------------------------ Novidades ------------------------------ */

export type NewsTag = "taxas" | "dicas" | "tendencias" | "datas" | "impostos";

export type NewsBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; callout: Callout };

/** Artigo curto da seção Novidades: leitura de 2 a 3 minutos, com fontes. */
export interface NewsArticle {
  /** Endereço: /novidades/<slug>. Não mude depois de publicado (links compartilhados). */
  slug: string;
  title: string;
  /** Uma frase: aparece no cartão e no Google. */
  summary: string;
  tag: NewsTag;
  /** Data de publicação (AAAA-MM-DD). */
  date: string;
  readMinutes: number;
  icon: IconKey;
  /** "Em 30 segundos": 3 frases que resumem tudo. Use **negrito**. */
  quick: string[];
  body: NewsBlock[];
  /** "Como aplicar hoje": passos práticos. */
  apply: string[];
  /** Botão para uma aula ou ferramenta do app (texto curto: até 22 letras). */
  cta?: { label: string; href: string };
  sources: { name: string; url: string }[];
}

export interface Track {
  id: string;
  appName: string;
  niche: string;
  /** `avatar`: foto em /public/images (opcional; sem ela usa o avatar em SVG). */
  mentor: {
    name: string;
    role: string;
    avatar?: string;
    /** Rostos por humor (mesmo personagem). Arquivo faltando = usa o `avatar`. */
    moods?: Partial<Record<MentorMood, string>>;
    /** Falas variadas do mentor (apresentação, reações, saudações, conversa). */
    voice?: MentorVoice;
  };
  onboarding: {
    /** Ilustração da primeira tela de boas-vindas (16:9, com variante -800). */
    welcomeImage?: string;
    levels: OnboardingOption[];
    goals: OnboardingOption[];
    firstLessonId: string;
    /** Níveis que já começam com os Desafios de Escala liberados. */
    advancedLevels?: string[];
  };
  /** Fases na ordem da trilha. Módulos fora de qualquer fase aparecem no fim. */
  phases?: Phase[];
  modules: Module[];
  /** Ferramentas práticas liberadas como prêmio (Checklist e Simulador de DRE). */
  tools?: TrackTools;
  /** Comandos de IA prontos (preenche os campos e abre no ChatGPT). */
  commands?: TrackCommands;
  /** Missões práticas: a aula vira tarefa na loja de verdade (uma por módulo). */
  missions?: Mission[];
  /** Gerador de Anúncio: canais, montagem dos prompts e regras da Nota do anúncio. */
  adBuilder?: AdBuilder;
  /** Dicionário do Vendedor. */
  /** Seção Novidades (artigos curtos), do mais novo para o mais antigo. */
  news?: NewsArticle[];
  glossary?: {
    categories: { id: GlossaryCategory | "todos"; label: string }[];
    terms: GlossaryTerm[];
    /** Aulas atuais em que cada termo aparece (além dos selos "Traduzindo", que contam sozinhos). */
    seenIn?: Record<string, string[]>;
  };
}

/* --------------------------- FERRAMENTAS --------------------------- */

/** Ferramentas práticas liberadas como prêmio (Chefão 5 e Desafio Final). */
export type ToolId = "checklist-expedicao" | "dre-simulator";

export interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  detail: string;
}

export interface TrackTools {
  checklist?: {
    title: string;
    subtitle: string;
    categories: { id: string; label: string }[];
    items: ChecklistItem[];
  };
  dre?: {
    title: string;
    subtitle: string;
    presets: import("@/lib/tools/dre").DREInput[];
  };
}

/* --------------------------- MENTOR (VOZ) --------------------------- */

export type MentorMood = "feliz" | "pensativo" | "comemorando" | "preocupado";

/**
 * Bancos de falas do mentor. O app sorteia evitando repetir as últimas.
 * Marcadores: {n} número (sequência, dias), {xp} XP que falta, {aula} nome da aula,
 * {habilidade} ponto fraco. Use **negrito** para destacar.
 */
export interface MentorVoice {
  /** Balões da apresentação no cadastro (antes da 1ª pergunta). */
  intro: string[];
  /** Cartão "Conheça o mentor" (Perfil) e resposta do "Quem é você?". */
  bio: string[];
  /** Títulos do feedback de cada resposta. */
  feedback: {
    right: string[];
    /** 3 ou mais acertos seguidos ({n}). */
    streak: string[];
    /** Acertou logo depois de errar. */
    bounceBack: string[];
    /** Acerto na revisão de um card que tinha errado. */
    revenge: string[];
    /** Acerto no Chefão. */
    bossRight: string[];
    wrong: string[];
    /** Segundo erro seguido: tom calmo. */
    wrongAgain: string[];
    /** Erro no Chefão. */
    bossWrong: string[];
  };
  /** Aberturas genéricas das explicações que viram o título do banco (ex.: "Exato!"). */
  genericOpeners: string[];
  /** Balão na Trilha, conforme o momento. */
  greet: {
    firstTime: string[];
    morning: string[];
    afternoon: string[];
    night: string[];
    comeback: string[];
    streak: string[];
    goalLeft: string[];
    goalDone: string[];
    bossAhead: string[];
    noHearts: string[];
  };
  /** Plaquinha do mentor no mapa de cada módulo (curta, 1 a 3 palavras). */
  map: {
    /** Módulo em andamento. */
    cheer: string[];
    /** Módulo concluído. */
    done: string[];
    /** Módulo ainda não começado. */
    ahead: string[];
  };
  /** Reação na tela de conclusão. */
  finish: {
    perfect: string[];
    good: string[];
    low: string[];
    bossWin: string[];
    bossFail: string[];
    challenge: string[];
  };
  /** Conversa (toque no rosto do mentor). */
  chat: {
    hello: string[];
    motivation: string[];
    tipIntro: string[];
    nextLesson: string[];
    weakSkill: string[];
    allDone: string[];
  };
}

/* --------------------------- COMANDOS DE IA --------------------------- */

export interface AiCommandField {
  id: string;
  label: string;
  placeholder: string;
  /** Campo grande (para colar mensagens e avaliações). */
  multiline?: boolean;
}

export interface AiCommand {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  icon: IconKey;
  fields: AiCommandField[];
  /** Texto do comando. `{campo}` vira o que a pessoa preencheu. */
  template: string;
  tip?: string;
  /** Aula que ensina o assunto (aparece como "Aprenda na aula X"). */
  lessonId?: string;
  /** Só no Pro (quando o controle Grátis × Pro estiver ligado). */
  pro?: boolean;
}

export interface TrackCommands {
  title: string;
  subtitle: string;
  categories: { id: string; label: string }[];
  items: AiCommand[];
}

/* --------------------------- MISSÕES PRÁTICAS --------------------------- */

export interface Mission {
  /** Endereço /missao/<id>. Não mude depois de publicado (progresso salvo). */
  id: string;
  /** Libera quando esta aula for concluída. */
  afterLessonId: string;
  title: string;
  /** Uma frase: por que fazer. */
  goal: string;
  minutes: number;
  icon: IconKey;
  steps: { id: string; text: string }[];
  tip?: string;
  /** Botão para uma tela do app (ex.: Calculadora). */
  action?: { label: string; href: string };
  /** Comando de IA que ajuda nesta missão. */
  commandId?: string;
}

/* --------------------------- GERADOR DE ANÚNCIO --------------------------- */

export interface AdChannel {
  id: string;
  label: string;
  /** Limite de caracteres do título que o app usa como alvo (o mais seguro entre as fontes). */
  titleMax: number;
  /** Uma frase sobre o título neste canal. */
  titleNote: string;
  /** Regra da foto de capa neste canal. */
  coverRule: string;
}

/** Produto salvo no aparelho ("Meus produtos"). Só `name` é obrigatório. */
export interface AdProduct {
  id: string;
  name: string;
  brand: string;
  price: string;
  channel: string;
  material: string;
  size: string;
  weight: string;
  colors: string;
  box: string;
  audience: string;
  differential: string;
  problem: string;
  updatedAt: string;
}

export type AdField = Exclude<keyof AdProduct, "id" | "updatedAt" | "channel">;

/** Uma foto da galeria: o que é, por que importa e o prompt (editando a foto real). */
export interface AdPhoto {
  id: string;
  title: string;
  why: string;
  prompt: string;
}

export interface AdBuilder {
  channels: AdChannel[];
  /** Perguntas do assistente, em 3 passos. */
  steps: { title: string; subtitle: string; fields: { id: AdField; label: string; placeholder: string; required?: boolean; multiline?: boolean }[] }[];
  /** Prompt do anúncio completo (título, descrição, ficha, perguntas e palavras-chave). */
  textPrompt: (p: AdProduct, c: AdChannel) => string;
  /** Fotos da galeria: PT ou inglês (os geradores de imagem costumam seguir melhor em inglês). */
  photos: (p: AdProduct, c: AdChannel, lang: "pt" | "en") => AdPhoto[];
  videoPrompt: (p: AdProduct, c: AdChannel) => string;
  faqPrompt: (p: AdProduct, c: AdChannel) => string;
  /** Palavras que não devem ir no título (Nota do anúncio). */
  bannedTitleWords: string[];
}
