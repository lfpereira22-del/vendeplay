import { appConfig } from "@/config/app.config";
import { LocalStorageProgressRepository } from "./local-storage-repository";
import type { ProgressRepository } from "./repository";
import { getSupabase } from "@/lib/supabase/client";
import { SupabaseProgressRepository } from "./supabase-repository";
import { SyncedProgressRepository } from "./synced-repository";

/**
 * Com NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY definidos,
 * o progresso é salvo no aparelho E sincronizado com o Supabase.
 * Sem eles (ou com NEXT_PUBLIC_PROGRESS_BACKEND=local), fica só no aparelho.
 */
export function createProgressRepository(): ProgressRepository {
  const local = new LocalStorageProgressRepository(`${appConfig.track.id}:progress:v1`);
  const sb = process.env.NEXT_PUBLIC_PROGRESS_BACKEND === "local" ? null : getSupabase();
  if (!sb) return local;
  return new SyncedProgressRepository(local, new SupabaseProgressRepository(appConfig.track.id, sb));
}

export * from "./types";
export * from "./repository";
