"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Calculator, Check, Info, Lightbulb, Plus, RotateCcw, SlidersHorizontal, Trash2, Trophy, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { brl } from "@/lib/game/pricing";
import { cn } from "@/lib/tones";
import {
  CHANNELS,
  FEES_AS_OF,
  breakdown,
  channelById,
  breakpoints,
  idealPrice,
  markupOf,
  minPrice,
  ML_REPUTATION,
  normalizeFees,
  shipBandAt,
  stepTip,
  tierAt,
  withReputation,
  type Breakdown,
  type Channel,
  type ChannelFees,
  type MlReputation,
  type ShipBand,
} from "@/lib/tools/pricing-channels";
import { AppFooter } from "@/components/layout/AppFooter";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { NumField } from "@/components/ui/NumField";
import { ToolsStrip } from "@/components/tools/ToolsStrip";
import { useWideLayout } from "@/lib/useWideLayout";

export default function CalculatorPage() {
  useWideLayout();
  return (
    <RequireOnboarding>
      <TopBar title="Calculadora" />
      <PriceCalculator />
      <BottomNav />
    </RequireOnboarding>
  );
}

/* ------------------------------ Estado ------------------------------ */

const TAXES = [
  { id: "mei", label: "MEI", pct: 0 },
  { id: "s4", label: "Simples 4%", pct: 4 },
  { id: "s6", label: "Simples 6%", pct: 6 },
  { id: "custom", label: "Outro", pct: 0 },
] as const;
type TaxId = (typeof TAXES)[number]["id"];

interface CalcState {
  name: string;
  cost: number;
  packaging: number;
  other: number;
  tax: TaxId;
  taxCustom: number;
  selected: string[];
  /** Taxas que a pessoa ajustou, por canal. */
  overrides: Record<string, ChannelFees>;
  mode: "ideal" | "test";
  /** Meta de margem (%). */
  margin: number;
  price: number;
  /** Perdas e devoluções (% do preço). */
  loss: number;
  /** Vendas por mês (unidades), para o lucro do mês. 0 = não mostrar. */
  monthly: number;
  /** Reputação no Mercado Livre (muda o frete grátis). */
  mlRep: MlReputation;
}

const DEFAULT: CalcState = {
  name: "",
  cost: 0,
  packaging: 0,
  other: 0,
  tax: "s4",
  taxCustom: 0,
  selected: ["ml-classico", "shopee", "tiktok"],
  overrides: {},
  mode: "ideal",
  margin: 20,
  price: 0,
  loss: 0,
  monthly: 0,
  mlRep: "verde",
};

const STORE_KEY = "vp:calc:v1";

function loadState(): CalcState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return DEFAULT;
    const s = { ...DEFAULT, ...JSON.parse(raw) } as CalcState;
    s.selected = s.selected.filter((id) => channelById(id));
    // Taxas ajustadas em versões antigas (frete com uma faixa só)
    s.overrides = Object.fromEntries(Object.entries(s.overrides ?? {}).map(([id, f]) => [id, normalizeFees(f)]));
    return s;
  } catch {
    return DEFAULT;
  }
}

const cloneFees = (f: ChannelFees): ChannelFees => JSON.parse(JSON.stringify(f));

/* ------------------------------ Tela ------------------------------ */

function PriceCalculator() {
  const [s, setS] = useState<CalcState>(DEFAULT);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const tracked = useRef(false);

  useEffect(() => {
    setS(loadState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(s));
    } catch {}
  }, [s, ready]);

  const set = (patch: Partial<CalcState>) => {
    setS((cur) => ({ ...cur, ...patch }));
    // Uma vez por visita: conta quem usou a ferramenta
    if (!tracked.current) {
      tracked.current = true;
      try {
        if (!sessionStorage.getItem("vp:calc-used")) {
          sessionStorage.setItem("vp:calc-used", "1");
          track("tool_use", { props: { tool: "calculadora" } });
        }
      } catch {}
    }
  };

  // Taxas do canal: as ajustadas pela pessoa ou as padrão (no ML, com a reputação escolhida)
  const feesOf = (c: Channel) => s.overrides[c.id] ?? (c.id.startsWith("ml-") ? withReputation(c.fees, s.mlRep) : c.fees);
  const taxPct = s.tax === "custom" ? s.taxCustom : TAXES.find((t) => t.id === s.tax)!.pct;
  const unitCost = s.cost + s.packaging + s.other;
  const costs = useMemo(() => ({ unitCost, taxPct, lossPct: s.loss }), [unitCost, taxPct, s.loss]);

  const results = useMemo(() => {
    const list = CHANNELS.filter((c) => s.selected.includes(c.id)).map((c) => {
      const fees = feesOf(c);
      const price = s.mode === "ideal" ? idealPrice(fees, costs, s.margin / 100) : s.price;
      const b = price ? breakdown(price, fees, costs) : null;
      const tip = price && s.mode === "test" ? stepTip(fees, costs, price) : null;
      return { channel: c, price, b, tip, min: minPrice(fees, costs) };
    });
    const valid = list.filter((r) => r.b);
    const best =
      s.mode === "ideal"
        ? valid.reduce<(typeof list)[number] | null>((m, r) => (!m || r.price! < m.price! ? r : m), null)
        : valid.reduce<(typeof list)[number] | null>((m, r) => (!m || r.b!.profit > m.b!.profit ? r : m), null);
    return { list, bestId: valid.length > 1 && best && (s.mode === "ideal" || best.b!.profit > 0) ? best.channel.id : null };
  }, [s, costs]);

  const hasCost = unitCost > 0;
  const editingChannel = editing ? channelById(editing) : undefined;

  return (
    // Computador largo: dados à esquerda e resultado fixo à direita
    <main className="space-y-6 px-4 pb-36 pt-4 xl:grid xl:grid-cols-2 xl:gap-x-6 xl:gap-y-6 xl:space-y-0 xl:px-6 xl:pb-12">
      <div className="flex items-center gap-3 rounded-3xl xl:col-span-2 bg-gradient-to-br from-primary to-[#7C3AED] p-4 text-white">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
          <Calculator size={26} strokeWidth={2.4} />
        </span>
        <div>
          <h2 className="text-lg font-black leading-tight">Calculadora de Preço</h2>
          <p className="text-sm font-semibold text-white/85">Seus custos uma vez, o preço certo em cada canal.</p>
        </div>
      </div>

      <div className="xl:col-span-2">
        <ToolsStrip />
      </div>

      <div className="space-y-6">
        {/* 1. Produto */}
        <Section n={1} title="Seu produto" hint="Custos por unidade vendida">
          <input
            value={s.name}
            onChange={(e) => set({ name: e.target.value.slice(0, 60) })}
            placeholder="Nome do produto (opcional)"
            className="h-12 w-full rounded-2xl border-2 border-line bg-white px-4 font-bold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
          />
          <div className="grid grid-cols-3 gap-2">
            <NumField label="Produto" prefix="R$" value={s.cost} onChange={(v) => set({ cost: v })} />
            <NumField label="Embalagem" prefix="R$" value={s.packaging} onChange={(v) => set({ packaging: v })} />
            <NumField label="Outros" prefix="R$" value={s.other} onChange={(v) => set({ other: v })} />
          </div>
          <p className="text-xs font-semibold text-muted">Outros: etiqueta, brinde, cartão, frete do fornecedor dividido por peça.</p>
          <div className="grid grid-cols-[0.9fr_1.1fr] items-center gap-3">
            <NumField label="Perdas e devoluções" suffix="%" value={s.loss} onChange={(v) => set({ loss: Math.min(v, 30) })} />
            <p className="text-xs font-semibold text-muted">Quanto do preço some com devoluções, avarias e extravios. Comece com 2% a 3%.</p>
          </div>
        </Section>

        {/* 2. Imposto */}
        <Section n={2} title="Imposto sobre a venda">
          <div className="grid grid-cols-4 gap-1.5">
            {TAXES.map((t) => (
              <Chip key={t.id} active={s.tax === t.id} onClick={() => set({ tax: t.id })}>
                {t.label}
              </Chip>
            ))}
          </div>
          {s.tax === "custom" && <NumField label="Imposto" suffix="%" value={s.taxCustom} onChange={(v) => set({ taxCustom: Math.min(v, 60) })} />}
          <p className="text-xs font-semibold text-muted">
            {s.tax === "mei"
              ? "O MEI paga um valor fixo por mês (DAS), não um percentual por venda. Por isso aqui fica 0%."
              : "No Simples Nacional, o comércio começa em 4% e sobe com o faturamento. Na dúvida, confirme com seu contador."}
          </p>
        </Section>

        {/* 3. Canais */}
        <Section n={3} title="Onde você vai vender" hint="Toque para escolher">
          <div className="grid grid-cols-2 gap-2">
            {CHANNELS.map((c) => {
              const on = s.selected.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => set({ selected: on ? s.selected.filter((x) => x !== c.id) : [...s.selected, c.id] })}
                  aria-pressed={on}
                  className={cn(
                    "flex items-center gap-2 rounded-2xl border-2 border-b-4 px-3 py-2.5 text-left text-sm font-extrabold transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2",
                    on ? "border-primary bg-primary-soft text-primary-dark" : "border-line bg-white text-ink",
                  )}
                >
                  <span className="h-3 w-3 shrink-0 rounded-full ring-1 ring-black/10" style={{ background: c.color }} />
                  <span className="flex-1 leading-tight">{c.short}</span>
                  {on && <Check size={16} strokeWidth={3.5} />}
                </button>
              );
            })}
          </div>
          {s.selected.some((id) => id.startsWith("ml-")) && (
            <div className="space-y-2 rounded-2xl bg-slate-50 p-3">
              <span className="block text-sm font-black text-ink">Sua reputação no Mercado Livre</span>
              <div className="grid grid-cols-3 gap-1.5">
                {ML_REPUTATION.map((r) => (
                  <Chip key={r.id} active={s.mlRep === r.id} onClick={() => set({ mlRep: r.id })}>
                    {r.label}
                  </Chip>
                ))}
              </div>
              <p className="text-xs font-semibold text-muted">
                {s.mlRep === "verde"
                  ? "Reputação verde (ou conta nova) tem o maior desconto no frete grátis, a partir de R$ 79."
                  : s.mlRep === "amarela"
                    ? "Na amarela, o frete grátis a partir de R$ 79 fica cerca de 20% mais caro."
                    : "Na laranja ou vermelha, você perde o desconto e paga o frete cheio (cerca do dobro)."}
              </p>
            </div>
          )}
        </Section>

        {/* 4. Pergunta */}
        <Section n={4} title="O que você quer descobrir">
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1">
            {(
              [
                ["ideal", "Preço ideal"],
                ["test", "Testar um preço"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => set({ mode: id })}
                className={cn("h-10 rounded-xl text-sm font-black transition", s.mode === id ? "bg-white text-primary shadow-sm" : "text-muted")}
              >
                {label}
              </button>
            ))}
          </div>
          {s.mode === "ideal" ? (
            <div className="rounded-2xl border-2 border-line bg-white p-4">
              <div className="flex items-baseline justify-between">
                <span className="font-extrabold text-ink">Margem que você quer</span>
                <span className="text-2xl font-black text-success">{s.margin}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                step={1}
                value={s.margin}
                onChange={(e) => set({ margin: Number(e.target.value) })}
                aria-label="Margem que você quer"
                className="mt-3 w-full accent-[var(--vp-success)]"
              />
              <p className="mt-1 text-xs font-semibold text-muted">
                Lucro limpo sobre o preço de venda, depois de todas as taxas. Margem não é markup: 20% de margem pede um preço bem acima de custo + 20%.
              </p>
            </div>
          ) : (
            <NumField label="Preço de venda" prefix="R$" value={s.price} onChange={(v) => set({ price: v })} big />
          )}
          <div className="grid grid-cols-[0.9fr_1.1fr] items-center gap-3">
            <NumField label="Vendas por mês" value={s.monthly} onChange={(v) => set({ monthly: Math.min(Math.round(v), 100000) })} />
            <p className="text-xs font-semibold text-muted">Opcional: mostra quanto sobra no fim do mês em cada canal.</p>
          </div>
        </Section>
      </div>

      {/* Resultado */}
      <section aria-live="polite" className="no-scrollbar xl:sticky xl:top-20 xl:max-h-[calc(100dvh-6rem)] xl:self-start xl:overflow-y-auto xl:pb-2">
        <h3 className="mb-3 px-1 text-xs font-black uppercase tracking-wider text-muted">
          {s.mode === "ideal" ? `Preço para ${s.margin}% de margem` : "Seu lucro em cada canal"}
          {s.name.trim() && <span className="normal-case tracking-normal"> · {s.name.trim()}</span>}
        </h3>
        {!hasCost ? (
          <Empty text="Preencha o custo do produto para ver os preços." />
        ) : results.list.length === 0 ? (
          <Empty text="Escolha pelo menos um canal de venda." />
        ) : s.mode === "test" && !s.price ? (
          <Empty text="Digite o preço que você quer testar." />
        ) : (
          <div className="space-y-3">
            {results.list.map((r) => (
              <ResultCard
                key={r.channel.id}
                channel={r.channel}
                fees={feesOf(r.channel)}
                b={r.b}
                min={r.min}
                unitCost={unitCost}
                monthly={s.monthly}
                mode={s.mode}
                best={results.bestId === r.channel.id}
                custom={!!s.overrides[r.channel.id]}
                tip={r.tip}
                onEdit={() => setEditing(r.channel.id)}
              />
            ))}
          </div>
        )}
      </section>

      <p className="flex gap-2 rounded-2xl bg-xp-soft p-3 text-xs font-semibold text-xp-dark xl:col-span-2">
        <Info size={16} className="mt-0.5 shrink-0" />
        <span>
          Taxas de referência de {FEES_AS_OF}. Elas mudam com frequência e variam por categoria, peso e reputação: confira no painel de cada canal e ajuste em
          &quot;Taxas&quot;.
        </span>
      </p>

      <AppFooter className="mt-6 xl:col-span-2" />

      <FeeEditor
        channel={editingChannel}
        fees={editingChannel ? feesOf(editingChannel) : undefined}
        onClose={() => setEditing(null)}
        onSave={(fees) => {
          if (!editingChannel) return;
          const same = JSON.stringify(fees) === JSON.stringify(editingChannel.fees);
          const overrides = { ...s.overrides };
          if (same) delete overrides[editingChannel.id];
          else overrides[editingChannel.id] = fees;
          set({ overrides });
          setEditing(null);
        }}
      />
    </main>
  );
}

/* ------------------------------ Peças ------------------------------ */

function Section({ n, title, hint, children }: { n: number; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2 px-1">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-black text-white">{n}</span>
        <h3 className="font-black text-ink">{title}</h3>
        {hint && <span className="ml-auto text-right text-[11px] font-bold text-muted">{hint}</span>}
      </div>
      {children}
    </section>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-11 rounded-xl border-2 border-b-4 px-1 text-[13px] font-extrabold leading-tight transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2",
        active ? "border-primary bg-primary-soft text-primary-dark" : "border-line bg-white text-ink",
      )}
    >
      {children}
    </button>
  );
}

/** Campo numérico que aceita vírgula. Guarda o texto enquanto a pessoa digita. */
function Empty({ text }: { text: string }) {
  return <p className="rounded-2xl border-2 border-dashed border-line p-5 text-center text-sm font-bold text-muted">{text}</p>;
}

const pct = (v: number) => `${(v * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;

const PARTS = [
  { key: "product", label: "Produto e custos", cls: "bg-slate-400" },
  { key: "channel", label: "Taxas do canal", cls: "bg-danger" },
  { key: "shipping", label: "Frete", cls: "bg-accent" },
  { key: "tax", label: "Imposto", cls: "bg-xp" },
  { key: "ads", label: "Anúncio", cls: "bg-primary" },
  { key: "loss", label: "Perdas", cls: "bg-slate-600" },
] as const;

/** Preço curto para as faixas: "R$ 19" ou "R$ 48,99". */
const brlShort = (v: number) => (Number.isInteger(v) ? `R$ ${v.toLocaleString("pt-BR")}` : brl(v));

/** "R$ 19 a R$ 48,99", "Até R$ 18,99", "R$ 200 ou mais". */
function rangeLabel(a: number, b: number) {
  if (!Number.isFinite(b)) return a <= 0 ? "Qualquer preço" : `${brlShort(a)} ou mais`;
  const to = brlShort(Math.round((b - 0.01) * 100) / 100);
  return a <= 0 ? `Até ${to}` : `${brlShort(a)} a ${to}`;
}

/** Quanto do preço cada item representa: "13%". */
const share = (v: number, price: number) => (price > 0 ? pct(v / price) : "0%");

function ResultCard({
  channel,
  fees,
  b,
  min,
  unitCost,
  monthly,
  mode,
  best,
  custom,
  tip,
  onEdit,
}: {
  channel: Channel;
  fees: ChannelFees;
  b: Breakdown | null;
  min: number | null;
  unitCost: number;
  monthly: number;
  mode: "ideal" | "test";
  best: boolean;
  custom: boolean;
  tip: { price: number; profit: number; limit: number } | null;
  onEdit: () => void;
}) {
  const [open, setOpen] = useState(false);
  const loss = !!b && b.profit < 0;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("overflow-hidden rounded-3xl border-2 bg-white", best ? "border-success" : loss ? "border-danger/40" : "border-line")}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-3 w-3 rounded-full ring-1 ring-black/10" style={{ background: channel.color }} />
        <span className="flex-1 text-sm font-black text-ink">{channel.name}</span>
        {best && (
          <span className="flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-black text-success-dark">
            <Trophy size={12} strokeWidth={3} /> {mode === "ideal" ? "Menor preço" : "Mais lucro"}
          </span>
        )}
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-black text-primary hover:bg-primary-soft"
          aria-label={`Ajustar taxas: ${channel.name}`}
        >
          <SlidersHorizontal size={14} strokeWidth={3} /> Taxas{custom && " ✓"}
        </button>
      </div>

      {!b ? (
        <p className="flex items-center gap-2 p-4 text-sm font-bold text-danger-dark">
          <AlertTriangle size={18} /> Com essas taxas não dá pra chegar nessa margem. Tente uma margem menor.
        </p>
      ) : (
        <button type="button" onClick={() => setOpen((o) => !o)} className="block w-full p-4 text-left" aria-expanded={open}>
          <div className="flex items-end justify-between gap-3">
            <div>
              <span className="block text-[11px] font-extrabold uppercase tracking-wide text-muted">{mode === "ideal" ? "Venda por" : "Lucro por venda"}</span>
              <span className={cn("text-3xl font-black", mode === "ideal" ? "text-ink" : loss ? "text-danger" : "text-success")}>
                {brl(mode === "ideal" ? b.price : b.profit)}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[11px] font-extrabold uppercase tracking-wide text-muted">{mode === "ideal" ? "Lucro" : "Margem"}</span>
              <span className={cn("text-lg font-black", loss ? "text-danger" : "text-success")}>{mode === "ideal" ? brl(b.profit) : pct(b.margin)}</span>
            </div>
          </div>

          <p className="mt-2 text-xs font-bold text-muted">
            O canal fica com <span className="text-danger-dark">{brl(b.channel + b.shipping)}</span> ({share(b.channel + b.shipping, b.price)} do preço)
            {b.shipping > 0 ? " em taxas e frete." : " em taxas."}
          </p>

          <div className={cn("mt-3 grid gap-2", monthly > 0 ? "grid-cols-3" : "grid-cols-2")}>
            <Stat label="Preço mínimo" value={min ? brl(min) : "—"} hint="lucro zero" />
            <Stat
              label="Markup"
              value={`${markupOf(b.price, unitCost).toLocaleString("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })}x`}
              hint="sobre o custo"
            />
            {monthly > 0 && (
              <Stat
                label="No mês"
                value={brl(b.profit * monthly)}
                hint={`${monthly.toLocaleString("pt-BR")} vendas`}
                tone={b.profit < 0 ? "text-danger" : "text-success"}
              />
            )}
          </div>

          <Bar b={b} />

          <AnimatePresence initial={false}>
            {open && (
              <motion.dl
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden text-sm"
              >
                <div className="space-y-1.5 pt-3">
                  <Row label="Preço de venda" value={brl(b.price)} strong />
                  <Row label="Produto e custos" value={`− ${brl(b.product)}`} dot="bg-slate-400" />
                  {b.commission > 0 && <Row label={`Comissão (${share(b.commission, b.price)})`} value={`− ${brl(b.commission)}`} dot="bg-danger" />}
                  {b.fixed > 0 && <Row label="Tarifa fixa por item" value={`− ${brl(b.fixed)}`} dot="bg-danger" />}
                  {b.payment > 0 && <Row label={`Pagamento (${share(b.payment, b.price)})`} value={`− ${brl(b.payment)}`} dot="bg-danger" />}
                  {b.extra > 0 && (
                    <Row label={`${channel.extraLabel ?? "Taxa extra"} (${share(b.extra, b.price)})`} value={`− ${brl(b.extra)}`} dot="bg-danger" />
                  )}
                  {b.shipping > 0 && <Row label="Frete que você paga" value={`− ${brl(b.shipping)}`} dot="bg-accent" />}
                  {b.tax > 0 && <Row label={`Imposto (${share(b.tax, b.price)})`} value={`− ${brl(b.tax)}`} dot="bg-xp" />}
                  {b.ads > 0 && <Row label={`Anúncio (${share(b.ads, b.price)})`} value={`− ${brl(b.ads)}`} dot="bg-primary" />}
                  {b.loss > 0 && <Row label={`Perdas e devoluções (${share(b.loss, b.price)})`} value={`− ${brl(b.loss)}`} dot="bg-slate-600" />}
                  <Row
                    label={b.profit < 0 ? "Prejuízo" : "Lucro"}
                    value={`${brl(b.profit)} · ${pct(b.margin)}`}
                    strong
                    tone={b.profit < 0 ? "text-danger" : "text-success"}
                  />
                </div>
                <FeeTable channel={channel} fees={fees} price={b.price} />
              </motion.dl>
            )}
          </AnimatePresence>
          <span className="mt-2 block text-center text-[11px] font-extrabold text-primary">{open ? "Esconder a conta" : "Ver a conta completa"}</span>
        </button>
      )}

      {tip && (
        <p className="flex gap-2 border-t border-line bg-xp-soft px-4 py-3 text-xs font-bold text-xp-dark">
          <Lightbulb size={16} className="mt-0.5 shrink-0" />
          <span>
            Degrau de taxa: a {brl(tip.price)} (logo abaixo de {brl(tip.limit)}) você lucraria {brl(tip.profit)}, mais do que agora.
          </span>
        </p>
      )}
    </motion.article>
  );
}

function Stat({ label, value, hint, tone }: { label: string; value: string; hint: string; tone?: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 px-2.5 py-2">
      <span className="block text-[10px] font-extrabold uppercase tracking-wide text-muted">{label}</span>
      <span className={cn("block text-sm font-black tabular-nums text-ink", tone)}>{value}</span>
      <span className="block text-[10px] font-bold text-slate-400">{hint}</span>
    </div>
  );
}

/** Como o canal cobra: cada faixa de preço com comissão, tarifa e frete; a faixa do preço atual em destaque. */
function FeeTable({ channel, fees, price }: { channel: Channel; fees: ChannelFees; price: number }) {
  const pts = breakpoints(fees);
  const hasFixed = fees.tiers.some((t) => t.fixed > 0);
  const hasShip = !!fees.shipping?.length;
  const others = [
    fees.paymentPct > 0 && `pagamento ${fees.paymentPct}%`,
    fees.extraPct > 0 && `${(channel.extraLabel ?? "taxa extra").toLowerCase()} ${fees.extraPct}%`,
    fees.adsPct > 0 && `anúncio ${fees.adsPct}%`,
  ].filter(Boolean);
  const cols = cn(
    "grid gap-1.5",
    hasFixed && hasShip ? "grid-cols-[1.7fr_0.8fr_0.9fr_0.9fr]" : hasFixed || hasShip ? "grid-cols-[1.6fr_0.9fr_0.9fr]" : "grid-cols-[1.6fr_0.9fr]",
  );
  return (
    <div className="mt-4 rounded-2xl bg-slate-50 p-3">
      <h4 className="text-[11px] font-black uppercase tracking-wider text-muted">Tabela de taxas · {channel.short}</h4>
      <div className={cn(cols, "mt-2 px-1.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-400")}>
        <span>Preço</span>
        <span className="text-right">Comissão</span>
        {hasFixed && <span className="text-right">Por item</span>}
        {hasShip && <span className="text-right">Frete</span>}
      </div>
      <div className="mt-1 space-y-0.5">
        {pts.map((a, i) => {
          const end = pts[i + 1] ?? Infinity;
          const t = tierAt(fees, a);
          const ship = shipBandAt(fees, a);
          const here = price >= a && price < end;
          return (
            <div
              key={a}
              className={cn(
                cols,
                "rounded-lg px-1.5 py-1 text-xs tabular-nums",
                here ? "bg-white font-black text-ink ring-2 ring-primary/30" : "font-semibold text-muted",
              )}
            >
              <span>{rangeLabel(a, end)}</span>
              <span className="text-right">{t.pct.toLocaleString("pt-BR")}%</span>
              {hasFixed && <span className="text-right">{t.fixed > 0 ? brl(t.fixed) : "—"}</span>}
              {hasShip && <span className="text-right">{ship ? brl(ship.cost) : "—"}</span>}
            </div>
          );
        })}
      </div>
      {others.length > 0 && <p className="mt-2 text-[11px] font-semibold text-muted">Em qualquer preço: {others.join(" · ")}.</p>}
      {hasShip && channel.shippingNote && <p className="mt-1 text-[11px] font-semibold text-muted">{channel.shippingNote}</p>}
      <p className="mt-2 text-[11px] font-semibold leading-relaxed text-muted">{channel.note}</p>
    </div>
  );
}

function Bar({ b }: { b: Breakdown }) {
  const parts = PARTS.map((p) => ({ ...p, v: b[p.key] })).filter((p) => p.v > 0.004);
  const total = Math.max(
    b.price,
    parts.reduce((a, p) => a + p.v, 0),
  );
  const profit = Math.max(0, b.profit);
  return (
    <div className="mt-3">
      <div className="flex h-3 overflow-hidden rounded-full bg-slate-100" role="img" aria-label="Para onde vai o dinheiro de cada venda">
        {parts.map((p) => (
          <span key={p.key} className={p.cls} style={{ width: `${(p.v / total) * 100}%` }} />
        ))}
        {profit > 0 && <span className="bg-success" style={{ width: `${(profit / total) * 100}%` }} />}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
        {parts.map((p) => (
          <span key={p.key} className="flex items-center gap-1 text-[11px] font-bold text-muted">
            <span className={cn("h-2 w-2 rounded-full", p.cls)} />
            {p.label}
          </span>
        ))}
        {profit > 0 && (
          <span className="flex items-center gap-1 text-[11px] font-bold text-muted">
            <span className="h-2 w-2 rounded-full bg-success" /> Lucro
          </span>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, strong, tone, dot }: { label: string; value: string; strong?: boolean; tone?: string; dot?: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-3", strong && "border-t border-line pt-1.5")}>
      <dt className={cn("flex items-center gap-1.5", strong ? "font-black text-ink" : "font-semibold text-muted")}>
        {dot && <span className={cn("h-2 w-2 rounded-full", dot)} />}
        {label}
      </dt>
      <dd className={cn("tabular-nums", strong ? "font-black" : "font-bold text-ink", tone)}>{value}</dd>
    </div>
  );
}

/* ------------------------- Editor de taxas ------------------------- */

function FeeEditor({ channel, fees, onClose, onSave }: { channel?: Channel; fees?: ChannelFees; onClose: () => void; onSave: (f: ChannelFees) => void }) {
  const [f, setF] = useState<ChannelFees | null>(null);
  useEffect(() => {
    setF(fees ? cloneFees(fees) : null);
  }, [fees, channel]);

  const tiers = f ? [...f.tiers].sort((a, b) => a.from - b.from) : [];
  const setTier = (i: number, patch: Partial<ChannelFees["tiers"][number]>) =>
    f && setF({ ...f, tiers: tiers.map((t, j) => (j === i ? { ...t, ...patch } : t)) });
  const ships = f?.shipping ? [...f.shipping].sort((a, b) => a.from - b.from) : [];
  const setShip = (i: number, patch: Partial<ShipBand>) => f && setF({ ...f, shipping: ships.map((x, j) => (j === i ? { ...x, ...patch } : x)) });

  return (
    <BottomSheet open={!!channel && !!f} onClose={onClose} className="max-h-[92dvh] overflow-y-auto">
      {channel && f && (
        <div className="relative px-5 pt-5">
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
          >
            <X size={20} strokeWidth={3} />
          </button>
          <div className="flex items-center gap-2 pr-10">
            <span className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10" style={{ background: channel.color }} />
            <h3 className="text-lg font-black text-ink">Taxas · {channel.name}</h3>
          </div>
          <p className="mt-2 rounded-2xl bg-slate-50 p-3 text-xs font-semibold leading-relaxed text-muted">{channel.note}</p>

          <h4 className="mb-2 mt-4 text-xs font-black uppercase tracking-wider text-muted">Comissão e tarifa fixa por faixa de preço</h4>
          <div className="space-y-2">
            <div className="grid grid-cols-[1fr_0.8fr_0.9fr_auto] gap-1.5 px-1 text-[10px] font-extrabold uppercase tracking-wide text-slate-400">
              <span>A partir de</span>
              <span>Comissão</span>
              <span>Tarifa fixa</span>
              <span className="w-9" />
            </div>
            {tiers.map((t, i) => (
              <div key={i} className="grid grid-cols-[1fr_0.8fr_0.9fr_auto] items-center gap-1.5">
                {i === 0 ? (
                  <span className="rounded-xl bg-slate-50 px-2 py-2 text-sm font-extrabold text-muted">R$ 0</span>
                ) : (
                  <NumField compact label={`A partir de (faixa ${i + 1})`} prefix="R$" value={t.from} onChange={(v) => setTier(i, { from: v })} />
                )}
                <NumField compact label={`Comissão (faixa ${i + 1})`} suffix="%" value={t.pct} onChange={(v) => setTier(i, { pct: Math.min(v, 60) })} />
                <NumField compact label={`Tarifa fixa (faixa ${i + 1})`} prefix="R$" value={t.fixed} onChange={(v) => setTier(i, { fixed: v })} />
                {i > 0 ? (
                  <button
                    type="button"
                    onClick={() => setF({ ...f, tiers: tiers.filter((_, j) => j !== i) })}
                    aria-label={`Remover faixa ${i + 1}`}
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-danger-soft hover:text-danger"
                  >
                    <Trash2 size={16} />
                  </button>
                ) : (
                  <span className="w-9" />
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              const last = tiers[tiers.length - 1];
              setF({ ...f, tiers: [...tiers, { from: Math.max(last.from + 50, 50), pct: last.pct, fixed: last.fixed }] });
            }}
            className="mt-2 flex items-center gap-1 text-xs font-black text-primary"
          >
            <Plus size={14} strokeWidth={3} /> Adicionar faixa de preço
          </button>

          <h4 className="mb-2 mt-5 text-xs font-black uppercase tracking-wider text-muted">Frete que você paga</h4>
          <button
            type="button"
            role="switch"
            aria-checked={!!f.shipping}
            onClick={() => setF({ ...f, shipping: f.shipping ? null : (channel.fees.shipping ?? [{ from: 79, cost: 20 }]) })}
            className="flex w-full items-center justify-between rounded-2xl border-2 border-line bg-white px-3 py-2.5 text-left text-sm font-extrabold text-ink"
          >
            {f.shipping ? "Sim, eu pago o frete" : "Não, o cliente paga o frete"}
            <span className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors", f.shipping ? "bg-success" : "bg-slate-300")}>
              <span className={cn("absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-[left]", f.shipping ? "left-6" : "left-1")} />
            </span>
          </button>
          {f.shipping && (
            <div className="mt-2 space-y-2">
              {channel.shippingNote && <p className="text-xs font-semibold text-muted">{channel.shippingNote}</p>}
              <div className="grid grid-cols-[1fr_1fr_auto] gap-1.5 px-1 text-[10px] font-extrabold uppercase tracking-wide text-slate-400">
                <span>Preço a partir de</span>
                <span>Você paga</span>
                <span className="w-9" />
              </div>
              {ships.map((x, i) => (
                <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-center gap-1.5">
                  <NumField compact label={`Frete a partir de (faixa ${i + 1})`} prefix="R$" value={x.from} onChange={(v) => setShip(i, { from: v })} />
                  <NumField compact label={`Frete que você paga (faixa ${i + 1})`} prefix="R$" value={x.cost} onChange={(v) => setShip(i, { cost: v })} />
                  {ships.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => setF({ ...f, shipping: ships.filter((_, j) => j !== i) })}
                      aria-label={`Remover faixa de frete ${i + 1}`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-danger-soft hover:text-danger"
                    >
                      <Trash2 size={16} />
                    </button>
                  ) : (
                    <span className="w-9" />
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  const last = ships[ships.length - 1];
                  setF({ ...f, shipping: [...ships, { from: last ? last.from + 50 : 79, cost: last?.cost ?? 20 }] });
                }}
                className="flex items-center gap-1 text-xs font-black text-primary"
              >
                <Plus size={14} strokeWidth={3} /> Adicionar faixa de frete
              </button>
            </div>
          )}

          <h4 className="mb-2 mt-5 text-xs font-black uppercase tracking-wider text-muted">Outras taxas sobre o preço</h4>
          <div className="grid grid-cols-3 gap-2">
            <NumField label="Pagamento" suffix="%" value={f.paymentPct} onChange={(v) => setF({ ...f, paymentPct: Math.min(v, 30) })} />
            <NumField label={channel.extraLabel ?? "Outra taxa"} suffix="%" value={f.extraPct} onChange={(v) => setF({ ...f, extraPct: Math.min(v, 30) })} />
            <NumField label="Anúncio" suffix="%" value={f.adsPct} onChange={(v) => setF({ ...f, adsPct: Math.min(v, 60) })} />
          </div>
          <p className="mt-2 text-xs font-semibold text-muted">Anúncio = quanto do preço vai para anúncio ou tráfego pago (ACOS). Sem anúncio, deixe 0.</p>

          <div className="mt-6 space-y-2">
            <Button full onClick={() => onSave(f)}>
              Usar essas taxas
            </Button>
            <Button full variant="ghost" onClick={() => setF(cloneFees(channel.fees))}>
              <RotateCcw size={16} /> Restaurar padrão
            </Button>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
