/**
 * Visita automática (robô de busca, gerador de prévia, navegador sem tela)?
 * Esses acessos não contam nas métricas e não criam usuário anônimo no Supabase.
 * Não inclui navegadores de apps (WhatsApp, Instagram): esses são pessoas.
 */
const BOT_UA = /bot\b|bot\/|crawler|spider|slurp|headless|lighthouse|pagespeed|prerender|screenshot|vercel|facebookexternalhit|bingpreview/i;

export function isBot(): boolean {
  if (typeof navigator === "undefined") return false;
  try {
    return !!navigator.webdriver || BOT_UA.test(navigator.userAgent || "");
  } catch {
    return false;
  }
}
