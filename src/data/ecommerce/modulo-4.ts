import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { desafioEscala1 } from "./desafios";
import { MODULE_4 } from "./v2/modulo-4";

/**
 * MÓDULO 4 — Dominando os Canais de Venda (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/modulo-4.ts (formato 2.0, versão do phase2.ts
 * com as correções de docs/revisao-phase2.md).
 * A 4.4 mantém o id antigo "3-4" (progresso, revisão e glossário dependem dele).
 * O Desafio de Escala 1 (./desafios.ts) continua no fim do módulo.
 * Valores de taxas são EXEMPLOS didáticos.
 */
const base = fromV2Module(MODULE_4, {
  number: 4,
  icon: "globe",
  cover: "/images/capa-m4.webp",
  lessons: {
    "lesson-4-1": { id: "m4-1", subtitle: "Termômetro verde e o botão de compra do Catálogo", icon: "trophy", art: "/images/trilha-m4-1.webp" },
    "lesson-4-2": { id: "m4-2", subtitle: "Frete grátis e cupons sem zerar a margem", icon: "ticket", art: "/images/trilha-m4-2.webp" },
    "lesson-4-3": { id: "m4-3", subtitle: "Gancho de 3 segundos e criadores afiliados", icon: "video", art: "/images/trilha-m4-3.webp" },
    "lesson-4-4": { id: "3-4", subtitle: "Um canal por vez, estoque integrado", icon: "layers", art: "/images/trilha-3-4.webp" },
    "boss-4": {
      id: "m4-boss",
      subtitle: "Afiliada, preço na Shopee e painel de lançamento",
      icon: "swords",
      art: "/images/trilha-m4-boss.webp",
      medal: {
        id: "m4-mestre-dos-canais",
        name: "Mestre dos Canais",
        image: "/images/medalha-mestre-canais.webp",
        description: "Venceu o Chefão do Módulo 4 e lançou o produto em 3 canais",
        icon: "medal",
      },
    },
  },
});

export const modulo4: Module = { ...base, lessons: [...base.lessons, desafioEscala1] };
