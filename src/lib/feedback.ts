import { appConfig } from "@/config/app.config";
import { telemetryEnabled } from "@/lib/analytics";
import { ensureUserId, getSupabase } from "@/lib/supabase/client";

/** Feedback do beta (tabela public.feedback). */
export interface FeedbackInput {
  /** Onde foi dado: "perfil", "rodape", "licao:1-3"... */
  context: string;
  rating?: number | null;
  message?: string;
  contact?: string;
}

export const RATINGS = [
  { value: 1, emoji: "😣", label: "Ruim" },
  { value: 2, emoji: "😕", label: "Fraca" },
  { value: 3, emoji: "😐", label: "Ok" },
  { value: 4, emoji: "🙂", label: "Boa" },
  { value: 5, emoji: "😍", label: "Amei" },
] as const;

const CONTACT_KEY = "vp:feedback-contact";

export function savedContact(): string {
  try {
    return localStorage.getItem(CONTACT_KEY) ?? "";
  } catch {
    return "";
  }
}

export async function sendFeedback(input: FeedbackInput): Promise<void> {
  const message = input.message?.trim().slice(0, 1000) || null;
  const contact = input.contact?.trim().slice(0, 120) || null;
  try {
    if (contact) localStorage.setItem(CONTACT_KEY, contact);
  } catch {}

  const sb = getSupabase();
  if (!sb || !telemetryEnabled()) {
    // Fora do site oficial (testes, dev): finge que deu certo.
    if (process.env.NODE_ENV !== "production") console.info("[feedback]", { ...input, message, contact });
    return;
  }

  await ensureUserId(sb);
  const { error } = await sb.from("feedback").insert({
    context: input.context.slice(0, 64),
    rating: input.rating ?? null,
    message,
    contact,
    app_info: {
      stage: appConfig.release.stage,
      version: appConfig.release.version,
      path: window.location.pathname,
      standalone: window.matchMedia?.("(display-mode: standalone)").matches ?? false,
      width: window.innerWidth,
    },
  });
  if (error) throw error;
}
