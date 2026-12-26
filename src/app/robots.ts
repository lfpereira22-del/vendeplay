import type { MetadataRoute } from "next";
import { appConfig } from "@/config/app.config";

import { AI_AND_SCRAPER_BOTS } from "@/lib/blocked-bots";

/**
 * Robôs de IA e de cópia: bloqueados aqui (os sérios respeitam) e também no servidor (src/proxy.ts).
 * Google e Bing continuam liberados para as Novidades aparecerem na busca, e as prévias de link
 * do WhatsApp/Facebook (facebookexternalhit) continuam funcionando.
 */

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_AND_SCRAPER_BOTS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/painel", "/perfil", "/revisar", "/missoes", "/onboarding"] },
    ],
    sitemap: `${appConfig.url}/sitemap.xml`,
  };
}
