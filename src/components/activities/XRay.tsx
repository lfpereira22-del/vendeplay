"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, ScanSearch, ShieldAlert, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { XRayCard, XRayZone } from "@/lib/content/types";
import { getIcon } from "@/lib/icons";
import { playSfx } from "@/lib/sound";
import { cn } from "@/lib/tones";
import { Button } from "@/components/ui/Button";
import { RichText } from "@/components/ui/RichText";
import { ActivityLayout, Kicker, Prompt, type ActivityProps } from "./shared";

/** Pontos de reputação perdidos no Chefão a cada item certo marcado como erro. */
const BOSS_WRONG_TAP = 10;

type ZoneState = "idle" | "found" | "miss";

const FRAME: Record<XRayCard["scenario"], { kicker: string; frame: string; head: string; zone: string; value: string }> = {
  listing: {
    kicker: "Anúncio",
    frame: "rounded-3xl border-2 border-line bg-white",
    head: "border-b border-line bg-slate-50",
    zone: "bg-white",
    value: "font-bold text-ink",
  },
  statement: {
    kicker: "Extrato",
    frame: "rounded-2xl border-2 border-line bg-[#FFFEF7] shadow-[0_3px_0_var(--vp-line)]",
    head: "border-b-2 border-dashed border-line",
    zone: "bg-transparent",
    value: "font-mono font-bold tabular-nums text-ink",
  },
  shipping: {
    kicker: "Envio",
    frame: "rounded-3xl border-2 border-[#D6B98C] bg-[#F3E4C8]",
    head: "border-b border-[#D6B98C] bg-[#EAD5AF]",
    zone: "bg-[#FBF3E4]",
    value: "font-bold text-[#5B4022]",
  },
  dashboard: {
    kicker: "Painel",
    frame: "rounded-3xl border-2 border-slate-700 bg-slate-800",
    head: "border-b border-slate-700",
    zone: "bg-slate-700/60",
    value: "font-black text-white",
  },
};

export function XRay({ card, onResult, locked, sharedReputation }: ActivityProps<XRayCard>) {
  const required = card.requiredErrors ?? card.zones.filter((z) => z.isError).length;
  const [states, setStates] = useState<Record<string, ZoneState>>({});
  const [last, setLast] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const found = card.zones.filter((z) => z.isError && states[z.id] === "found").length;
  const misses = card.zones.filter((z) => states[z.id] === "miss").length;
  const complete = found >= required;
  const f = FRAME[card.scenario];
  const dark = card.scenario === "dashboard";

  const tap = (z: XRayZone) => {
    if (states[z.id] || complete || locked || checked) return;
    setStates((s) => ({ ...s, [z.id]: z.isError ? "found" : "miss" }));
    setLast(z.id);
    playSfx(z.isError ? "correct" : "wrong");
    try {
      navigator.vibrate?.(z.isError ? 18 : [35, 50, 35]);
    } catch {}
  };

  const finish = () => {
    if (!complete || checked) return;
    setChecked(true);
    const correct = misses === 0;
    onResult({
      correct,
      explanation: correct ? card.explanation.correct : card.explanation.wrong,
      answer: correct ? undefined : `${misses} ${misses === 1 ? "ponto certo foi marcado" : "pontos certos foram marcados"} como erro`,
      answerLabel: "No caminho",
      reputationDelta: sharedReputation && !correct ? -BOSS_WRONG_TAP * misses : undefined,
    });
  };

  const penalty = useMemo(() => {
    if (!misses) return null;
    return sharedReputation ? `−${BOSS_WRONG_TAP * misses} reputação` : "−1 vida";
  }, [misses, sharedReputation]);

  return (
    <ActivityLayout
      footer={
        <Button full variant={complete ? "success" : "primary"} disabled={!complete || checked || locked} onClick={finish}>
          {complete ? "Concluir Raio-X" : `Ache ${required - found === 1 ? "mais 1 erro" : `mais ${required - found} erros`}`}
        </Button>
      }
    >
      <Prompt kicker={<Kicker icon={<ScanSearch size={12} strokeWidth={3} />} label={`Raio-X · ${f.kicker}`} />}>{card.prompt}</Prompt>

      {/* Contador */}
      <div className="mb-3 flex items-center gap-2" aria-live="polite">
        <span className="text-sm font-extrabold text-muted">
          Erros encontrados:{" "}
          <span className={cn("font-black", complete ? "text-success" : "text-ink")}>
            {found} / {required}
          </span>
        </span>
        <span className="flex gap-1" aria-hidden>
          {Array.from({ length: required }, (_, i) => (
            <motion.span
              key={i}
              animate={i < found ? { scale: [1, 1.35, 1] } : {}}
              className={cn(
                "flex h-5 w-5 items-center justify-center rounded-full border-2",
                i < found ? "border-success bg-success text-white" : "border-line bg-white",
              )}
            >
              {i < found && <Check size={12} strokeWidth={4} />}
            </motion.span>
          ))}
        </span>
        <AnimatePresence>
          {penalty && (
            <motion.span
              key={penalty}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="ml-auto flex items-center gap-1 rounded-full bg-danger-soft px-2 py-0.5 text-[11px] font-black text-danger-dark"
            >
              {sharedReputation ? <ShieldAlert size={12} strokeWidth={3} /> : <Heart size={12} strokeWidth={3} className="fill-danger text-danger" />}
              {penalty}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Artefato simulado */}
      <div className={cn("overflow-hidden", f.frame)}>
        <div className={cn("px-4 py-3", f.head)}>
          {card.headerNote && (
            <p className={cn("text-[11px] font-extrabold uppercase tracking-wider", dark ? "text-slate-400" : "text-muted")}>{card.headerNote}</p>
          )}
          <p className={cn("font-black leading-tight", dark ? "text-white" : "text-ink")}>{card.headerTitle}</p>
        </div>
        <div className={cn("p-2.5", card.scenario === "dashboard" ? "grid grid-cols-2 gap-2" : "space-y-2")}>
          {card.zones.map((z, i) => (
            <Zone
              key={z.id}
              zone={z}
              index={i}
              state={states[z.id] ?? "idle"}
              open={last === z.id}
              onTap={() => tap(z)}
              onToggle={() => setLast((l) => (l === z.id ? null : z.id))}
              disabled={complete || locked || checked}
              f={f}
              dark={dark}
              wide={card.scenario === "dashboard" && !!z.value && z.value.length > 26}
            />
          ))}
        </div>
      </div>
      <p className="mt-3 text-center text-xs font-bold text-muted">Toque em cada ponto que você acha que está errado.</p>
    </ActivityLayout>
  );
}

function Zone({
  zone,
  index,
  state,
  open,
  onTap,
  onToggle,
  disabled,
  f,
  dark,
  wide,
}: {
  zone: XRayZone;
  index: number;
  state: ZoneState;
  open: boolean;
  onTap: () => void;
  onToggle: () => void;
  disabled: boolean;
  f: (typeof FRAME)[XRayCard["scenario"]];
  dark: boolean;
  wide: boolean;
}) {
  const Icon = zone.icon ? getIcon(zone.icon) : null;
  const tapped = state !== "idle";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={state === "miss" ? { opacity: 1, y: 0, x: [0, -6, 6, -4, 4, 0] } : { opacity: 1, y: 0 }}
      transition={{ delay: state === "idle" ? 0.04 * index : 0, duration: 0.4 }}
      className={cn(wide && "col-span-2")}
    >
      <button
        type="button"
        onClick={tapped ? onToggle : onTap}
        disabled={!tapped && disabled}
        aria-pressed={tapped}
        aria-label={`${zone.label}${zone.value ? `: ${zone.value}` : ""}`}
        className={cn(
          "relative block w-full rounded-xl border-2 px-3 py-2.5 text-left transition-colors",
          f.zone,
          state === "idle" && (dark ? "border-slate-600 hover:border-primary" : "border-dashed border-line hover:border-primary/60"),
          state === "found" && "border-success bg-success-soft",
          state === "miss" && "border-accent bg-accent-soft",
        )}
      >
        <span className="flex items-start gap-2">
          {Icon && <Icon size={16} className={cn("mt-0.5 shrink-0", state === "idle" ? (dark ? "text-slate-400" : "text-muted") : "text-ink/60")} />}
          <span className="min-w-0 flex-1">
            <span
              className={cn(
                "block text-[10.5px] font-extrabold uppercase tracking-wider",
                state === "found" ? "text-success-dark" : state === "miss" ? "text-accent-dark" : dark ? "text-slate-400" : "text-muted",
              )}
            >
              {zone.label}
            </span>
            {zone.value && <span className={cn("mt-0.5 block text-[14.5px] leading-snug", tapped ? "font-bold text-ink" : f.value)}>{zone.value}</span>}
          </span>
          {tapped && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white", state === "found" ? "bg-success" : "bg-accent")}
            >
              {state === "found" ? <Check size={14} strokeWidth={4} /> : <X size={14} strokeWidth={4} />}
            </motion.span>
          )}
        </span>
        <AnimatePresence initial={false}>
          {tapped && open && (
            <motion.span
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="block overflow-hidden"
            >
              <span
                className={cn(
                  "mt-2 block border-t pt-2 text-[13.5px] font-semibold leading-snug",
                  state === "found" ? "border-success/30 text-success-dark" : "border-accent/30 text-accent-dark",
                )}
              >
                {/* O texto já abre com "Erro 1!" ou parecido? Então não repete o prefixo. */}
                {!/^[^.!?]{1,24}!/.test(zone.feedback) && <span className="font-black">{state === "found" ? "Erro achado! " : "Esse está certo. "}</span>}
                <RichText text={zone.feedback} />
              </span>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
}
