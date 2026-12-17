import type { UserProgress } from "./types";

/** local: só neste aparelho · syncing: enviando · synced: salvo na nuvem · error: nuvem indisponível */
export type SyncStatus = "local" | "syncing" | "synced" | "error";

export interface ProgressListener {
  onStatus?: (status: SyncStatus) => void;
  /** Chegou da nuvem um progresso mais novo que o local (ex.: outro aparelho). */
  onRemoteProgress?: (progress: UserProgress) => void;
}

/**
 * Porta de persistência. O app só fala com esta interface — trocar
 * localStorage por Supabase é trocar a implementação no factory.
 */
export interface ProgressRepository {
  load(): Promise<UserProgress | null>;
  save(progress: UserProgress): Promise<void>;
  reset(): Promise<void>;
  /** Opcional: status de sincronização e atualizações vindas de fora. */
  subscribe?(listener: ProgressListener): () => void;
}

/** Carimbo de tempo para comparar versões ("" = nunca alterado). */
export const progressStamp = (p: UserProgress | null | undefined) => p?.updatedAt ?? "";
