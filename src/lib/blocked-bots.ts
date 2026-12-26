/**
 * Robôs bloqueados no VendePlay (robots.txt + servidor).
 * NÃO coloque aqui: Googlebot, Bingbot, facebookexternalhit/WhatsApp, Twitterbot,
 * LinkedInBot, TelegramBot (busca e prévias de link quando alguém compartilha).
 */
export const AI_AND_SCRAPER_BOTS = [
  // Treino e busca de IA
  "GPTBot",
  "OAI-SearchBot",
  "ClaudeBot",
  "anthropic-ai",
  "Claude-Web",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "PerplexityBot",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
  "FacebookBot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "Diffbot",
  "ImagesiftBot",
  "Omgilibot",
  "omgili",
  "Timpibot",
  "YouBot",
  "AI2Bot",
  "PetalBot",
  // Robôs de SEO que varrem o site inteiro
  "AhrefsBot",
  "SemrushBot",
  "MJ12bot",
  "DotBot",
  "BLEXBot",
  "DataForSeoBot",
];

/** Programas de copiar site inteiro e de raspagem (não ligam para o robots.txt). */
const SITE_COPIERS = ["HTTrack", "WebCopier", "WebZIP", "Offline Explorer", "SiteSnagger", "Teleport", "Wget", "Scrapy", "python-requests", "aiohttp"];

/** Uma expressão só, sem diferenciar maiúsculas (usada no servidor). */
export const BLOCKED_UA = new RegExp(
  [...AI_AND_SCRAPER_BOTS, ...SITE_COPIERS].map((b) => b.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&").replace(/ /g, "\\s")).join("|"),
  "i",
);
