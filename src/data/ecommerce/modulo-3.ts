import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { MODULE_3 } from "./v2/modulo-3";

/**
 * MÓDULO 3 — Anúncios que Vendem Sozinhos (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/modulo-3.ts (formato 2.0, versão do phase2.ts
 * com as correções de docs/revisao-phase2.md).
 * A 3.1 mantém o id antigo "1-3" (progresso, revisão e glossário dependem dele).
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo3: Module = fromV2Module(MODULE_3, {
  number: 3,
  icon: "megaphone",
  cover: "/images/capa-m3.webp",
  lessons: {
    "lesson-3-1": { id: "1-3", subtitle: "Capa limpa, fotos de uso e de medida", icon: "camera", art: "/images/trilha-1-3.webp" },
    "lesson-3-2": { id: "m3-2", subtitle: "O título do jeito que o cliente busca", icon: "search", art: "/images/trilha-m3-2.webp" },
    "lesson-3-3": { id: "m3-3", subtitle: "Texto que se lê em 5 segundos e vídeo de 30", icon: "listOrdered", art: "/images/trilha-m3-3.webp" },
    "lesson-3-4": { id: "m3-4", subtitle: "Cores, tamanhos e kits num anúncio só", icon: "layers", art: "/images/trilha-m3-4.webp" },
    "boss-3": {
      id: "m3-boss",
      subtitle: "Fotos, título e ficha de um anúncio sem vendas",
      icon: "swords",
      art: "/images/trilha-m3-boss.webp",
      medal: {
        id: "m3-anuncio-campeao",
        name: "Anúncio Campeão",
        image: "/images/medalha-anuncio-campeao.webp",
        description: "Venceu o Chefão do Módulo 3 e reformou um anúncio zerado",
        icon: "medal",
      },
    },
  },
});
