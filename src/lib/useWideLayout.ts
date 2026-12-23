"use client";

import { useEffect } from "react";

/**
 * Tela que fica mais larga no computador (1280px ou mais): Calculadora,
 * Dicionário e Novidades. No celular nada muda.
 */
export function useWideLayout() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("vp-wide");
    return () => html.classList.remove("vp-wide");
  }, []);
}
