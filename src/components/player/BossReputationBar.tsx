"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Crown, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/tones";

/** HUD do Chefão: uma reputação só, somando todas as decisões da lição. */
export function BossReputationBar({
  title,
  reputation,
  pass,
  delta,
}: {
  title: string;
  reputation: number;
  pass: number;
  delta: { v: number; key: number } | null;
}) {
  const ok = reputation >= pass;
  const mid = reputation >= pass - 30;
  const bar = ok ? "bg-success" : mid ? "bg-xp" : "bg-danger";
  const text = ok ? "text-success" : mid ? "text-xp-dark" : "text-danger";

  return (
    <div className="mx-5 mb-2 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_0_var(--vp-line)]">
      <div className="flex items-center gap-2 bg-gradient-to-r from-accent-dark to-danger-dark px-3 py-1.5 text-[11px] font-black uppercase tracking-wider text-white">
        <Crown size={13} strokeWidth={2.8} />
        <span className="truncate">Chefão · {title}</span>
      </div>
      <div className="px-3 pb-2.5 pt-2">
        <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
          <span className="flex items-center gap-1 text-slate-600">
            <ShieldCheck size={14} className={text} strokeWidth={2.6} /> Reputação da loja
          </span>
          <span className="relative flex items-center gap-1.5">
            <span className="text-[10.5px] font-bold text-muted">mín. {pass}%</span>
            <motion.span key={reputation} initial={{ scale: 1.35 }} animate={{ scale: 1 }} className={cn("tabular-nums", text)}>
              {reputation}%
            </motion.span>
            <AnimatePresence>
              {delta && (
                <motion.span
                  key={delta.key}
                  initial={{ opacity: 0, y: 6, scale: 0.6 }}
                  animate={{ opacity: [0, 1, 1, 0], y: -20, scale: 1 }}
                  transition={{ duration: 1.4 }}
                  className={cn("absolute -right-1 -top-1 rounded-full px-1.5 text-[11px] font-black text-white", delta.v >= 0 ? "bg-success" : "bg-danger")}
                >
                  {delta.v > 0 ? `+${delta.v}` : delta.v}
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </div>
        <div className="relative h-3 overflow-hidden rounded-full bg-line">
          <motion.div
            className={cn("h-full rounded-full", bar)}
            initial={false}
            animate={{ width: `${reputation}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          />
          <span className="absolute inset-y-0 w-0.5 bg-ink/40" style={{ left: `${pass}%` }} />
        </div>
      </div>
    </div>
  );
}
