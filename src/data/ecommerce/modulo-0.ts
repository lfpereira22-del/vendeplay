import { fromV2Module } from "@/lib/content/v2";
import { MODULE_0 } from "./v2/fase-0";

/**
 * MÓDULO 0 — Primeiros Passos e Dicionário (Beta 2.0)
 * ---------------------------------------------------------------
 * O conteúdo está em ./v2/fase-0.ts (formato 2.0). Aqui ficam só os dados
 * que a trilha precisa e o formato 2.0 não traz.
 *
 * IDS ESTÁVEIS: as aulas que já existiam na Beta 1.0 mantêm o id antigo,
 * para o progresso de quem já jogou continuar valendo:
 *   0.1 → "0-1" · 0.2 → "0-2" · 0.3 → "0-3" · 0.4 (nova) → "0-3b"
 *   0.5 (antiga 0.4, "Como o Dinheiro Chega") → "0-4" · Chefão → "0-boss"
 *
 * Obrigatório para o nível "zero"; para os outros aparece recolhido como opcional.
 */
export const modulo0 = fromV2Module(MODULE_0, {
  number: 0,
  icon: "sprout",
  cover: "/images/modulo-0-capa.webp",
  starter: { requiredForLevels: ["zero"] },
  lessons: {
    "lesson-0-1": { id: "0-1", subtitle: "Marketplace, loja própria e redes sociais", icon: "globe", art: "/images/trilha-0-1.webp" },
    "lesson-0-2": { id: "0-2", subtitle: "B2C, B2B, D2C e os modelos de estoque", icon: "users", art: "/images/trilha-0-2.webp" },
    "lesson-0-3": { id: "0-3", subtitle: "SKU, ticket médio e taxa de conversão", icon: "book", art: "/images/trilha-0-3.webp" },
    "lesson-0-4": { id: "0-3b", subtitle: "Faturamento, lucro e prazo de postagem", icon: "coins", art: "/images/trilha-0-3b.webp" },
    "lesson-0-5": { id: "0-4", subtitle: "Repasse, MEI e nota fiscal", icon: "card", art: "/images/trilha-0-4.webp" },
    "boss-0": {
      id: "0-boss",
      subtitle: "Ajude a Bia a começar a vender sem tropeçar",
      icon: "messages",
      art: "/images/trilha-0-boss.webp",
      medal: {
        id: "m0-primeiros-passos",
        name: "Primeiros Passos",
        image: "/images/medalha-primeiros-passos.webp",
        description: "Venceu o Chefão da Fase 0 e já fala a língua do e-commerce",
        icon: "sprout",
      },
    },
  },
});
