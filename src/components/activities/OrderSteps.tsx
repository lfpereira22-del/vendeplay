"use client";

import { LayoutGroup, motion } from "framer-motion";
import { Layers, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import type { OrderStepsCard } from "@/lib/content/types";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/tones";
import { Button } from "@/components/ui/Button";
import { ActivityLayout, Kicker, KickerIcon, Prompt, seededShuffle, type ActivityProps } from "./shared";

export function OrderSteps({ card, onResult, locked }: ActivityProps<OrderStepsCard>) {
  const shuffled = useMemo(() => seededShuffle(card.steps, card.id), [card]);
  const [placed, setPlaced] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const byId = (id: string) => card.steps.find((s) => s.id === id)!;
  const pool = shuffled.filter((s) => !placed.includes(s.id));
  const complete = placed.length === card.steps.length;

  const toggle = (id: string) => {
    if (checked) return;
    setPlaced((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  };

  const check = () => {
    setChecked(true);
    const correct = placed.every((id, i) => card.steps[i].id === id);
    onResult({
      correct,
      explanation: correct ? card.explanation.correct : card.explanation.wrong,
      answer: card.livePreview
        ? card.steps.map((s) => s.text).join(card.livePreview.joiner)
        : card.steps.map((s, i) => `${i + 1}. ${s.text}`).join("  "),
    });
  };

  const block = (id: string, inSlot: number | null) => {
    const s = byId(id);
    const Icon = s.icon ? getIcon(s.icon) : null;
    const ok = checked && inSlot !== null && card.steps[inSlot].id === id;
    const bad = checked && inSlot !== null && !ok;
    return (
      <motion.button
        layoutId={`step-${card.id}-${id}`}
        layout
        type="button"
        key={id}
        onClick={() => toggle(id)}
        disabled={checked}
        transition={{ type: "spring", stiffness: 500, damping: 36 }}
        className={cn(
          "flex w-full items-center gap-2.5 rounded-2xl border-2 border-b-4 bg-white px-3.5 py-3 text-left text-[15px] font-bold text-ink",
          "transition-[border-width,transform] duration-75",
          !checked && "active:translate-y-1 active:border-b-2",
          inSlot === null ? "border-line" : "border-primary/40",
          ok && "border-success bg-success-soft text-success-dark",
          bad && "border-danger bg-danger-soft text-danger-dark",
        )}
      >
        {Icon && <Icon size={18} className={cn("shrink-0", ok ? "text-success" : bad ? "text-danger" : "text-primary")} strokeWidth={2.4} />}
        <span className="leading-snug">{s.text}</span>
      </motion.button>
    );
  };

  return (
    <ActivityLayout
      footer={
        <div className="flex gap-3">
          <Button variant="white" className="!px-4" aria-label="Limpar" disabled={placed.length === 0 || checked} onClick={() => setPlaced([])}>
            <RotateCcw size={20} />
          </Button>
          <Button className="flex-1" disabled={!complete || checked || locked} onClick={check}>
            Verificar
          </Button>
        </div>
      }
    >
      <Prompt kicker={<Kicker icon={<KickerIcon icon={card.icon} fallback={Layers} />} label="Monte a ordem" className="bg-success-soft text-success-dark" />}>
        {card.instruction}
      </Prompt>

      {card.livePreview && (
        <div className="mb-4 rounded-2xl border border-line bg-white p-3.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-muted">{card.livePreview.label}</p>
          <p className="mt-1 min-h-[28px] text-lg font-extrabold leading-snug text-ink">
            {placed.map((id) => byId(id).text).join(card.livePreview.joiner)}
            {!checked && <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-1 animate-pulse bg-primary" />}
          </p>
        </div>
      )}

      <LayoutGroup id={card.id}>
        <ol className="space-y-2.5">
          {card.steps.map((_, i) => (
            <li key={i} className="flex items-center gap-3">
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black",
                  placed[i] ? "bg-primary text-white" : "bg-slate-200 text-slate-500",
                )}
              >
                {i + 1}
              </span>
              <div className="min-h-[56px] flex-1">
                {placed[i] ? (
                  block(placed[i], i)
                ) : (
                  <div className="h-[56px] rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60" />
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-6">
          <p className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-muted">
            {pool.length ? "Toque pra encaixar" : checked ? "" : "Toque num bloco pra tirar"}
          </p>
          <div className="space-y-2.5">{pool.map((s) => block(s.id, null))}</div>
        </div>
      </LayoutGroup>
    </ActivityLayout>
  );
}
