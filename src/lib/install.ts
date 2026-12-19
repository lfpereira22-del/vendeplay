/**
 * Instalar o app (PWA) na tela inicial.
 *
 * - Android/Chrome: o navegador manda o evento `beforeinstallprompt`. Guardamos
 *   ele e, quando a pessoa toca em "Instalar", chamamos `prompt()` (1 toque).
 * - iPhone/iPad: a Apple não deixa o site pedir. Mostramos o passo a passo
 *   (Compartilhar → Adicionar à Tela de Início).
 * - O evento pode chegar antes do React montar: um script no <head>
 *   (INSTALL_CAPTURE_SCRIPT) guarda ele em window.__vpInstallPrompt.
 */

export type Platform = "ios" | "android" | "desktop";

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    __vpInstallPrompt?: BeforeInstallPromptEvent | null;
    __vpInstalled?: boolean;
    __vpTransferred?: boolean;
  }
}

/** Roda no <head>, antes de tudo: não perde o evento do Chrome. */
export const INSTALL_CAPTURE_SCRIPT = `window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__vpInstallPrompt=e;window.dispatchEvent(new Event("vp:installable"))});window.addEventListener("appinstalled",function(){window.__vpInstalled=true;window.__vpInstallPrompt=null;window.dispatchEvent(new Event("vp:installed"))});`;

export function detectPlatform(): Platform {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent;
  // iPadOS se apresenta como Mac, mas tem tela de toque
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "desktop";
}

/** Navegador dentro de outro app (Instagram, Facebook...): lá não dá pra instalar. */
export function isInAppBrowser(): boolean {
  if (typeof navigator === "undefined") return false;
  return /FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|BytedanceWebview|Snapchat|LinkedInApp|Twitter/i.test(navigator.userAgent);
}

/** Já está aberto como app instalado (tela cheia, sem barra do navegador)? */
export function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    window.matchMedia?.("(display-mode: fullscreen)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/* ---------- Quando mostrar o convite sozinho ---------- */

const KEY = "vp:install";
const DAY = 24 * 60 * 60 * 1000;
/** Depois de fechar: espera 3 dias, depois 7. Na 3ª vez para de oferecer (o botão do Perfil fica). */
const WAIT_DAYS = [3, 7];

interface InstallState {
  dismissed: number;
  lastDismissedAt?: number;
  installed?: boolean;
}

export function loadInstallState(): InstallState {
  try {
    return { dismissed: 0, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return { dismissed: 0 };
  }
}

function saveInstallState(s: InstallState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}

export function markDismissed() {
  const s = loadInstallState();
  saveInstallState({ ...s, dismissed: s.dismissed + 1, lastDismissedAt: Date.now() });
}

export function markInstalled() {
  saveInstallState({ ...loadInstallState(), installed: true });
}

/** Pode abrir o convite automaticamente agora? */
export function canAutoPrompt(): boolean {
  const s = loadInstallState();
  if (s.installed) return false;
  if (s.dismissed >= WAIT_DAYS.length + 1) return false;
  if (s.dismissed > 0 && s.lastDismissedAt) {
    const wait = WAIT_DAYS[Math.min(s.dismissed, WAIT_DAYS.length) - 1] * DAY;
    if (Date.now() - s.lastDismissedAt < wait) return false;
  }
  return true;
}

/* ---------- Levar o progresso pro app instalado (iPhone) ----------
 * No iPhone, o app da Tela de Início tem memória separada do Safari: abriria do zero.
 * Ao mostrar o passo a passo, colocamos o progresso no endereço da página (?continuar=)
 * e num cookie. O app instalado lê isso ANTES do React (transferImportScript),
 * só se estiver em tela cheia e ainda sem progresso próprio.
 */

const PARAM = "continuar";
const COOKIE = "vp_continuar";

function toBase64Url(text: string) {
  return btoa(unescape(encodeURIComponent(text)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

/** Prepara a página atual para virar o ícone já com o progresso dentro. */
export function prepareProgressTransfer(storageKey: string) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    const p = JSON.parse(raw);
    if (!p?.onboarding?.completed) return;
    // Só os últimos 7 dias de XP: o resto não muda nada na tela
    const days = Object.keys(p.xpByDay ?? {})
      .sort()
      .slice(-7);
    p.xpByDay = Object.fromEntries(days.map((d) => [d, p.xpByDay[d]]));
    const code = toBase64Url(JSON.stringify(p));
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, code);
    history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    if (code.length < 3800) document.cookie = `${COOKIE}=${code}; Max-Age=172800; Path=/; SameSite=Lax`;
  } catch {}
}

/** Tira o progresso do endereço (a pessoa desistiu de instalar). */
export function clearProgressTransfer() {
  try {
    const url = new URL(window.location.href);
    if (!url.searchParams.has(PARAM)) return;
    url.searchParams.delete(PARAM);
    history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    document.cookie = `${COOKIE}=; Max-Age=0; Path=/`;
  } catch {}
}

/** Roda no <head> do app instalado: recupera o progresso trazido do Safari. */
export function transferImportScript(storageKey: string) {
  return `(function(){try{var K=${JSON.stringify(storageKey)};var sa=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;if(!sa)return;var u=new URL(location.href),c=u.searchParams.get("${PARAM}");var m=document.cookie.match(/(?:^|; )${COOKIE}=([^;]+)/);if(!c&&m)c=m[1];if(u.searchParams.has("${PARAM}")){u.searchParams.delete("${PARAM}");history.replaceState(null,"",u.pathname+u.search+u.hash)}document.cookie="${COOKIE}=; Max-Age=0; Path=/";if(!c)return;var cur=JSON.parse(localStorage.getItem(K)||"null");if(cur&&cur.onboarding&&cur.onboarding.completed)return;var j=decodeURIComponent(escape(atob(c.replace(/-/g,"+").replace(/_/g,"/"))));var p=JSON.parse(j);if(p&&p.version===1&&p.onboarding&&p.onboarding.completed){localStorage.setItem(K,j);window.__vpTransferred=true}}catch(e){}})();`;
}
