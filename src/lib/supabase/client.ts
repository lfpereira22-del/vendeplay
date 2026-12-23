import { isBot } from "@/lib/bot";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Um único cliente Supabase para o app inteiro (progresso, métricas,
 * feedback e painel). Sem as variáveis de ambiente, devolve null e o app
 * segue funcionando só no aparelho.
 */
let client: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  client =
    url && key && typeof window !== "undefined" && !isBot()
      ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } })
      : null;
  return client;
}

let userId: Promise<string> | null = null;

/**
 * Garante uma sessão: reaproveita a salva no navegador ou cria um usuário
 * anônimo (sem cadastro, sem atrito). Falhou? Tenta de novo na próxima chamada.
 */
export function ensureUserId(sb: SupabaseClient): Promise<string> {
  if (!userId) {
    userId = (async () => {
      const { data } = await sb.auth.getSession();
      if (data.session?.user) return data.session.user.id;
      const { data: signed, error } = await sb.auth.signInAnonymously();
      if (error || !signed.user) throw error ?? new Error("Login anônimo indisponível");
      return signed.user.id;
    })();
    userId.catch(() => {
      userId = null;
    });
  }
  return userId;
}
