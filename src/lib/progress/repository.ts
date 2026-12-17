import type { UserProgress } from "./types";

/**
 * Porta de persistência. O app só fala com esta interface — trocar
 * localStorage por Supabase é trocar a implementação no factory.
 */
export interface ProgressRepository {
  load(): Promise<UserProgress | null>;
  save(progress: UserProgress): Promise<void>;
  reset(): Promise<void>;
}
