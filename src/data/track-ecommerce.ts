import type { Track } from "@/lib/content/types";
import { fasesEcommerce } from "./ecommerce/fases";
import { comandosEcommerce } from "./ecommerce/comandos";
import { ferramentasEcommerce } from "./ecommerce/ferramentas";
import { geradorEcommerce } from "./ecommerce/gerador";
import { MISSIONS } from "./ecommerce/missoes";
import { voiceLeo } from "./ecommerce/leo";
import { GLOSSARY_CATEGORIES, GLOSSARY_SEEN_IN, GLOSSARY_TERMS } from "./ecommerce/glossario";
import { NEWS } from "./ecommerce/novidades";
import { modulo0 } from "./ecommerce/modulo-0";
import { modulo1 } from "./ecommerce/modulo-1";
import { modulo2 } from "./ecommerce/modulo-2";
import { modulo3 } from "./ecommerce/modulo-3";
import { modulo4 } from "./ecommerce/modulo-4";
import { moduloLive } from "./ecommerce/modulo-live";
import { modulo5 } from "./ecommerce/modulo-5";
import { modulo6 } from "./ecommerce/modulo-6";
import { modulo7 } from "./ecommerce/modulo-7";
import { modulo8 } from "./ecommerce/modulo-8";
import { modulo9 } from "./ecommerce/modulo-9";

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
  mentor: {
    name: "Léo",
    role: "Seu mentor de vendas",
    avatar: "/images/mentor/leo.webp",
    /** Rostos do Léo por humor (384px). Enquanto não existirem, o app usa o leo.webp. */
    moods: {
      feliz: "/images/mentor/leo-feliz.webp",
      pensativo: "/images/mentor/leo-pensativo.webp",
      comemorando: "/images/mentor/leo-comemorando.webp",
      preocupado: "/images/mentor/leo-preocupado.webp",
    },
    voice: voiceLeo,
  },

  onboarding: {
    firstLessonId: "m1-1",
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
  tools: ferramentasEcommerce,
  commands: comandosEcommerce,
  missions: MISSIONS,
  adBuilder: geradorEcommerce,
  news: NEWS,
  glossary: { categories: GLOSSARY_CATEGORIES, terms: GLOSSARY_TERMS, seenIn: GLOSSARY_SEEN_IN },
  /**
   * Módulos na ordem da trilha (Beta 2.0). Cada um em ./ecommerce/modulo-N.ts.
   * As aulas antigas mudaram de módulo na Sprint 3A, mas os ids continuam os mesmos.
   */
  modules: [modulo0, modulo1, modulo2, modulo3, modulo4, moduloLive, modulo5, modulo6, modulo7, modulo8, modulo9],
};
