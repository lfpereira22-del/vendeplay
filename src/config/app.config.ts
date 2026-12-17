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

  /** Ilustrações de estados do app (16:9, com variante -800). */
  art: {
    outOfHearts: "/images/sem-vidas.webp",
  },

  pro: {
    monthly: 19.9,
    yearly: 149.9,
    trialDays: 7,
  },
} as const;

export type ThemeTokens = typeof appConfig.theme;
