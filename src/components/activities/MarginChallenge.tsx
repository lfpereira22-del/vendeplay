"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Minus, Plus, Store, Target } from "lucide-react";
import { useEffect, useState } from "react";
import type { MarginChallengeCard } from "@/lib/content/types";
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

export function MarginChallenge({ card, onResult, locked }: ActivityProps<MarginChallengeCard>) {
  const { params, mode } = card;
  const offers = mode.offers ?? [];
  // O slider mexe no preço POR UNIDADE; trocar de oferta mantém esse preço
  const [unitPrice, setUnitPrice] = useState(mode.start);
  const [offerIdx, setOfferIdx] = useState(0);
  const [checked, setChecked] = useState(false);

  const offer = offers[offerIdx];
  const units = Math.max(1, offer?.units ?? 1);
  const hasKits = offers.some((o) => o.units > 1);
  const total = +(unitPrice * units).toFixed(2);
  const sim = simulatePrice(total, params, units);
  const cap = card.competitorPrice;
  const capName = card.competitorLabel ?? "Rival";
  const judge = (r: typeof sim, unit: number): PriceVerdict => (cap && unit > cap + 1e-9 ? "expensive" : judgePrice(r, card.targetMarginPct));
  const verdict = judge(sim, unitPrice);

  const fees = [
    { label: hasKits ? "Custo/un." : "Custo", value: brl(params.productCost), show: true },
    { label: params.commissionLabel ?? "Comissão", value: `${params.commissionPct}%`, show: params.commissionPct > 0 },
    { label: hasKits ? "Taxa fixa/pedido" : "Taxa fixa", value: brl(params.fixedFee), show: params.fixedFee > 0 },
    { label: "Imposto", value: `${params.taxPct}%`, show: params.taxPct > 0 },
    { label: params.adsLabel ?? "Anúncio (ACOS)", value: `${params.adsPct ?? 0}%`, show: (params.adsPct ?? 0) > 0 },
    { label: hasKits ? "Frete/pedido" : "Frete", value: brl(params.shipping), show: params.shipping > 0 },
    { label: "Embalagem", value: brl(params.packaging ?? 0), show: (params.packaging ?? 0) > 0 },
  ].filter((f) => f.show);

  const check = () => {
    setChecked(true);
    const correct = verdict === "ok";
    const what = offer && hasKits ? `${offer.label} a ${brl(total)}` : brl(total);
    onResult({
      correct,
      explanation: correct ? card.explanation.correct : verdict === "expensive" && card.expensiveFeedback ? card.expensiveFeedback : card.explanation.wrong,
      answer: correct
        ? undefined
        : verdict === "expensive"
          ? `${brl(unitPrice)}${units > 1 ? " por unidade" : ""} fica acima do ${capName === "Rival" ? "concorrente" : capName.toLowerCase()} (${brl(cap!)})`
          : `${what} → ${sim.profit >= 0 ? "lucro" : "prejuízo"} de ${brl(Math.abs(sim.profit))} (${pct(sim.margin, 1)})`,
      answerLabel: hasKits ? "Sua oferta" : "Seu preço",
    });
  };

  const nudge = (dir: 1 | -1) => setUnitPrice((p) => Math.min(mode.max, Math.max(mode.min, +(p + dir * mode.step).toFixed(2))));

  // Segmentos da barra
  const segs = [
    { key: units > 1 ? `Produto ×${units}` : "Produto", v: sim.productCost + sim.packaging, cls: "bg-slate-400" },
    { key: "Taxas", v: sim.commission + sim.fixedFee + sim.tax, cls: "bg-accent" },
    { key: params.adsLabel ?? "Anúncio", v: sim.ads, cls: "bg-primary" },
    { key: "Frete", v: sim.shipping, cls: "bg-sky-500" },
  ].filter((s) => s.v > 0);
  const base = Math.max(sim.price, sim.totalCosts);

  const goal = card.targetMarginPct > 0 ? `Meta: ${card.targetMarginPct}% de margem` : "Meta: sair no lucro";
  const verdictLabel = verdict === "expensive" && card.competitorLabel ? `Acima do ${card.competitorLabel.toLowerCase()}` : VERDICT[verdict].label;

  return (
    <ActivityLayout
      footer={
        <Button full disabled={checked || locked} onClick={check}>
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

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary-soft px-2 py-2 text-xs font-extrabold text-primary">
          <Target size={14} strokeWidth={2.6} /> {goal}
        </span>
        {cap && (
          <span className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-slate-100 px-2 py-2 text-xs font-extrabold text-slate-600">
            <Store size={14} strokeWidth={2.6} /> {capName}: {brl(cap)}
            {hasKits && "/un"}
          </span>
        )}
      </div>

      {/* Monte a oferta: avulso ou kit */}
      {offers.length > 1 && (
        <div className="mt-4">
          <p className="px-1 text-xs font-extrabold uppercase tracking-wider text-muted">Monte sua oferta</p>
          <div className={cn("mt-2 grid gap-2", offers.length === 3 ? "grid-cols-3" : "grid-cols-2")} role="radiogroup" aria-label="Oferta">
            {offers.map((o, i) => {
              const on = i === offerIdx;
              return (
                <button
                  key={o.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  disabled={checked}
                  onClick={() => setOfferIdx(i)}
                  className={cn(
                    "rounded-2xl border-2 border-b-4 px-2 py-2.5 text-center transition-[transform,border-width] duration-75",
                    !checked && "active:translate-y-1 active:border-b-2",
                    on ? "border-primary bg-primary-soft text-primary-dark" : "border-line bg-white text-ink",
                    checked && !on && "text-slate-400",
                  )}
                >
                  <span className="block text-sm font-extrabold leading-tight">{o.label}</span>
                  <span className="mt-0.5 block text-[11px] font-bold opacity-70">{o.units > 1 ? `${o.units} un. · 1 taxa fixa` : "1 un. · 1 taxa fixa"}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      {/* Painel do simulador */}
      <div className="mt-4 scroll-mb-28 rounded-3xl border border-line bg-white p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-muted">{offer && hasKits ? offer.label : "Seu preço"}</span>
          <AnimatePresence mode="popLayout">
            {checked && (
              <motion.span
                key={verdict}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                className={cn("rounded-full px-2.5 py-1 text-[11px] font-black", VERDICT[verdict].cls)}
              >
                {verdictLabel}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-1 flex items-end justify-between">
          <div>
            <motion.p key={total} initial={{ y: -4, opacity: 0.6 }} animate={{ y: 0, opacity: 1 }} className="text-4xl font-black tracking-tight text-ink">
              {brl(total)}
            </motion.p>
            {units > 1 && <p className="text-xs font-extrabold text-muted">{brl(unitPrice)} por unidade</p>}
          </div>
          {
            <p className={cn("text-right text-sm font-extrabold", sim.profit >= 0 ? "text-success" : "text-danger")}>
              {sim.profit >= 0 ? "+" : "−"}
              {brl(Math.abs(sim.profit))}
              <span className="block text-xs text-muted">margem {pct(sim.margin, 1)}</span>
            </p>
          }
        </div>

        {/* Barra empilhada: pra onde vai cada real */}
        <div className="mt-3 flex h-5 w-full overflow-hidden rounded-full bg-line">
          {segs.map((s) => (
            <motion.div
              key={s.key}
              className={s.cls}
              animate={{ width: `${(s.v / base) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
            />
          ))}
          {
            <motion.div
              className={sim.profit >= 0 ? "bg-success" : "bg-danger bg-[repeating-linear-gradient(45deg,transparent_0_6px,rgb(255_255_255/0.35)_6px_12px)]"}
              animate={{ width: `${(Math.abs(sim.profit) / base) * 100}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
            />
          }
        </div>
        {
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
        }

        {
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              aria-label="Diminuir"
              disabled={checked}
              onClick={() => nudge(-1)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-b-4 border-line bg-white text-ink active:translate-y-0.5 active:border-b-2"
            >
              <Minus size={18} strokeWidth={3} />
            </button>
            <input
              type="range"
              className="vp-range"
              min={mode.min}
              max={mode.max}
              step={mode.step}
              value={unitPrice}
              disabled={checked}
              aria-label={hasKits ? "Preço por unidade" : "Preço de venda"}
              onChange={(e) => setUnitPrice(Number(e.target.value))}
              style={{ ["--fill" as string]: `${((unitPrice - mode.min) / (mode.max - mode.min)) * 100}%` }}
            />
            <button
              type="button"
              aria-label="Aumentar"
              disabled={checked}
              onClick={() => nudge(1)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-b-4 border-line bg-white text-ink active:translate-y-0.5 active:border-b-2"
            >
              <Plus size={18} strokeWidth={3} />
            </button>
          </div>
        }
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
