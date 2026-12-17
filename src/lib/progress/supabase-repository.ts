import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { ProgressRepository } from "./repository";
import type { UserProgress } from "./types";

/**
 * Progresso na tabela public.user_progress (uma linha por usuário + trilha).
 *
 * Login: anônimo e automático (supabase.auth.signInAnonymously), sem atrito
 * no onboarding. A sessão fica salva no navegador. Para levar o progresso a
 * outro aparelho, no futuro basta vincular um e-mail a esse mesmo usuário
 * (supabase.auth.updateUser({ email })) — o user_id não muda.
 *
 * Segurança: RLS garante que cada usuário só lê/grava as próprias linhas.
 * Migração: supabase/migrations/20261217_create_user_progress.sql
 */
export class SupabaseProgressRepository implements ProgressRepository {
  private readonly client: SupabaseClient;
  private userId: Promise<string> | null = null;

  constructor(
    private readonly trackId: string,
    url: string,
    publishableKey: string,
  ) {
    this.client = createClient(url, publishableKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
    });
  }

  /** Garante uma sessão (reaproveita a salva ou cria um usuário anônimo). */
  private session(): Promise<string> {
    if (!this.userId) {
      this.userId = (async () => {
        const { data } = await this.client.auth.getSession();
        if (data.session?.user) return data.session.user.id;
        const { data: signed, error } = await this.client.auth.signInAnonymously();
        if (error || !signed.user) throw error ?? new Error("Login anônimo indisponível");
        return signed.user.id;
      })();
      // Falhou? Tenta de novo na próxima chamada.
      this.userId.catch(() => {
        this.userId = null;
      });
    }
    return this.userId;
  }

  async load(): Promise<UserProgress | null> {
    const uid = await this.session();
    const { data, error } = await this.client
      .from("user_progress")
      .select("data")
      .eq("user_id", uid)
      .eq("track_id", this.trackId)
      .maybeSingle();
    if (error) throw error;
    const p = data?.data as UserProgress | undefined;
    return p?.version === 1 ? p : null;
  }

  async save(progress: UserProgress): Promise<void> {
    const uid = await this.session();
    const { error } = await this.client.from("user_progress").upsert(
      {
        user_id: uid,
        track_id: this.trackId,
        data: progress,
        updated_at: progress.updatedAt ?? new Date().toISOString(),
      },
      { onConflict: "user_id,track_id" },
    );
    if (error) throw error;
  }

  async reset(): Promise<void> {
    const uid = await this.session();
    const { error } = await this.client.from("user_progress").delete().eq("user_id", uid).eq("track_id", this.trackId);
    if (error) throw error;
  }
}
