import type { Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { MODULE_LIVE } from "./v2/modulo-live";

/**
 * MÓDULO BÔNUS — Live Commerce (Beta 2.7)
 * ---------------------------------------------------------------
 * Conteúdo em ./v2/modulo-live.ts. É `bonus`: fica na Fase 2, mas fora da
 * sequência obrigatória (a ordem vale só dentro dele). A L.1 é grátis.
 */
export const moduloLive: Module = fromV2Module(MODULE_LIVE, {
  number: 4,
  bonus: true,
  icon: "video",
  cover: "/images/capa-live.webp",
  lessons: {
    "live-1": { id: "live-1", subtitle: "Vitrine com conversa", icon: "video", art: "/images/trilha-live-1.webp" },
    "live-2": { id: "live-2", subtitle: "Produto, cupom, luz e roteiro", icon: "camera", art: "/images/trilha-live-2.webp" },
    "live-3": { id: "live-3", subtitle: "Chat pelo nome e urgência de verdade", icon: "messages", art: "/images/trilha-live-3.webp" },
    "live-4": { id: "live-4", subtitle: "Quem vende por você e quanto custa", icon: "users", art: "/images/trilha-live-4.webp" },
    "boss-live": {
      id: "boss-live",
      subtitle: "Números, chat e a rotina depois da live",
      icon: "crown",
      art: "/images/trilha-live-boss.webp",
      medal: {
        id: "medal-estrela-live",
        name: "Estrela da Live",
        image: "/images/medalha-estrela-live.webp",
        description: "Venceu o Chefão do Bônus Live Commerce lendo os números e segurando o chat ao vivo",
        icon: "video",
      },
    },
  },
});
