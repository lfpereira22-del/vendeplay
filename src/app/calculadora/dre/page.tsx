"use client";

import { motion } from "framer-motion";
import { AlertTriangle, ArrowLeft, ChartColumn, HeartPulse, Lightbulb, ShieldCheck, Target } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { track as analytics } from "@/lib/analytics";
import { track } from "@/lib/content/track";
import { brl } from "@/lib/game/pricing";
import { calculateDRE, type DREInput } from "@/lib/tools/dre";
import { cn } from "@/lib/tones";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { ToolGate } from "@/components/tools/ToolGate";
import { NumField } from "@/components/ui/NumField";

export default function DrePage() {
  return (
    <RequireOnboarding>
      <TopBar title="Simulador" />
      <ToolGate tool="dre-simulator">
        <DreSimulator />
      </ToolGate>
      <BottomNav />
    </RequireOnboarding>
  );
}

const KEY = "vp:dre:v1";
const CUSTOM = "meus-numeros";

const pct = (v: number) => `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
const int = (v: number) => Math.ceil(v).toLocaleString("pt-BR");

const HEALTH = {
  danger: {
    label: "Zona de perigo",
    icon: AlertTriangle,
    cls: "bg-danger text-white border-danger-dark",
    tip: "Lucro operacional abaixo de 5% do faturamento: qualquer devolução ou aumento de taxa vira prejuízo. Ataque primeiro o maior custo da lista (geralmente CMV ou taxas dos canais) antes de vender mais.",
  },
  warning: {
    label: "Atenção",
    icon: HeartPulse,
    cls: "bg-xp text-white border-xp-dark",
    tip: "Entre 5% e 15% a loja se paga, mas sobra pouco para crescer com segurança. Negocie o custo do produto, aumente o ticket com kits e só suba os anúncios nos produtos que dão mais margem.",
  },
  healthy: {
    label: "Saudável",
    icon: ShieldCheck,
    cls: "bg-success text-white border-success-dark",
    tip: "Acima de 15% de lucro operacional. Separe a reserva antes de escalar e confira se o caixa acompanha: lucro na DRE não é dinheiro no banco no mesmo dia.",
  },
} as const;

function DreSimulator() {
  const presets = track.tools?.dre?.presets ?? [];
  const [input, setInput] = useState<DREInput>(presets[0]);
  const [ready, setReady] = useState(false);
  const tracked = useRef(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as DREInput | null;
      if (saved) setInput({ ...presets[0], ...saved });
    } catch {}
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(input));
    } catch {}
  }, [input, ready]);

  const r = useMemo(() => calculateDRE(input), [input]);
  const data = track.tools?.dre;
  if (!data || !input) return null;

  /** Mexeu num número: vira "Meus números". */
  const set = (patch: Partial<DREInput>) => {
    setInput((cur) => ({ ...cur, ...patch, presetId: CUSTOM, label: "Meus números" }));
    if (!tracked.current) {
      tracked.current = true;
      analytics("tool_use", { props: { tool: "dre" } });
    }
  };
  const health = HEALTH[r.healthStatus];
  const HealthIcon = health.icon;
  const lines: { label: string; value: number; kind?: "minus" | "total" | "final" }[] = [
    { label: "Faturamento bruto", value: r.grossRevenue, kind: "total" },
    { label: "Impostos", value: r.taxes, kind: "minus" },
    { label: "Taxas dos canais", value: r.channelFees, kind: "minus" },
    { label: "Custo dos produtos (CMV)", value: r.cmv, kind: "minus" },
    { label: "Logística e devoluções", value: r.logisticsAndReturns, kind: "minus" },
    { label: "Anúncios", value: r.adsSpend, kind: "minus" },
    { label: `Margem de contribuição (${pct(r.contributionMarginPct)})`, value: r.contributionMargin, kind: "total" },
    { label: "Custos fixos", value: r.fixedCosts, kind: "minus" },
    { label: `Lucro operacional (${pct(r.operatingMarginPct)})`, value: r.operatingProfit, kind: "total" },
    { label: "Pró-labore", value: r.proLabore, kind: "minus" },
    { label: "Sobra para reinvestir e reserva", value: r.reinvestmentAndReserve, kind: "final" },
  ];
  const variable = input.taxPct + input.channelFeesPct + input.cmvPct + input.logisticsAndReturnsPct + input.adsPct;

  return (
    <main className="space-y-5 px-4 pb-36 pt-4">
      <Link href="/calculadora" className="inline-flex items-center gap-1 text-sm font-black text-primary">
        <ArrowLeft size={16} strokeWidth={3} /> Calculadora
      </Link>
      <div className="flex items-center gap-3 rounded-3xl bg-gradient-to-br from-primary to-[#7C3AED] p-4 text-white">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
          <ChartColumn size={26} strokeWidth={2.4} />
        </span>
        <div>
          <h2 className="text-lg font-black leading-tight">{data.title}</h2>
          <p className="text-sm font-semibold text-white/85">{data.subtitle}</p>
        </div>
      </div>

      {/* Modelos */}
      <section>
        <h3 className="mb-2 px-1 text-xs font-black uppercase tracking-wider text-muted">Comece por um modelo</h3>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          {[...presets, ...(input.presetId === CUSTOM ? [input] : [])].map((p) => {
            const on = input.presetId === p.presetId;
            return (
              <button
                key={p.presetId}
                type="button"
                onClick={() => p.presetId !== CUSTOM && setInput(p)}
                className={cn(
                  "shrink-0 rounded-2xl border-2 border-b-4 px-3.5 py-2 text-sm font-extrabold transition-colors",
                  on ? "border-primary bg-primary-soft text-primary" : "border-line bg-white text-ink",
                )}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <p className="mt-2 px-1 text-xs font-semibold text-muted">Os modelos são exemplos para estudo. Troque pelos números da sua loja.</p>
      </section>

      {/* Resultado */}
      <motion.section layout className="overflow-hidden rounded-3xl border-2 border-line bg-white">
        <div className="flex items-center justify-between gap-3 p-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-muted">Lucro operacional / mês</p>
            <p className={cn("whitespace-nowrap text-3xl font-black tabular-nums", r.operatingProfit < 0 ? "text-danger" : "text-ink")}>{brl(r.operatingProfit)}</p>
            <p className="text-sm font-bold text-muted">{pct(r.operatingMarginPct)} do faturamento</p>
          </div>
          <span className={cn("flex shrink-0 items-center gap-1.5 rounded-2xl border-b-4 px-3 py-2 text-sm font-black", health.cls)}>
            <HealthIcon size={18} /> {health.label}
          </span>
        </div>
        <dl className="space-y-1.5 border-t border-line px-4 py-3 text-sm">
          {lines.map((l) => (
            <div
              key={l.label}
              className={cn(
                "flex items-center justify-between gap-3",
                l.kind === "total" && "border-t border-line pt-1.5",
                l.kind === "final" && "mt-1 rounded-xl bg-primary-soft px-2 py-1.5",
              )}
            >
              <dt className={cn(l.kind === "minus" ? "pl-2 font-semibold text-muted" : "font-black text-ink")}>
                {l.kind === "minus" ? "(−) " : l.kind === "final" ? "= " : ""}
                {l.label}
              </dt>
              <dd className={cn("whitespace-nowrap tabular-nums", l.kind === "minus" ? "font-bold text-muted" : "font-black", l.value < 0 ? "text-danger" : "text-ink")}>
                {brl(l.value)}
              </dd>
            </div>
          ))}
        </dl>
        <p className="flex gap-2 border-t border-line bg-xp-soft px-4 py-3 text-xs font-bold leading-snug text-xp-dark">
          <Lightbulb size={16} className="mt-0.5 shrink-0" />
          <span>{health.tip}</span>
        </p>
      </motion.section>

      {/* Ponto de equilíbrio */}
      <section className="rounded-3xl border-2 border-line bg-white p-4">
        <h3 className="flex items-center gap-1.5 text-sm font-black text-ink">
          <Target size={18} className="text-primary" /> Ponto de equilíbrio
        </h3>
        {r.contributionMarginPct > 0 && input.averageTicket > 0 ? (
          <div className="mt-2 space-y-1.5 text-sm font-semibold text-slate-600">
            <p>
              Para pagar os custos fixos: <b className="text-ink">{brl(r.breakEvenRevenue)}</b>/mês, uns{" "}
              <b className="text-ink">{int(r.breakEvenRevenue / input.averageTicket)} pedidos</b>.
            </p>
            <p>
              Com o seu pró-labore: <b className="text-ink">{brl(r.breakEvenWithProLabore)}</b>/mês, uns{" "}
              <b className="text-ink">{int(r.breakEvenWithProLabore / input.averageTicket)} pedidos</b>.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm font-bold text-danger">
            Os custos por venda somam {pct(variable)} do faturamento: cada pedido dá prejuízo antes mesmo dos custos fixos. Volume nenhum resolve isso.
          </p>
        )}
      </section>

      {/* Números */}
      <section className="space-y-3">
        <h3 className="px-1 text-xs font-black uppercase tracking-wider text-muted">Seus números do mês</h3>
        <div className="grid grid-cols-2 gap-2">
          <NumField label="Pedidos/mês" value={input.monthlyOrders} onChange={(v) => set({ monthlyOrders: Math.round(v) })} />
          <NumField label="Ticket médio" prefix="R$" value={input.averageTicket} onChange={(v) => set({ averageTicket: v })} />
        </div>
        <p className="px-1 text-xs font-extrabold uppercase tracking-wide text-muted">Custos por venda (% do faturamento)</p>
        <div className="grid grid-cols-2 gap-2">
          <NumField label="Imposto" suffix="%" value={input.taxPct} onChange={(v) => set({ taxPct: Math.min(v, 60) })} />
          <NumField label="Taxas dos canais" suffix="%" value={input.channelFeesPct} onChange={(v) => set({ channelFeesPct: Math.min(v, 60) })} />
          <NumField label="Custo do produto" suffix="%" value={input.cmvPct} onChange={(v) => set({ cmvPct: Math.min(v, 100) })} />
          <NumField
            label="Logística e devol."
            suffix="%"
            value={input.logisticsAndReturnsPct}
            onChange={(v) => set({ logisticsAndReturnsPct: Math.min(v, 60) })}
          />
          <NumField label="Anúncios" suffix="%" value={input.adsPct} onChange={(v) => set({ adsPct: Math.min(v, 60) })} />
        </div>
        <p className="px-1 text-xs font-extrabold uppercase tracking-wide text-muted">Custos do mês (R$)</p>
        <div className="grid grid-cols-2 gap-2">
          <NumField label="Custos fixos" prefix="R$" value={input.fixedCosts} onChange={(v) => set({ fixedCosts: v })} />
          <NumField label="Pró-labore" prefix="R$" value={input.proLabore} onChange={(v) => set({ proLabore: v })} />
        </div>
        <p className="px-1 text-xs font-semibold text-muted">
          Custos fixos: ERP, internet, contador, aluguel e equipe. Pró-labore: a retirada fixa do dono, que é custo da empresa, não lucro.
        </p>
      </section>
    </main>
  );
}
