/**
 * Momentos do Pro: a tela do Pro abre sozinha só em boas horas, nunca ao trocar de página.
 * - Ao vencer um Chefão, ou ao concluir uma aula a partir da 3ª.
 * - No máximo uma vez a cada 3 dias (e nunca para quem já é Pro ou já entrou na lista VIP).
 * A aula marca o momento; a Trilha mostra quando a pessoa volta pra ela.
 */
import { savedWaitlist } from "@/lib/waitlist";

export type ProMoment = "boss" | "lessons";

const PENDING = "vp:pro:pending";
const LAST_SHOWN = "vp:pro:auto";
/** Mesma chave do convite automático de instalar (InstallProvider). */
const INSTALL_ASKED = "vp:install-asked";
const EVERY_MS = 3 * 24 * 60 * 60 * 1000;
/** A partir de quantas aulas concluídas a tela pode aparecer depois de uma aula comum. */
export const PRO_MOMENT_MIN_LESSONS = 3;

/** Chamada no fim da aula (só quando passou). */
export function markProMoment(kind: ProMoment) {
  try {
    sessionStorage.setItem(PENDING, kind);
  } catch {}
}

/** Lê e apaga o momento pendente. Devolve o motivo só se puder mostrar agora. */
export function takeProMoment(isPro: boolean, now = Date.now()): ProMoment | null {
  try {
    const kind = sessionStorage.getItem(PENDING) as ProMoment | null;
    if (!kind) return null;
    sessionStorage.removeItem(PENDING);
    if (isPro || savedWaitlist()?.sent) return null;
    const last = Number(localStorage.getItem(LAST_SHOWN) || 0);
    if (now - last < EVERY_MS) return null;
    localStorage.setItem(LAST_SHOWN, String(now));
    // Nesta visita o Pro tem a vez: o convite de instalar não abre por cima dele
    sessionStorage.setItem(INSTALL_ASKED, "1");
    return kind;
  } catch {
    return null;
  }
}
