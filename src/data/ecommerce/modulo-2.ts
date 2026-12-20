import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { MODULE_2 } from "./v2/modulo-2";

/**
 * MÓDULO 2 — Precificação Lucrativa e Finanças (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/modulo-2.ts (formato 2.0, versão do phase1.ts
 * com as correções de docs/revisao-phase1.md).
 * As aulas mantêm o id antigo (progresso, revisão e medalha dependem dele):
 * 2.1 = "1-1", 2.2 = "1-2", 2.3 = "2-3", Chefão = "1-boss". A 2.4 é nova.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo2: Module = fromV2Module(MODULE_2, {
  number: 2,
  icon: "calculator",
  cover: "/images/modulo-1-capa.webp",
  lessons: {
    "lesson-2-1": { id: "1-1", subtitle: "Por que multiplicar o custo por 2 quebra lojas", icon: "percent", art: "/images/trilha-1-1.webp" },
    "lesson-2-2": { id: "1-2", subtitle: "Os ralos silenciosos que comem seu lucro", icon: "receipt", art: "/images/trilha-1-2.webp" },
    "lesson-2-3": { id: "2-3", subtitle: "Combos que vendem mais e lucram melhor", icon: "gift", art: "/images/trilha-2-3.webp" },
    "lesson-2-4": { id: "m2-4", subtitle: "Conta da loja separada e a meta do mês", icon: "wallet", art: "/images/trilha-m2-4.webp" },
    "boss-2": {
      id: "1-boss",
      subtitle: "Preço de campanha, planilha furada e capital de giro",
      icon: "swords",
      art: "/images/trilha-1-boss.webp",
      medal: {
        id: "m1-primeira-venda-no-azul",
        name: "Primeira Venda no Azul",
        image: "/images/medalha-primeira-venda.webp",
        description: "Venceu o Chefão do Módulo 2 e fechou a Fase 1 com a conta no azul",
        icon: "medal",
      },
    },
  },
});
