import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { desafioEscala2 } from "./desafios";
import { MODULE_7 } from "./v2/modulo-7";

/**
 * MÓDULO 7 — Devoluções, CDC e Fidelização (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/modulo-7.ts (formato 2.0, versão do spec
 * com as correções de docs/revisao-phase34.md).
 * Id antigo: 7.4 = "3-2". O Desafio de Escala 2 (./desafios.ts) continua no fim do módulo.
 * Valores de taxas são EXEMPLOS didáticos.
 */
const base = fromV2Module(MODULE_7, {
  number: 7,
  icon: "heart",
  cover: "/images/capa-m7.webp",
  lessons: {
    "lesson-7-1": { id: "m7-1", subtitle: "7 dias, garantia e devolução sem multa", icon: "scale", art: "/images/trilha-m7-1.webp" },
    "lesson-7-2": { id: "m7-2", subtitle: "Filmar, conferir e voltar ao estoque", icon: "boxes", art: "/images/trilha-m7-2.webp" },
    "lesson-7-3": { id: "m7-3", subtitle: "Cartão, cuidado e cupom que se paga", icon: "gift", art: "/images/trilha-m7-3.webp" },
    "lesson-7-4": { id: "3-2", subtitle: "Cliente que volta dá lucro", icon: "heart", art: "/images/trilha-3-2.webp" },
    "boss-7": {
      id: "m7-boss",
      subtitle: "Da devolução à recompra",
      icon: "swords",
      art: "/images/trilha-m7-boss.webp",
      medal: {
        id: "m7-cliente-fiel",
        name: "Cliente Fiel",
        image: "/images/medalha-cliente-fiel.webp",
        description: "Venceu o Chefão do Módulo 7 e transformou uma devolução em recompra",
        icon: "medal",
      },
    },
  },
});

export const modulo7: Module = { ...base, lessons: [...base.lessons, desafioEscala2] };
