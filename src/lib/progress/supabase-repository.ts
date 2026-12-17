import type { ProgressRepository } from "./repository";
import type { UserProgress } from "./types";

/**
 * ESQUELETO para a próxima fase (Supabase).
 *
 * 1) npm i @supabase/supabase-js
 * 2) Tabela sugerida:
 *
 *    create table public.user_progress (
 *      user_id    uuid primary key references auth.users on delete cascade,
 *      track_id   text not null,
 *      data       jsonb not null,
 *      updated_at timestamptz not null default now()
 *    );
 *    alter table public.user_progress enable row level security;
 *    create policy "dono lê"   on public.user_progress for select using (auth.uid() = user_id);
 *    create policy "dono grava" on public.user_progress for insert with check (auth.uid() = user_id);
 *    create policy "dono edita" on public.user_progress for update using (auth.uid() = user_id);
 *
 * 3) Implemente os métodos abaixo com o client e troque o factory em
 *    `index.ts` (NEXT_PUBLIC_PROGRESS_BACKEND=supabase).
 *
 * Dica: mantenha o LocalStorage como cache offline e sincronize por
 * `updated_at` (last-write-wins) — o formato `UserProgress` é o mesmo.
 */
export class SupabaseProgressRepository implements ProgressRepository {
  constructor(private readonly trackId: string) {}

  async load(): Promise<UserProgress | null> {
    // const { data } = await supabase.from("user_progress").select("data").eq("track_id", this.trackId).maybeSingle();
    // return (data?.data as UserProgress) ?? null;
    throw new Error(`SupabaseProgressRepository ainda não configurado (track ${this.trackId}).`);
  }

  async save(_progress: UserProgress): Promise<void> {
    // await supabase.from("user_progress").upsert({ user_id, track_id: this.trackId, data: _progress, updated_at: new Date().toISOString() });
    throw new Error("SupabaseProgressRepository ainda não configurado.");
  }

  async reset(): Promise<void> {
    throw new Error("SupabaseProgressRepository ainda não configurado.");
  }
}
