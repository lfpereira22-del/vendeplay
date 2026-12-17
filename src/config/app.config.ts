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
  /** Rodapé: fase do app e assinatura. */
  release: { stage: "Versão beta", author: "L.F.Pereira22" },
  track: trackEcommerce,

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
  },

  pro: {
    monthly: 19.9,
    yearly: 149.9,
    trialDays: 7,
  },
} as const;

export type ThemeTokens = typeof appConfig.theme;
