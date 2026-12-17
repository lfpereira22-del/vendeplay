"use client";
/**
 * Mini-roteador em memória usado SÓ no preview de página única
 * (scripts/build-preview.mjs). Substitui next/link e next/navigation.
 */
import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface Nav {
  path: string;
  push: (p: string) => void;
  replace: (p: string) => void;
  back: () => void;
}

export const NavCtx = createContext<Nav | null>(null);

export function MemoryRouter({ initial = "/", children }: { initial?: string; children: React.ReactNode }) {
  const [stack, setStack] = useState<string[]>([initial]);
  const go = useCallback((p: string, mode: "push" | "replace") => {
    setStack((s) => (mode === "push" ? [...s, p] : [...s.slice(0, -1), p]));
    if (typeof window !== "undefined") window.scrollTo(0, 0);
  }, []);
  const value = useMemo<Nav>(
    () => ({
      path: stack[stack.length - 1],
      push: (p) => go(p, "push"),
      replace: (p) => go(p, "replace"),
      back: () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)),
    }),
    [stack, go],
  );
  return <NavCtx.Provider value={value}>{children}</NavCtx.Provider>;
}

export function useNav(): Nav {
  const n = useContext(NavCtx);
  if (!n) throw new Error("MemoryRouter ausente");
  return n;
}
