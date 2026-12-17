import { progressStamp, type ProgressListener, type ProgressRepository, type SyncStatus } from "./repository";
import type { UserProgress } from "./types";

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    p.then(
      (v) => (clearTimeout(t), resolve(v)),
      (e) => (clearTimeout(t), reject(e)),
    );
  });
}

/**
 * Local-first: o app lê e grava SEMPRE no aparelho (instantâneo e offline)
 * e a nuvem é sincronizada por trás, com envio agrupado (debounce).
 * Conflito: vence a versão com `updatedAt` mais recente.
 */
export class SyncedProgressRepository implements ProgressRepository {
  private listeners = new Set<ProgressListener>();
  private status: SyncStatus = "syncing";
  private pending: UserProgress | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  /** Carimbo da última versão que sabemos estar igual na nuvem. */
  private syncedStamp: string | null = null;

  constructor(
    private readonly local: ProgressRepository,
    private readonly remote: ProgressRepository,
    private readonly debounceMs = 1200,
  ) {
    if (typeof window !== "undefined") {
      const flushNow = () => void this.flush();
      window.addEventListener("pagehide", flushNow);
      window.addEventListener("online", flushNow);
      document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && flushNow());
    }
  }

  subscribe(listener: ProgressListener) {
    this.listeners.add(listener);
    listener.onStatus?.(this.status);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setStatus(s: SyncStatus) {
    this.status = s;
    this.listeners.forEach((l) => l.onStatus?.(s));
  }

  async load(): Promise<UserProgress | null> {
    const local = await this.local.load();
    // Aparelho novo: espera um pouco pela nuvem pra não começar do zero.
    if (!local) {
      try {
        const remote = await withTimeout(this.remote.load(), 3500);
        if (remote) {
          await this.local.save(remote);
          this.syncedStamp = progressStamp(remote);
          this.setStatus("synced");
          return remote;
        }
        this.setStatus("synced");
        this.syncedStamp = "";
      } catch {
        this.setStatus("error");
      }
      return null;
    }
    // Já tem dado local: abre na hora e reconcilia em segundo plano.
    void this.reconcile(local);
    return local;
  }

  private async reconcile(local: UserProgress) {
    try {
      const remote = await withTimeout(this.remote.load(), 10000);
      if (remote && progressStamp(remote) > progressStamp(local)) {
        await this.local.save(remote);
        this.syncedStamp = progressStamp(remote);
        this.setStatus("synced");
        this.listeners.forEach((l) => l.onRemoteProgress?.(remote));
      } else if (!remote || progressStamp(local) > progressStamp(remote)) {
        this.queue(local);
      } else {
        this.syncedStamp = progressStamp(local);
        this.setStatus("synced");
      }
    } catch {
      this.setStatus("error");
    }
  }

  async save(progress: UserProgress): Promise<void> {
    await this.local.save(progress);
    if (this.syncedStamp !== null && progressStamp(progress) === this.syncedStamp && !this.pending) return;
    this.queue(progress);
  }

  private queue(progress: UserProgress) {
    this.pending = progress;
    this.setStatus("syncing");
    clearTimeout(this.timer);
    this.timer = setTimeout(() => void this.flush(), this.debounceMs);
  }

  /** Envia já o que estiver pendente (também ao fechar a aba ou voltar a ficar online). */
  async flush(): Promise<void> {
    const p = this.pending;
    if (!p) return;
    this.pending = null;
    clearTimeout(this.timer);
    try {
      await this.remote.save(p);
      this.syncedStamp = progressStamp(p);
      if (!this.pending) this.setStatus("synced");
    } catch {
      this.pending ??= p;
      this.setStatus("error");
    }
  }

  async reset(): Promise<void> {
    this.pending = null;
    clearTimeout(this.timer);
    await this.local.reset();
    try {
      await this.remote.reset();
      this.syncedStamp = "";
      this.setStatus("synced");
    } catch {
      this.setStatus("error");
    }
  }
}
