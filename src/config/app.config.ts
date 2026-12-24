/**
 * CONFIGURAÇÃO WHITE-LABEL
 * ---------------------------------------------------------------
 * Para lançar outro nicho: troque `track` e `theme`. Nada mais.
 * As cores viram CSS variables (ver layout.tsx), então TODO o design
 * system (botões 3D, badges, barras) acompanha automaticamente.
 */
import { trackEcommerce } from "@/data/track-ecommerce";

export const appConfig = {
  name: "VendePlay",
  /** Endereço público: usado na prévia de link (WhatsApp, redes). */
  url: "https://vendeplay.vercel.app",
  tagline: "Aprenda a vender online, 5 minutos por dia",
  /**
   * Rodapé: fase do app, número da versão e assinatura.
   * `version` sobe a cada pacote de mudanças (ver CHANGELOG.md) e vai junto
   * nas métricas e nos feedbacks, para comparar antes e depois.
   */
  release: { stage: "Versão Beta", version: "2.11", author: "L.F.Pereira22" },
  track: trackEcommerce,

  /**
   * Quem criou o app: página /sobre, cartão no Perfil, assinatura do rodapé
   * e a mensagem de boas-vindas do Módulo 0. Foto opcional (sem ela, iniciais).
   */
  creator: {
    /**
     * Modo Criador. Desligado = criador oculto (sem rodapé "por…", sem cartão
     * no Perfil, /sobre vira 404 e as falas do criador passam para o mentor).
     * Para ligar no lançamento do Pro: na Vercel, crie a variável
     * NEXT_PUBLIC_ENABLE_CREATOR_MODE = true e publique de novo.
     */
    visible: process.env.NEXT_PUBLIC_ENABLE_CREATOR_MODE === "true",
    name: "L.F. Pereira",
    initials: "LF",
    role: "Criador do VendePlay",
    /** Quadrada 384px (como os rostos dos clientes). */
    avatar: "/images/criador.webp",
    headline: "22 anos de e-commerce, agora em formato de jogo.",
    bio: [
      "Oi! Eu sou o L.F. Pereira, criador do VendePlay. Mexo com informática desde os 14 anos e há **22 anos vivo o e-commerce por dentro**: loja virtual, marketplace, anúncio, estoque e expedição.",
      "Por muitos anos fui **professor de informática** e dei treinamentos em tecnologia. Foi ali que aprendi que qualquer pessoa aprende qualquer coisa quando a explicação é clara e cada passo tem o tamanho certo.",
      "Hoje eu toco uma **operação de vendas online** e trabalho com **logística para e-commerce**. Preço, taxa, embalagem e cliente perguntando do prazo fazem parte do meu dia, e é exatamente isso que você treina aqui.",
      "Criei o VendePlay porque sou apaixonado por e-commerce e quero ver mais gente vendendo do jeito certo, sem queimar dinheiro aprendendo na marra. **5 minutos por dia, um passo de cada vez.** O céu é o limite. 🚀",
    ],
    highlights: [
      { icon: "store", value: "22 anos", label: "de e-commerce" },
      { icon: "graduation", value: "Professor", label: "de informática e tecnologia" },
      { icon: "truck", value: "Logística", label: "e vendas online no dia a dia" },
    ],
    /** Opcional: links de contato mostrados na página /sobre. */
    links: [] as { label: string; href: string }[],
  },

  theme: {
    bg: "#F8FAFC",
    card: "#FFFFFF",
    line: "#E2E8F0",
    ink: "#0F172A",
    muted: "#64748B",
    primary: "#4F46E5",
    primaryDark: "#3730A3",
    primarySoft: "#EEF2FF",
    accent: "#F97316",
    accentDark: "#C2410C",
    accentSoft: "#FFF7ED",
    success: "#10B981",
    successDark: "#047857",
    successSoft: "#ECFDF5",
    danger: "#EF4444",
    dangerDark: "#B91C1C",
    dangerSoft: "#FEF2F2",
    xp: "#F59E0B",
    xpDark: "#B45309",
    xpSoft: "#FFFBEB",
  },

  game: {
    maxHearts: 5,
    xpPerCorrect: 5,
    perfectBonusXp: 10,
    /** Meta diária: minutos → XP necessário */
    dailyGoals: [
      { minutes: 3, xp: 50, label: "Leve", description: "1 lição por dia" },
      { minutes: 5, xp: 100, label: "Firme", description: "2 lições por dia" },
      { minutes: 10, xp: 200, label: "Intenso", description: "Modo foguete 🚀" },
    ],
  },

  /**
   * Ilustrações de estados do app. Arquivo faltando = o app mostra o visual
   * de antes (ícone), então dá para ir subindo as imagens aos poucos.
   * Formatos: ver public/images/README.md.
   */
  art: {
    /** 16:9 (1200 + -800) */
    outOfHearts: "/images/sem-vidas.webp",
    /** Quadradas (800 + -400) */
    lessonComplete: "/images/licao-concluida.webp",
    bossWin: "/images/chefao-vitoria.webp",
    bossFail: "/images/chefao-quase.webp",
    reviewDone: "/images/revisao-feita.webp",
    reviewEmpty: "/images/revisar-vazio.webp",
    /** Quadrada com fundo roxo: topo da tela do Pro */
    proHeader: "/images/pro-capa.webp",
    /**
     * Momentos de comemoração (quadradas, 400). Só aparecem quando o arquivo
     * existe: sem a imagem, a tela fica exatamente como antes.
     */
    dailyGoal: "/images/meta-do-dia.webp",
    streak: "/images/ofensiva.webp",
    phaseDone: "/images/fase-concluida.webp",
  },
  /** Avatares do Perfil (quadrados, 384). Só entram na escolha os que existirem. */
  avatars: ["avatar-1", "avatar-2", "avatar-3", "avatar-4", "avatar-5", "avatar-6", "avatar-7", "avatar-8"].map((id) => ({
    id,
    src: `/images/${id}.webp`,
  })),

  pro: {
    /**
     * Interruptor do Pro (Beta 2.0). Desligado = tudo liberado para todos,
     * como no beta. Ligado = vale a matriz Grátis × Pro (ver src/lib/access.ts).
     * Para ligar quando o pagamento existir: na Vercel, crie a variável
     * NEXT_PUBLIC_PRO_GATING = true e publique de novo.
     */
    gating: process.env.NEXT_PUBLIC_PRO_GATING === "true",
    /**
     * Planos do Pro (preço por mês e fidelidade mínima em meses).
     * O `id` vai para a lista de espera (pro_waitlist.plan): não mude os ids.
     */
    plans: [
      { id: "yearly", label: "Plano Anual", monthly: 9.9, minMonths: 12 },
      { id: "semiannual", label: "Plano Semestral", monthly: 12.9, minMonths: 6 },
      { id: "monthly", label: "Plano Mensal", monthly: 19.9, minMonths: 1 },
    ],
    trialDays: 7,
  },
} as const;

export type ThemeTokens = typeof appConfig.theme;
export type ProPlan = (typeof appConfig.pro.plans)[number];
export type ProPlanId = ProPlan["id"];
