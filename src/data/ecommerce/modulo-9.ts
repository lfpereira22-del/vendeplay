import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { desafioEscala3 } from "./desafios";
import { MODULE_9 } from "./v2/modulo-9";

/**
 * MÓDULO 9 — ERP, Loja Própria, DRE e IA (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/modulo-9.ts (formato 2.0, versão do spec
 * com as correções de docs/revisao-phase34.md).
 * Ids antigos: 9.3 = "3-5", Chefão = "3-boss" (medalha mantida). O Desafio de Escala 3 continua no fim.
 * Valores de taxas são EXEMPLOS didáticos.
 */
const base = fromV2Module(MODULE_9, {
  number: 9,
  icon: "chart",
  cover: "/images/modulo-3-capa.webp",
  lessons: {
    "lesson-9-1": { id: "m9-1", subtitle: "SKU igual, kit por composição e preço por canal", icon: "layers", art: "/images/trilha-m9-1.webp" },
    "lesson-9-2": { id: "m9-2", subtitle: "Checkout com Pix e carrinho recuperado", icon: "store", art: "/images/trilha-m9-2.webp" },
    "lesson-9-3": { id: "3-5", subtitle: "DRE, caixa, pró-labore e saída do MEI", icon: "chart", art: "/images/trilha-3-5.webp" },
    "lesson-9-4": { id: "m9-4", subtitle: "Copiloto de IA, primeira contratação e marca", icon: "sparkles", art: "/images/trilha-m9-4.webp" },
    "boss-9": {
      id: "3-boss",
      subtitle: "Contadora, fornecedor e o lucro do mês",
      icon: "crown",
      art: "/images/trilha-3-boss.webp",
      medal: {
        id: "m3-loja-profissional",
        name: "Loja Profissional",
        image: "/images/medalha-loja-profissional.webp",
        description: "Venceu o Chefão do Módulo 9 com números, reputação e caixa em ordem",
        icon: "building",
      },
    },
  },
});

export const modulo9: Module = { ...base, lessons: [...base.lessons, desafioEscala3] };
