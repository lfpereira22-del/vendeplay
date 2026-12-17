import type { ProgressRepository } from "./repository";
import type { UserProgress } from "./types";

const KEY = "vendeplay:progress:v1";

export class LocalStorageProgressRepository implements ProgressRepository {
  constructor(private readonly key: string = KEY) {}

  async load(): Promise<UserProgress | null> {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(this.key);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as UserProgress;
      return parsed?.version === 1 ? parsed : null;
    } catch {
      return null;
    }
  }

  async save(progress: UserProgress): Promise<void> {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(this.key, JSON.stringify(progress));
    } catch {
      /* storage cheio / modo privado: segue em memória */
    }
  }

  async reset(): Promise<void> {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(this.key);
    } catch {
      /* sem storage: nada a apagar */
    }
  }
}
