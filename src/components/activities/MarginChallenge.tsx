"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Minus, Plus, Store, Target } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { MarginChallengeCard, PriceOption } from "@/lib/content/types";
import { brl, judgePrice, pct, simulatePrice, type PriceVerdict } from "@/lib/game/pricing";
import { cn } from "@/lib/tones";
import { Button } from "@/components/ui/Button";
import { ProductPhoto } from "@/components/visuals/ProductArt";
import { preloadArt, useImageState } from "@/components/ui/ArtImage";
import { SQUARE_WIDTHS, webpSrcSet } from "@/lib/images";
import { ActivityLayout, Kicker, KickerIcon, Prompt, type ActivityProps } from "./shared";

const VERDICT: Record<PriceVerdict, { label: string; cls: string }> = {
  loss: { label: "Prejuízo!", cls: "bg-danger-dark text-white" },
  low: { label: "Margem baixa", cls: "bg-xp text-amber-950" },
  ok: { label: "Lucro saudável", cls: "bg-success-dark text-white" },
  expensive: { label: "Mais caro que o concorrente", cls: "bg-slate-700 text-white" },
};

const unitsOf = (o?: PriceOption) => Math.max(1, o?.units ?? 1);

export function MarginChallenge({ card, onResult, locked }: ActivityProps<MarginChallengeCard>) {
  const { params, mode } = card;
  const [sliderPrice, setSliderPrice] = useState(mode.kind === "slider" ? mode.start : 0);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Escolheu uma opção → mostra o painel com a barra animando
  useEffect(() => {
    if (choice !== null) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [choice]);

  const options = mode.kind === "choice" ? mode.options : [];
  const picked = mode.kind === "choice" ? (choice !== null ? options[choice] : null) : { price: sliderPrice };
  const units = unitsOf(picked ?? undefined);
  const hasKits = options.some((o) => unitsOf(o) > 1);
  const labeled = options.some((o) => o.label);

  const sim = picked ? simulatePrice(picked.price, params, units) : null;
  const verdict = sim ? judgePrice(sim, card.targetMarginPct, card.competitorPrice) : null;

  const fees = [
    { label: hasKits ? "Custo/un." : "Custo", value: brl(params.productCost), show: true },
    { label: "Comissão", value: `${params.commissionPct}%`, show: params.commissionPct > 0 },
    { label: hasKits ? "Taxa fixa/pedido" : "Taxa fixa", value: brl(params.fixedFee), show: params.fixedFee > 0 },
    { label: "Imposto", value: `${params.taxPct}%`, show: params.taxPct > 0 },
    { label: "Anúncio (ACOS)", value: `${params.adsPct ?? 0}%`, show: (params.adsPct ?? 0) > 0 },
    { label: "Frete", value: brl(params.shipping), show: params.shipping > 0 },
    { label: "Embalagem", value: brl(params.packaging ?? 0), show: (params.packaging ?? 0) > 0 },
  ].filter((f) => f.show);

  const check = () => {
    if (!sim || !verdict) return;
    setChecked(true);
    const correct = verdict === "ok";
    const describe = (price: number, u: number, label?: string) => {
      const r = simulatePrice(price, params, u);
      const what = label ? `${label} a ${brl(price)}` : brl(price);
      return `${what} → ${r.profit >= 0 ? "lucro" : "prejuízo"} de ${brl(Math.abs(r.profit))} (${pct(r.margin, 1)})`;
    };
    if (mode.kind === "choice") {
      const right = options.find((o) => judgePrice(simulatePrice(o.price, params, unitsOf(o)), card.targetMarginPct, card.competitorPrice) === "ok");
      onResult({
        correct,
        explanation: correct ? card.explanation.correct : card.explanation.wrong,
        answer: correct || !right ? undefined : describe(right.price, unitsOf(right), right.label),
      });
      return;
    }
    onResult({
      correct,
      explanation: correct ? card.explanation.correct : card.explanation.wrong,
      answer: correct
        ? undefined
        : verdict === "expensive"
          ? `${brl(sim.price)} fica acima do concorrente (${brl(card.competitorPrice!)})`
          : describe(sim.price, 1),
      answerLabel: "Seu preço",
    });
  };

  const nudge = (dir: 1 | -1) => {
    if (mode.kind !== "slider") return;
    setSliderPrice((p) => Math.min(mode.max, Math.max(mode.min, +(p + dir * mode.step).toFixed(2))));
  };

  // Segmentos da barra
  const segs = sim
    ? [
        { key: units > 1 ? `Produto ×${units}` : "Produto", v: sim.productCost + sim.packaging, cls: "bg-slate-400" },
        { key: "Taxas", v: sim.commission + sim.fixedFee + sim.tax, cls: "bg-accent" },
        { key: "Anúncio", v: sim.ads, cls: "bg-primary" },
        { key: "Frete", v: sim.shipping, cls: "bg-sky-500" },
      ].filter((s) => s.v > 0)
    : [];
  const base = sim ? Math.max(sim.price, sim.totalCosts) : 1;

  const goal = card.targetMarginPct > 0 ? `Meta: ${card.targetMarginPct}% de margem` : "Meta: sair no lucro";

  return (
    <ActivityLayout
      footer={
        <Button full disabled={!picked || checked || locked} onClick={check}>
          Verificar preço
        </Button>
      }
    >
      <Prompt kicker={<Kicker icon={<KickerIcon icon={card.icon} fallback={Calculator} />} label="Desafio de margem" className="bg-xp-soft text-xp-dark" />}>
        {card.question}
      </Prompt>

      {/* Produto + custos */}
      <div className="flex gap-3 rounded-3xl border border-line bg-white p-3">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-line">
          <ProductImage card={card} units={units} />
          <AnimatePresence>
            {units > 1 && (
              <motion.span
                key={units}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute right-1 top-1 rounded-md bg-accent-dark px-1.5 text-[10px] font-black text-white"
              >
                ×{units}
              </motion.span>
            )}
          </AnimatePresence>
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
          <Target size={14} strokeWidth={2.6} /> {goal}
        </span>
        {card.competitorPrice && (
          <span className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-100 px-2 py-2 text-xs font-extrabold text-slate-600">
            <Store size={14} strokeWidth={2.6} /> Rival: {brl(card.competitorPrice)}
          </span>
        )}
      </div>

      {mode.kind === "choice" && (
        <div className={cn("mt-4 grid gap-3", labeled ? "grid-cols-1" : options.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
          {options.map((o, i) => {
            const sel = choice === i;
            const r = simulatePrice(o.price, params, unitsOf(o));
            const v = judgePrice(r, card.targetMarginPct, card.competitorPrice);
            const ok = checked && v === "ok";
            const bad = checked && sel && v !== "ok";
            return (
              <motion.button
                key={`${o.price}-${i}`}
                type="button"
                disabled={checked}
                onClick={() => setChoice(i)}
                initial={{ opacity: 0, y: 10 }}
                animate={bad ? { opacity: 1, y: 0, x: [0, -6, 6, -4, 4, 0] } : { opacity: 1, y: 0, scale: ok ? [1, 1.04, 1] : 1 }}
                transition={{ duration: 0.45, delay: checked ? 0 : 0.05 * i }}
                className={cn(
                  "rounded-2xl border-2 border-b-4 bg-white transition-[transform,border-width] duration-75",
                  labeled ? "flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 px-4 py-3.5 text-left" : "py-4 text-center",
                  !checked && "active:translate-y-1 active:border-b-2",
                  !checked && (sel ? "border-primary bg-primary-soft text-primary-dark" : "border-line text-ink"),
                  ok && "border-success bg-success-soft text-success-dark",
                  bad && "border-danger bg-danger-soft text-danger-dark",
                  checked && !ok && !bad && "border-line text-slate-400",
                )}
              >
                {labeled && (
                  <span className="min-w-0">
                    <span className="block font-extrabold leading-tight">{o.label}</span>
                    {unitsOf(o) > 1 && <span className="text-[11px] font-bold opacity-70">{unitsOf(o)} unidades · 1 taxa fixa</span>}
                  </span>
                )}
                <span className={cn("shrink-0 font-black", labeled ? "text-lg" : options.length === 3 ? "text-lg" : "text-xl")}>{brl(o.price)}</span>
                <AnimatePresence>
                  {checked && (
                    <motion.span
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ delay: 0.2 + 0.08 * i }}
                      className={cn(
                        "block overflow-hidden text-[11px] font-extrabold",
                        labeled && "basis-full",
                        r.profit >= 0 ? "text-success-dark" : "text-danger-dark",
                      )}
                    >
                      {r.profit >= 0 ? "+" : "−"}
                      {brl(Math.abs(r.profit))} · {pct(r.margin, 1)}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      )}
      {/* Painel do simulador */}
      <div ref={panelRef} className="mt-4 scroll-mb-28 rounded-3xl border border-line bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-muted">
            {picked && "label" in picked && picked.label ? picked.label : "Seu preço"}
          </span>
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
          <motion.p key={picked?.price ?? "x"} initial={{ y: -4, opacity: 0.6 }} animate={{ y: 0, opacity: 1 }} className="text-4xl font-black tracking-tight text-ink">
            {picked ? brl(picked.price) : "R$\u00a0—"}
          </motion.p>
          {sim && (
            <p className={cn("text-right text-sm font-extrabold", sim.profit >= 0 ? "text-success" : "text-danger")}>
              {sim.profit >= 0 ? "+" : "−"}
              {brl(Math.abs(sim.profit))}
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
        {sim ? (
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
        ) : (
          <p className="mt-2 text-[11px] font-bold text-slate-400">Escolha uma opção pra ver pra onde vai cada real.</p>
        )}

        {mode.kind === "slider" && (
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
              value={sliderPrice}
              disabled={checked}
              aria-label="Preço de venda"
              onChange={(e) => setSliderPrice(Number(e.target.value))}
              style={{ ["--fill" as string]: `${((sliderPrice - mode.min) / (mode.max - mode.min)) * 100}%` }}
            />
            <button type="button" aria-label="Aumentar" disabled={checked} onClick={() => nudge(1)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-b-4 border-line bg-white text-ink active:translate-y-0.5 active:border-b-2">
              <Plus size={18} strokeWidth={3} />
            </button>
          </div>
        )}
      </div>

    </ActivityLayout>
  );
}

/** Foto real do produto (ou do kit) com a ilustração como reserva enquanto carrega ou se falhar. */
function ProductImage({ card, units }: { card: MarginChallengeCard; units: number }) {
  const src = units > 1 ? card.product.kitImage : card.product.image;
  const state = useImageState(src, SQUARE_WIDTHS, "80px");
  // Já baixa a foto do kit, pra trocar sem piscar quando a pessoa escolher o kit
  useEffect(() => preloadArt(card.product.kitImage, SQUARE_WIDTHS, "80px"), [card.product.kitImage]);
  if (!src || state !== "ok") return <ProductPhoto kind={card.product.art} photo="clean" quantity={units} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={src}
      src={src}
      srcSet={webpSrcSet(src, SQUARE_WIDTHS)}
      sizes="80px"
      alt={units > 1 ? `${card.product.name} — kit com ${units}` : card.product.name}
      width={800}
      height={800}
      decoding="async"
      className="h-full w-full object-cover"
    />
  );
}
