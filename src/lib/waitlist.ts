import { appConfig, type ProPlanId } from "@/config/app.config";
import { telemetryEnabled } from "@/lib/analytics";
import { ensureUserId, getSupabase } from "@/lib/supabase/client";

/**
 * LISTA DE ESPERA DO PRO (tabela public.pro_waitlist)
 * O app só INSERE; quem lê é o painel (/painel), protegido por chave.
 */
export interface WaitlistInput {
  name: string;
  /** Só dígitos, com DDD (10 ou 11). */
  whatsapp: string;
  email: string;
  comment?: string;
  plan?: ProPlanId;
  /** De onde veio (motivo que abriu a tela do Pro). */
  context?: string;
}

const STORE = "vp:waitlist";

export interface SavedWaitlist {
  name: string;
  whatsapp: string;
  email: string;
  sent: boolean;
}

export function savedWaitlist(): SavedWaitlist | null {
  try {
    const raw = localStorage.getItem(STORE);
    return raw ? (JSON.parse(raw) as SavedWaitlist) : null;
  } catch {
    return null;
  }
}

/** "+55 (11) 91234-5678" → "11912345678" */
export function phoneDigits(v: string) {
  let d = v.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  return d.slice(0, 11);
}

/** Máscara enquanto digita: (11) 91234-5678 */
export function formatPhone(v: string) {
  const d = phoneDigits(v);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export const validName = (v: string) => v.trim().length >= 2;
export const validPhone = (v: string) => /^[1-9]{2}9?\d{8}$/.test(phoneDigits(v));
export const validEmail = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.trim());

export async function sendWaitlist(input: WaitlistInput): Promise<void> {
  const row = {
    name: input.name.trim().slice(0, 80),
    whatsapp: phoneDigits(input.whatsapp),
    email: input.email.trim().toLowerCase().slice(0, 120),
    comment: input.comment?.trim().slice(0, 1000) || null,
    plan: input.plan ?? null,
    consent: true,
    context: input.context?.slice(0, 64) || null,
  };

  const sb = getSupabase();
  if (!sb || !telemetryEnabled()) {
    // Fora do site oficial (testes, dev): finge que deu certo.
    if (process.env.NODE_ENV !== "production") console.info("[waitlist]", row);
  } else {
    await ensureUserId(sb);
    const { error } = await sb.from("pro_waitlist").insert({
      ...row,
      app_info: {
        stage: appConfig.release.stage,
        version: appConfig.release.version,
        path: window.location.pathname,
        standalone: window.matchMedia?.("(display-mode: standalone)").matches ?? false,
      },
    });
    if (error) throw error;
  }

  try {
    localStorage.setItem(STORE, JSON.stringify({ name: row.name, whatsapp: row.whatsapp, email: row.email, sent: true } satisfies SavedWaitlist));
  } catch {}
}
