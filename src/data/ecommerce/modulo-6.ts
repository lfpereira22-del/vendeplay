import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { MODULE_6 } from "./v2/modulo-6";

/**
 * MÓDULO 6 — Reputação, Atendimento e Crises (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/modulo-6.ts (formato 2.0, versão do spec
 * com as correções de docs/revisao-phase34.md).
 * Ids antigos: 6.1 = "1-5", 6.2 = "3-1". As outras aulas são novas.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo6: Module = fromV2Module(MODULE_6, {
  number: 6,
  icon: "shield",
  cover: "/images/capa-m6.webp",
  lessons: {
    "lesson-6-1": { id: "1-5", subtitle: "Resposta rápida e completa vende primeiro", icon: "messages", art: "/images/trilha-1-5.webp" },
    "lesson-6-2": { id: "3-1", subtitle: "Cancelamento, atraso e reclamação", icon: "star", art: "/images/trilha-3-1.webp" },
    "lesson-6-3": { id: "m6-3", subtitle: "Empatia, ação e prazo no chat", icon: "alert", art: "/images/trilha-m6-3.webp" },
    "lesson-6-4": { id: "m6-4", subtitle: "Corrigir a causa raiz das devoluções", icon: "lightbulb", art: "/images/trilha-m6-4.webp" },
    "boss-6": {
      id: "m6-boss",
      subtitle: "Termômetro por um fio no dia 30",
      icon: "swords",
      art: "/images/trilha-m6-boss.webp",
      medal: {
        id: "m6-reputacao-blindada",
        name: "Reputação Blindada",
        image: "/images/medalha-reputacao-blindada.webp",
        description: "Venceu o Chefão do Módulo 6 e segurou o termômetro no verde",
        icon: "medal",
      },
    },
  },
});
