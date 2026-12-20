import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { MODULE_8 } from "./v2/modulo-8";

/**
 * MÓDULO 8 — Ads, Curva ABC, Live e Black Friday (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/modulo-8.ts (formato 2.0, versão do spec
 * com as correções de docs/revisao-phase34.md).
 * Ids antigos: 8.1 = "2-1", 8.2 = "2-2", 8.3 = "2-4", Chefão = "2-boss" (medalha mantida). A 8.4 é nova.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo8: Module = fromV2Module(MODULE_8, {
  number: 8,
  icon: "trending",
  cover: "/images/modulo-2-capa.webp",
  lessons: {
    "lesson-8-1": { id: "2-1", subtitle: "ACOS abaixo da margem, sempre", icon: "megaphone", art: "/images/trilha-2-1.webp" },
    "lesson-8-2": { id: "2-2", subtitle: "Campeão nunca falta e prazo vale ouro", icon: "chart", art: "/images/trilha-2-2.webp" },
    "lesson-8-3": { id: "2-4", subtitle: "Oferta, demonstração e chat pelo nome", icon: "zap", art: "/images/trilha-2-4.webp" },
    "lesson-8-4": { id: "m8-4", subtitle: "A Black Friday se ganha 60 dias antes", icon: "flame", art: "/images/trilha-m8-4.webp" },
    "boss-8": {
      id: "2-boss",
      subtitle: "Preço, estoque, anúncio e atendimento na pressão",
      icon: "crown",
      art: "/images/trilha-2-boss.webp",
      medal: {
        id: "m2-sobrevivente-black-friday",
        name: "Sobrevivente da Black Friday",
        image: "/images/medalha-black-friday.webp",
        description: "Venceu o Chefão do Módulo 8 sem quebrar margem, estoque nem reputação",
        icon: "flame",
      },
    },
  },
});
