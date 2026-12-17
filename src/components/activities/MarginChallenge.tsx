"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Minus, Plus, Store, Target } from "lucide-react";
import { useState } from "react";
import type { MarginChallengeCard } from "@/lib/content/types";
import { brl, judgePrice, pct, simulatePrice, type PriceVerdict } from "@/lib/game/pricing";
import { cn } from "@/lib/tones";
import { Button } from "@/components/ui/Button";
import { ProductPhoto } from "@/components/visuals/ProductArt";
import { ActivityLayout, Kicker, Prompt, type ActivityProps } from "./shared";

const VERDICT: Record<PriceVerdict, { label: string; cls: string }> = {
  loss: { label: "Prejuízo!", cls: "bg-danger text-white" },
  low: { label: "Margem baixa", cls: "bg-xp text-white" },
  ok: { label: "Lucro saudável", cls: "bg-success text-white" },
  expensive: { label: "Mais caro que o concorrente", cls: "bg-slate-700 text-white" },
};

export function MarginChallenge({ card, onResult, locked }: ActivityProps<MarginChallengeCard>) {
  const { params, mode } = card;
  const [price, setPrice] = useState<number | null>(mode.kind === "slider" ? mode.start : null);
  const [checked, setChecked] = useState(false);

  const sim = price !== null ? simulatePrice(price, params) : null;
  const verdict = sim ? judgePrice(sim, card.targetMarginPct, card.competitorPrice) : null;

  const fees = [
    { label: "Custo", value: brl(params.productCost), show: true },
    { label: "Comissão", value: `${params.commissionPct}%`, show: params.commissionPct > 0 },
    { label: "Taxa fixa", value: brl(params.fixedFee), show: params.fixedFee > 0 },
    { label: "Imposto", value: `${params.taxPct}%`, show: params.taxPct > 0 },
    { label: "Frete", value: brl(params.shipping), show: params.shipping > 0 },
    { label: "Embalagem", value: brl(params.packaging ?? 0), show: (params.packaging ?? 0) > 0 },
  ].filter((f) => f.show);

  const check = () => {
    if (!sim || !verdict) return;
    setChecked(true);
    const correct = verdict === "ok";
    const detail =
      verdict === "expensive"
        ? `A ${brl(sim.price)} você fica mais caro que o concorrente (${brl(card.competitorPrice!)}).`
        : `A ${brl(sim.price)}: lucro de ${brl(sim.profit)} (${pct(sim.margin, 1)} de margem).`;
    onResult({
      correct,
      explanation: `${correct ? card.explanation.correct : card.explanation.wrong}`,
      answer: correct ? undefined : detail,
    });
  };

  const nudge = (dir: 1 | -1) => {
    if (mode.kind !== "slider" || price === null) return;
    setPrice(Math.min(mode.max, Math.max(mode.min, +(price + dir * mode.step).toFixed(2))));
  };

  // Segmentos da barra
  const segs = sim
    ? [
        { key: "Produto", v: sim.productCost + sim.packaging, cls: "bg-slate-400" },
        { key: "Taxas", v: sim.commission + sim.fixedFee + sim.tax, cls: "bg-accent" },
        { key: "Frete", v: sim.shipping, cls: "bg-sky-500" },
      ].filter((s) => s.v > 0)
    : [];
  const base = sim ? Math.max(sim.price, sim.totalCosts) : 1;

  return (
    <ActivityLayout
      footer={
        <Button full disabled={price === null || checked || locked} onClick={check}>
          Verificar preço
        </Button>
      }
    >
      <Prompt kicker={<Kicker icon={<Calculator size={12} strokeWidth={3} />} label="Desafio de margem" className="bg-xp-soft text-xp-dark" />}>
        {card.question}
      </Prompt>

      {/* Produto + custos */}
      <div className="flex gap-3 rounded-3xl border border-line bg-white p-3">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-line">
          <ProductPhoto kind={card.product.art} photo="clean" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-extrabold text-ink">{card.product.name}</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {fees.map((f) => (
              <span key={f.label} className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                {f.label} <span className="text-ink">{f.value}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex gap-2">
        <span className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary-soft px-2 py-2 text-xs font-extrabold text-primary">
          <Target size={14} strokeWidth={2.6} /> Meta: {card.targetMarginPct}% de margem
        </span>
        {card.competitorPrice && (
          <span className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-100 px-2 py-2 text-xs font-extrabold text-slate-600">
            <Store size={14} strokeWidth={2.6} /> Rival: {brl(card.competitorPrice)}
          </span>
        )}
      </div>

      {/* Painel do simulador */}
      <div className="mt-4 rounded-3xl border border-line bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-muted">Seu preço</span>
          <AnimatePresence mode="popLayout">
            {checked && verdict && (
              <motion.span
                key={verdict}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                className={cn("rounded-full px-2.5 py-1 text-[11px] font-black", VERDICT[verdict].cls)}
              >
                {VERDICT[verdict].label}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-1 flex items-end justify-between">
          <motion.p key={price ?? "x"} initial={{ y: -4, opacity: 0.6 }} animate={{ y: 0, opacity: 1 }} className="text-4xl font-black tracking-tight text-ink">
            {price !== null ? brl(price) : "R$ —"}
          </motion.p>
          {sim && (
            <p className={cn("text-right text-sm font-extrabold", sim.profit >= 0 ? "text-success" : "text-danger")}>
              {sim.profit >= 0 ? "+" : ""}
              {brl(sim.profit)}
              <span className="block text-xs text-muted">margem {pct(sim.margin, 1)}</span>
            </p>
          )}
        </div>

        {/* Barra empilhada: pra onde vai cada real */}
        <div className="mt-3 flex h-5 w-full overflow-hidden rounded-full bg-line">
          {segs.map((s) => (
            <motion.div key={s.key} className={s.cls} animate={{ width: `${(s.v / base) * 100}%` }} transition={{ type: "spring", stiffness: 200, damping: 26 }} />
          ))}
          {sim && (
            <motion.div
              className={sim.profit >= 0 ? "bg-success" : "bg-danger bg-[repeating-linear-gradient(45deg,transparent_0_6px,rgb(255_255_255/0.35)_6px_12px)]"}
              animate={{ width: `${(Math.abs(sim.profit) / base) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
            />
          )}
        </div>
        {sim && (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-bold text-slate-500">
            {segs.map((s) => (
              <span key={s.key} className="flex items-center gap-1">
                <span className={cn("h-2 w-2 rounded-full", s.cls)} />
                {s.key} {brl(s.v)}
              </span>
            ))}
            <span className="flex items-center gap-1">
              <span className={cn("h-2 w-2 rounded-full", sim.profit >= 0 ? "bg-success" : "bg-danger")} />
              {sim.profit >= 0 ? "Lucro" : "Prejuízo"} {brl(Math.abs(sim.profit))}
            </span>
          </div>
        )}

        {mode.kind === "slider" && price !== null && (
          <div className="mt-4 flex items-center gap-2">
            <button type="button" aria-label="Diminuir" disabled={checked} onClick={() => nudge(-1)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-b-4 border-line bg-white text-ink active:translate-y-0.5 active:border-b-2">
              <Minus size={18} strokeWidth={3} />
            </button>
            <input
              type="range"
              className="vp-range"
              min={mode.min}
              max={mode.max}
              step={mode.step}
              value={price}
              disabled={checked}
              aria-label="Preço de venda"
              onChange={(e) => setPrice(Number(e.target.value))}
              style={{ ["--fill" as string]: `${((price - mode.min) / (mode.max - mode.min)) * 100}%` }}
            />
            <button type="button" aria-label="Aumentar" disabled={checked} onClick={() => nudge(1)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-b-4 border-line bg-white text-ink active:translate-y-0.5 active:border-b-2">
              <Plus size={18} strokeWidth={3} />
            </button>
          </div>
        )}
      </div>

      {mode.kind === "choice" && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          {mode.prices.map((p) => {
            const sel = price === p;
            const r = simulatePrice(p, params);
            const v = judgePrice(r, card.targetMarginPct, card.competitorPrice);
            const ok = checked && v === "ok";
            const bad = checked && sel && v !== "ok";
            return (
              <button
                key={p}
                type="button"
                disabled={checked}
                onClick={() => setPrice(p)}
                className={cn(
                  "rounded-2xl border-2 border-b-4 bg-white py-4 text-xl font-black transition-[transform,border-width] duration-75",
                  !checked && "active:translate-y-1 active:border-b-2",
                  !checked && (sel ? "border-primary bg-primary-soft text-primary-dark" : "border-line text-ink"),
                  ok && "border-success bg-success-soft text-success-dark",
                  bad && "border-danger bg-danger-soft text-danger-dark",
                  checked && !ok && !bad && "border-line text-slate-400",
                )}
              >
                {brl(p)}
              </button>
            );
          })}
        </div>
      )}
    </ActivityLayout>
  );
}
