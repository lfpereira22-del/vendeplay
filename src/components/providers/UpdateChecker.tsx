"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { appConfig } from "@/config/app.config";

const CHECK_EVERY_MS = 5 * 60 * 1000;
/** Telas onde recarregar faria a pessoa perder o que está fazendo: espera ela sair. */
const BUSY = /^\/(licao|onboarding)(\/|$)/;

let lastCheck = 0;
let outdated = false;

async function check(force = false) {
  if (!force && Date.now() - lastCheck < CHECK_EVERY_MS) return;
  lastCheck = Date.now();
  try {
    const res = await fetch("/version.json", { cache: "no-store" });
    if (!res.ok) return;
    const { version } = (await res.json()) as { version?: string };
    outdated = !!version && version !== appConfig.release.version;
    if (outdated) reloadIfIdle(version!);
  } catch {
    // sem internet: tenta na próxima vez
  }
}

function reloadIfIdle(version: string) {
  if (BUSY.test(window.location.pathname)) return;
  try {
    // Só uma vez por versão, para nunca entrar em ciclo de recarregar
    if (sessionStorage.getItem("vp:reloaded-for") === version) return;
    sessionStorage.setItem("vp:reloaded-for", version);
  } catch {}
  window.location.reload();
}

/** Garante que ninguém fique preso numa versão antiga do app. */
export function UpdateChecker() {
  const pathname = usePathname();

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    void check(true);
    const onVisible = () => {
      if (document.visibilityState === "visible") void check();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("pageshow", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("pageshow", onVisible);
    };
  }, []);

  // Ao trocar de tela (saindo de uma lição, por exemplo), confere de novo
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (outdated) void check(true);
    else void check();
  }, [pathname]);

  return null;
}
