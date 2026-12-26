import { isBot } from "./bot";
import { appConfig } from "@/config/app.config";
import { ensureUserId, getSupabase } from "@/lib/supabase/client";

/**
 * Métricas do beta (tabela public.app_events).
 *
 * - Nunca trava nem quebra o app: os eventos entram numa fila e vão em lote.
 * - A fila fica guardada no aparelho até a nuvem confirmar (funciona offline).
 * - Só conta o uso no endereço oficial (appConfig.url). Localhost, testes e
 *   prévias não sujam os números. NEXT_PUBLIC_ANALYTICS=on força o envio.
 */
export type EventName =
  | "app_open"
  | "onboarding_complete"
  | "lesson_start"
  | "card_answer"
  | "lesson_complete"
  | "lesson_quit"
  | "out_of_hearts"
  | "review_start"
  | "review_complete"
  | "paywall_open"
  | "pro_waitlist"
  | "install_prompt"
  | "app_installed"
  | "tool_use"
  | "chapter_open"
  | "glossary_open"
  | "news_open"
  | "news_read"
  | "news_share"
  | "news_cta"
  | "goal_set"
  | "command_use"
  | "mission_open"
  | "mission_complete";

type Props = Record<string, string | number | boolean | null | undefined>;

interface QueuedEvent {
  /** Id único gerado no aparelho: reenviar não duplica (o banco ignora repetidos). */
  client_id: string;
  session_id: string;
  name: EventName;
  lesson_id?: string;
  card_id?: string;
  props: Props;
}

const STORE_KEY = "vp:events:v1";
const MAX_QUEUE = 300;
const FLUSH_MS = 4000;

let queue: QueuedEvent[] | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let flushing = false;
let listening = false;

/** Envia de verdade só no site oficial (ou com NEXT_PUBLIC_ANALYTICS=on). */
export function telemetryEnabled(): boolean {
  if (typeof window === "undefined") return false;
  const flag = process.env.NEXT_PUBLIC_ANALYTICS;
  if (flag === "off") return false;
  // Robôs e navegadores automáticos não contam (Beta 2.9)
  if (isBot()) return false;
  try {
    // O dono marcou "não contar meu uso" no painel
    if (localStorage.getItem("vp:no-telemetry") === "1") return false;
  } catch {}
  if (flag === "on") return true;
  try {
    return window.location.hostname === new URL(appConfig.url).hostname;
  } catch {
    return false;
  }
}

function uuid(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  const h = Array.from({ length: 16 }, () => Math.floor(Math.random() * 256));
  h[6] = (h[6] & 0x0f) | 0x40;
  h[8] = (h[8] & 0x3f) | 0x80;
  const s = h.map((b) => b.toString(16).padStart(2, "0")).join("");
  return `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20)}`;
}

function sessionId(): string {
  try {
    let id = sessionStorage.getItem("vp:sid");
    if (!id) {
      id = uuid();
      sessionStorage.setItem("vp:sid", id);
    }
    return id;
  } catch {
    return "sem-sessao";
  }
}

function load(): QueuedEvent[] {
  if (queue) return queue;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    // Eventos antigos sem client_id ganham um agora
    queue = raw ? (JSON.parse(raw) as QueuedEvent[]).map((e) => (e.client_id ? e : { ...e, client_id: uuid() })) : [];
  } catch {
    queue = [];
  }
  return queue;
}

function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(queue ?? []));
  } catch {}
}

function listen() {
  if (listening) return;
  listening = true;
  const now = () => void flush();
  window.addEventListener("pagehide", now);
  window.addEventListener("online", now);
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && now());
}

/** Registra um evento. Pode chamar à vontade: é barato e silencioso. */
export function track(name: EventName, data: { lessonId?: string; cardId?: string; props?: Props } = {}) {
  if (!telemetryEnabled()) return;
  const q = load();
  const props: Props = {};
  for (const [k, v] of Object.entries(data.props ?? {})) if (v !== undefined) props[k] = v;
  q.push({ client_id: uuid(), session_id: sessionId(), name, lesson_id: data.lessonId, card_id: data.cardId, props });
  if (q.length > MAX_QUEUE) q.splice(0, q.length - MAX_QUEUE);
  persist();
  listen();
  clearTimeout(timer);
  timer = setTimeout(() => void flush(), FLUSH_MS);
}

/** Manda a fila pro Supabase. Se falhar, fica guardada para a próxima. */
export async function flush(): Promise<void> {
  const sb = getSupabase();
  const q = load();
  if (!sb || flushing || q.length === 0 || !telemetryEnabled()) return;
  if (typeof navigator !== "undefined" && navigator.onLine === false) return;
  flushing = true;
  const batch = q.slice(0, 100);
  try {
    await ensureUserId(sb);
    const { error } = await sb.from("app_events").insert(batch);
    if (error?.code === "23505") {
      // Parte do lote já tinha chegado (a página fechou no meio do envio):
      // manda um por um e ignora só os repetidos.
      for (const ev of batch) {
        const { error: e } = await sb.from("app_events").insert(ev);
        if (e && !/^2[23]/.test(e.code ?? "")) throw e;
      }
    } else if (error && !/^2[23]/.test(error.code ?? "")) {
      // Dado inválido (códigos 22xxx/23xxx) nunca vai passar: descarta em vez de travar a fila.
      throw error;
    }
    q.splice(0, batch.length);
    persist();
  } catch {
    // tenta de novo mais tarde
  } finally {
    flushing = false;
  }
  if (q.length > 0) {
    clearTimeout(timer);
    timer = setTimeout(() => void flush(), FLUSH_MS * 4);
  }
}
