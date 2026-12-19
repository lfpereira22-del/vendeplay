"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { Card } from "@/lib/content/types";
import { getIcon, type IconKey } from "@/lib/icons";
import { cn } from "@/lib/tones";

export interface ActivityResult {
  correct: boolean;
  explanation: string;
  /** Mostrado no feedback quando erra: "Resposta certa: ..." */
  answer?: string;
  /** Rótulo do `answer` no feedback. Padrão: "Resposta certa". */
  answerLabel?: string;
  /** Dica extra do card (Explanation.tip), mostrada num quadro à parte. */
  tip?: string;
  /** Selo do card (Explanation.callout), mostrado no feedback. */
  callout?: import("@/lib/content/types").Callout;
  /** true = continua no mesmo card (rodadas do Chefão). */
  stay?: boolean;
  /** Preenchido na última rodada do Chefão. */
  boss?: { reputation: number; passed: boolean };
  /** Impacto próprio na reputação (opções do boss_chat). Sem ele, o Chefão usa o padrão da lição. */
  reputationDelta?: number;
}

export interface ActivityProps<C extends Card> {
  card: C;
  /** Atividade avaliada → abre o feedback em bottom sheet. */
  onResult: (r: ActivityResult) => void;
  /** Card sem avaliação (chat_pill) → segue direto. */
  onContinue: () => void;
  /** true enquanto o feedback está aberto. */
  locked: boolean;
  /** Incrementado quando o usuário toca "Continuar" num resultado `stay`. */
  resumeKey: number;
  /** true no Chefão: a reputação é exibida pelo player, não pelo card. */
  sharedReputation?: boolean;
}

export type OptionState = "idle" | "selected" | "correct" | "wrong" | "dim";

const OPTION_STYLES: Record<OptionState, string> = {
  idle: "border-line bg-white text-ink hover:bg-slate-50",
  selected: "border-primary bg-primary-soft text-primary-dark",
  correct: "border-success bg-success-soft text-success-dark",
  wrong: "border-danger bg-danger-soft text-danger-dark",
  dim: "border-line bg-white text-slate-400 opacity-70",
};

/** Opção de resposta tátil (borda inferior 3D + afundar no clique). */
export function OptionButton({
  state,
  onClick,
  disabled,
  children,
  className,
  badge,
}: {
  state: OptionState;
  onClick?: () => void;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
  badge?: React.ReactNode;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      animate={state === "wrong" ? { x: [0, -8, 8, -6, 6, -2, 0] } : state === "correct" ? { scale: [1, 1.03, 1] } : { x: 0 }}
      transition={{ duration: 0.45 }}
      className={cn(
        "flex w-full items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left font-bold",
        "transition-[transform,border-width,background-color,color] duration-75",
        !disabled && "active:translate-y-1 active:border-b-2",
        OPTION_STYLES[state],
        className,
      )}
    >
      {badge}
      <span className="flex-1 leading-snug">{children}</span>
    </motion.button>
  );
}

export function LetterBadge({ letter, state }: { letter: string; state: OptionState }) {
  return (
    <span
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 text-sm font-black",
        state === "selected" && "border-primary bg-primary text-white",
        state === "correct" && "border-success bg-success text-white",
        state === "wrong" && "border-danger bg-danger text-white",
        (state === "idle" || state === "dim") && "border-line text-muted",
      )}
    >
      {letter}
    </span>
  );
}

/** Área rolável + rodapé fixo com o botão de ação. */
export function ActivityLayout({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-2">{children}</div>
      <div className="border-t border-line bg-bg/90 px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-4 backdrop-blur">{footer}</div>
    </div>
  );
}

export function Prompt({ children, kicker }: { children: React.ReactNode; kicker?: React.ReactNode }) {
  return (
    <div className="mb-5">
      {kicker && <div className="mb-2">{kicker}</div>}
      <h2 className="text-[21px] font-extrabold leading-tight text-ink">{children}</h2>
    </div>
  );
}

export function Kicker({ icon, label, className }: { icon: React.ReactNode; label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-primary",
        className,
      )}
    >
      {icon}
      {label}
    </span>
  );
}

/** Ícone do card (definido no conteúdo) ou o padrão do tipo de atividade. */
export function KickerIcon({ icon, fallback: Fallback }: { icon?: IconKey; fallback: LucideIcon }) {
  const Icon = icon ? getIcon(icon) : Fallback;
  return <Icon size={12} strokeWidth={3} />;
}

/** Embaralha de forma determinística (seed = id do card), garantindo ordem diferente da original. */
export function seededShuffle<T>(arr: T[], seed: string): T[] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  const rnd = () => {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    return h / 0x7fffffff;
  };
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.length > 1 && out.every((x, i) => x === arr[i])) out.push(out.shift()!);
  return out;
}
