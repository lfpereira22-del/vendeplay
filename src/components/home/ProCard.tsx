"use client";

import { motion } from "framer-motion";
import { ChevronRight, Crown } from "lucide-react";
import { useEffect } from "react";
import { appConfig } from "@/config/app.config";
import { takeProMoment } from "@/lib/proMoments";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";

const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const FROM = Math.min(...appConfig.pro.plans.map((p) => p.monthly));

const MOMENT_TEXT = {
  boss: "Chefão vencido! 🏆 Quer ir mais longe? Com o Pro é tudo liberado e sem limite de vidas.",
  lessons: "Você tá pegando o ritmo! 🚀 Com o Pro é tudo liberado e sem limite de vidas.",
} as const;

/**
 * Cartão discreto do Pro na Trilha. Também abre a tela do Pro sozinho nos
 * "momentos do Pro" (Chefão vencido ou 3ª aula em diante; no máximo 1x a cada 3 dias).
 */
export function ProCard() {
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  const isPro = !!progress?.pro.active;
  const ready = !!progress;

  useEffect(() => {
    if (!ready) return;
    const kind = takeProMoment(isPro);
    if (!kind) return;
    // Deixa a Trilha aparecer antes de abrir
    const t = setTimeout(() => openPaywall(MOMENT_TEXT[kind]), 900);
    return () => clearTimeout(t);
  }, [ready, isPro, openPaywall]);

  if (!progress || isPro) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mx-4 mt-3">
      <button
        type="button"
        onClick={() => openPaywall()}
        className="flex w-full items-center gap-3 rounded-3xl border-2 border-b-4 border-xp/30 bg-xp-soft p-3 text-left transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-xp text-white shadow-[0_3px_0_var(--vp-xp-dark)]">
          <Crown size={20} strokeWidth={2.6} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-black text-ink">Conheça o {appConfig.name} Pro</span>
          <span className="block text-xs font-bold leading-snug text-muted">
            Tudo liberado e vidas sem limite · a partir de <span className="whitespace-nowrap text-xp-dark">{brl(FROM)}/mês</span>
          </span>
        </span>
        <ChevronRight size={22} strokeWidth={3} className="shrink-0 text-xp-dark" />
      </button>
    </motion.div>
  );
}
