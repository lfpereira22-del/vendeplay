"use client";

import { motion } from "framer-motion";
import { Crown, Download, Flame, Heart, Infinity as InfinityIcon, Music2, Zap } from "lucide-react";
import { dayKey } from "@/lib/progress/engine";
import { cn } from "@/lib/tones";
import { useInstall } from "@/components/install/InstallProvider";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";
import { useSound } from "@/components/providers/SoundProvider";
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
      className={cn("flex h-9 items-center gap-1 rounded-xl px-2 text-[15px] font-black transition hover:bg-slate-100 active:scale-95 max-[419px]:gap-0.5 max-[419px]:px-1", className)}
    >
      <motion.span key={bumpKey} initial={{ scale: 1 }} animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 0.5 }} className="flex">
        {icon}
      </motion.span>
      {value}
    </button>
  );
}

/** Liga/desliga a música de fundo. Ligada: nota colorida com "equalizador" dançando. */
export function MusicToggle({ className }: { className?: string }) {
  const { music, toggleMusic } = useSound();
  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-label={music ? "Desligar música de fundo" : "Ligar música de fundo"}
      aria-pressed={music}
      title={music ? "Música: ligada" : "Música: desligada"}
      className={cn(
        "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition hover:bg-slate-100 active:scale-95",
        music ? "text-primary" : "text-slate-400",
        className,
      )}
    >
      <Music2 size={20} strokeWidth={2.6} />
      {music ? (
        <span aria-hidden className="absolute bottom-1 right-0.5 flex h-2.5 items-end gap-[1.5px]">
          {[0, 0.25, 0.5].map((d) => (
            <motion.span
              key={d}
              className="w-[2px] rounded-full bg-primary"
              animate={{ height: ["30%", "100%", "45%", "80%", "30%"] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: d, ease: "easeInOut" }}
            />
          ))}
        </span>
      ) : (
        <span aria-hidden className="absolute h-[2.5px] w-6 rotate-45 rounded-full bg-slate-400 ring-2 ring-bg" />
      )}
    </button>
  );
}

/** Atalho para instalar: só aparece no celular quando o app ainda não está instalado. */
function InstallButton() {
  const { openInstall } = useInstall();
  return (
    <motion.button
      type="button"
      onClick={() => openInstall("topo")}
      aria-label="Instalar o app no celular"
      title="Instalar o app"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      className="relative mr-0.5 flex h-9 w-9 shrink-0 max-[419px]:w-8 items-center justify-center rounded-xl border-2 border-b-4 border-primary/25 bg-primary-soft text-primary transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
    >
      <Download size={18} strokeWidth={3} />
      <span aria-hidden className="absolute -right-1 -top-1 flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-bg bg-accent" />
      </span>
    </motion.button>
  );
}

/** Cabeçalho fixo: Instalar (se ainda não instalou), Música, Ofensiva, XP e Vidas. */
export function TopBar({ title }: { title?: string }) {
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  const { available: canInstall } = useInstall();
  if (!progress) return null;
  const activeToday = progress.streak.lastActiveDay === dayKey();
  const pro = progress.pro.active;

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-2 px-4 max-[419px]:px-3">
        {title ? (
          <h1 className="min-w-0 truncate text-xl font-black text-ink max-[379px]:text-lg">{title}</h1>
        ) : (
          // O nome da marca fica sempre; em tela estreita a letra diminui um pouco
          <Logo size={30} className="min-w-0 gap-1.5 max-[419px]:gap-1" textClassName="truncate max-[419px]:text-[17px] max-[349px]:hidden" />
        )}
        <div className="flex shrink-0 items-center gap-0.5">
          {canInstall && <InstallButton />}
          {!pro && (
            <button
              type="button"
              onClick={() => openPaywall()}
              aria-label={`Conhecer o Pro`}
              title="VendePlay Pro"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xp transition hover:bg-xp-soft active:scale-95 max-[419px]:w-8 max-[379px]:hidden"
            >
              <Crown size={22} strokeWidth={2.4} className="fill-xp/30" />
            </button>
          )}
          {/* Em tela estreita a música sai do topo (continua no Perfil) */}
          <MusicToggle className="max-[419px]:hidden" />
          <Stat
            label={`Ofensiva de ${progress.streak.count} ${progress.streak.count === 1 ? "dia" : "dias"}`}
            className={activeToday ? "text-accent" : "text-slate-400"}
            icon={<Flame size={22} strokeWidth={2.4} className={activeToday ? "fill-accent/30" : ""} />}
            value={progress.streak.count}
            bumpKey={progress.streak.count}
          />
          <Stat
            label={`${progress.xp} XP`}
            className="text-xp"
            icon={<Zap size={22} strokeWidth={2.4} className="fill-xp" />}
            value={progress.xp}
            bumpKey={progress.xp}
          />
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
