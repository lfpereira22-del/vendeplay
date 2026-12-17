"use client";

import { motion } from "framer-motion";
import { Flame, Heart, Infinity as InfinityIcon, Zap } from "lucide-react";
import { dayKey } from "@/lib/progress/engine";
import { cn } from "@/lib/tones";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";
import { Logo } from "@/components/ui/Logo";

function Stat({
  icon,
  value,
  className,
  label,
  onClick,
  bumpKey,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  className: string;
  label: string;
  onClick?: () => void;
  bumpKey?: string | number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn("flex h-9 items-center gap-1 rounded-xl px-2 text-[15px] font-black transition hover:bg-slate-100 active:scale-95", className)}
    >
      <motion.span key={bumpKey} initial={{ scale: 1 }} animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 0.5 }} className="flex">
        {icon}
      </motion.span>
      {value}
    </button>
  );
}

/** Cabeçalho fixo: Ofensiva, XP e Vidas. */
export function TopBar({ title }: { title?: string }) {
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  if (!progress) return null;
  const activeToday = progress.streak.lastActiveDay === dayKey();
  const pro = progress.pro.active;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4">
        {title ? <h1 className="text-xl font-black text-ink">{title}</h1> : <Logo size={30} />}
        <div className="flex items-center gap-0.5">
          <Stat
            label={`Ofensiva de ${progress.streak.count} ${progress.streak.count === 1 ? "dia" : "dias"}`}
            className={activeToday ? "text-accent" : "text-slate-400"}
            icon={<Flame size={22} strokeWidth={2.4} className={activeToday ? "fill-accent/30" : ""} />}
            value={progress.streak.count}
            bumpKey={progress.streak.count}
          />
          <Stat label={`${progress.xp} XP`} className="text-xp" icon={<Zap size={22} strokeWidth={2.4} className="fill-xp" />} value={progress.xp} bumpKey={progress.xp} />
          <Stat
            label="Vidas"
            className="text-danger"
            icon={<Heart size={22} strokeWidth={2.4} className="fill-danger" />}
            value={pro ? <InfinityIcon size={18} strokeWidth={3} /> : progress.hearts.count}
            onClick={pro ? undefined : () => openPaywall("Vidas ilimitadas: erre à vontade e nunca pare no meio da lição.")}
          />
        </div>
      </div>
    </header>
  );
}
