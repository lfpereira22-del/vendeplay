import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { MODULE_5 } from "./v2/modulo-5";

/**
 * MÓDULO 5 — Estoque, Expedição e Logística (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/modulo-5.ts (formato 2.0, versão do spec
 * com as correções de docs/revisao-phase34.md).
 * Ids antigos: 5.1 = "1-4", 5.3 = "3-3". As outras aulas são novas.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo5: Module = fromV2Module(MODULE_5, {
  number: 5,
  icon: "truck",
  cover: "/images/capa-m5.webp",
  lessons: {
    "lesson-5-1": { id: "1-4", subtitle: "Bancada organizada e um pedido por vez", icon: "package", art: "/images/trilha-1-4.webp" },
    "lesson-5-2": { id: "m5-2", subtitle: "Caixa certa e frete grátis por região", icon: "boxes", art: "/images/trilha-m5-2.webp" },
    "lesson-5-3": { id: "3-3", subtitle: "Lotes pela manhã e plano B na coleta", icon: "timer", art: "/images/trilha-3-3.webp" },
    "lesson-5-4": { id: "m5-4", subtitle: "Só os campeões vão para o galpão", icon: "packageCheck", art: "/images/trilha-m5-4.webp" },
    "boss-5": {
      id: "m5-boss",
      subtitle: "Bancada, coleta e lote do Full às 13h",
      icon: "swords",
      art: "/images/trilha-m5-boss.webp",
      tool: "checklist-expedicao",
      medal: {
        id: "m5-expedicao-ninja",
        name: "Expedição Ninja",
        image: "/images/medalha-expedicao-ninja.webp",
        description: "Venceu o Chefão do Módulo 5 e fechou a coleta sem nenhum atraso",
        icon: "medal",
      },
    },
  },
});
