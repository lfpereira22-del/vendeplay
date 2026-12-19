import type { Track } from "@/lib/content/types";
import { fasesEcommerce } from "./ecommerce/fases";
import { GLOSSARY_CATEGORIES, GLOSSARY_SEEN_IN, GLOSSARY_TERMS } from "./ecommerce/glossario";
import { modulo0 } from "./ecommerce/modulo-0";
import { modulo1 } from "./ecommerce/modulo-1";
import { modulo2 } from "./ecommerce/modulo-2";
import { modulo3 } from "./ecommerce/modulo-3";

/**
 * TRILHA: E-commerce & Vendas Online
 * ---------------------------------------------------------------
 * Conteúdo 100% separado do motor do jogo. Para outro nicho, crie
 * `track-<nicho>.ts` seguindo o mesmo tipo `Track` e aponte em
 * `src/config/app.config.ts`.
 *
 * Valores de taxas são EXEMPLOS didáticos — cada marketplace e
 * categoria tem sua tabela, que muda com frequência.
 */
export const trackEcommerce: Track = {
  id: "ecommerce-br",
  appName: "VendePlay",
  niche: "E-commerce e Vendas Online",
  mentor: { name: "Léo", role: "Seu mentor de vendas", avatar: "/images/mentor/leo.webp" },

  onboarding: {
    firstLessonId: "1-1",
    advancedLevels: ["seller"],
    welcomeImage: "/images/boas-vindas.webp",
    levels: [
      { id: "zero", label: "Tô começando do zero", description: "Nunca vendi online: começo pelo básico", icon: "sprout" },
      { id: "some", label: "Já fiz algumas vendas", description: "Vendi umas vezes, mas sem método", icon: "bag" },
      { id: "seller", label: "Já vendo todo mês", description: "Quero lucrar mais e escalar", icon: "rocket" },
    ],
    goals: [
      { id: "extra", label: "Renda extra", description: "Uma grana a mais no fim do mês", icon: "wallet" },
      { id: "business", label: "Viver de e-commerce", description: "Transformar isso num negócio de verdade", icon: "store" },
      { id: "scale", label: "Escalar minha loja", description: "Vender mais sem perder margem", icon: "trending" },
      { id: "learn", label: "Só aprender mesmo", description: "Entender como esse mundo funciona", icon: "graduation" },
    ],
  },

  phases: fasesEcommerce,
  glossary: { categories: GLOSSARY_CATEGORIES, terms: GLOSSARY_TERMS, seenIn: GLOSSARY_SEEN_IN },
  modules: [
    /* Módulo 0 (Primeiros Passos): obrigatório para quem começa do zero → ./ecommerce/modulo-0.ts */
    modulo0,

    /* Módulo 1 (Do Zero à Primeira Venda Lucrativa) → ./ecommerce/modulo-1.ts */
    modulo1,

    /* Módulo 2 (Escalando suas Vendas) → ./ecommerce/modulo-2.ts */
    modulo2,

    /* Módulo 3 (Loja Profissional): reputação, recompra, logística e números → ./ecommerce/modulo-3.ts */
    modulo3,
  ],
};
