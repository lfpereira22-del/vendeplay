import { appConfig } from "@/config/app.config";
import { LocalStorageProgressRepository } from "./local-storage-repository";
import type { ProgressRepository } from "./repository";
import { SupabaseProgressRepository } from "./supabase-repository";

export function createProgressRepository(): ProgressRepository {
  if (process.env.NEXT_PUBLIC_PROGRESS_BACKEND === "supabase") {
    return new SupabaseProgressRepository(appConfig.track.id);
  }
  return new LocalStorageProgressRepository(`${appConfig.track.id}:progress:v1`);
}

export * from "./types";
export * from "./repository";
