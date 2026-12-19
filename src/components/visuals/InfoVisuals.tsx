"use client";

import { Check } from "lucide-react";
import type { InfoVisual, OptionVisual } from "@/lib/content/types";
import { cn } from "@/lib/tones";
import { RichText } from "@/components/ui/RichText";

/** Cartão visual da Beta 2.0: o mesmo dado em 5 formatos (comparação, divisão, SKUs, funil e lista). */
export function InfoCard({ v }: { v: InfoVisual }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-3.5 text-left">
      <p className="font-extrabold leading-snug text-ink">{v.title}</p>
      <div className="mt-2.5">
        <InfoBody v={v} />
      </div>
      {v.caption && <p className="mt-2.5 text-center text-xs font-semibold text-muted">{v.caption}</p>}
    </div>
  );
}

function InfoBody({ v }: { v: InfoVisual }) {
  switch (v.variant) {
    case "comparison":
      return (
        <div className={cn("grid gap-2", v.items.length === 2 ? "grid-cols-2" : "grid-cols-1")}>
          {v.items.map((it, i) => {
            const strong = v.items.length === 2 && i === v.items.length - 1;
            return (
              <div key={it.title} className={cn("rounded-xl p-3", strong ? "bg-primary-soft" : "bg-slate-50")}>
                <p className="font-extrabold leading-tight text-ink">{it.title}</p>
                {it.subtitle && <p className="mt-1 text-xs font-semibold leading-snug text-muted">{it.subtitle}</p>}
                {it.highlight && <p className={cn("mt-1.5 text-xl font-black leading-tight", strong ? "text-primary" : "text-slate-500")}>{it.highlight}</p>}
              </div>
            );
          })}
        </div>
      );

    case "breakdown":
      return (
        <div className="divide-y divide-line rounded-xl border border-line">
          {v.items.map((it, i) => {
            const last = i === v.items.length - 1;
            return (
              <div key={it.title} className={cn("flex items-center justify-between gap-3 px-3 py-2", last && "bg-success-soft")}>
                <span className="min-w-0">
                  <span className={cn("block text-sm leading-snug", last ? "font-black text-success-dark" : "font-semibold text-slate-700")}>{it.title}</span>
                  {it.badge && <span className="text-[10.5px] font-black uppercase tracking-wider text-success">{it.badge}</span>}
                </span>
                {it.highlight && (
                  <span className={cn("shrink-0 whitespace-nowrap text-sm font-black tabular-nums", last ? "text-success-dark" : "text-ink")}>{it.highlight}</span>
                )}
              </div>
            );
          })}
        </div>
      );

    case "sku_grid":
      return (
        <div className="grid grid-cols-3 gap-1.5">
          {v.items.map((it) => (
            <div key={it.title} className="rounded-xl border-2 border-primary/20 bg-primary-soft px-1.5 py-2 text-center">
              <p className="font-mono text-[11.5px] font-black text-primary-dark">{it.title}</p>
              {it.subtitle && <p className="mt-0.5 text-[10.5px] font-bold text-muted">{it.subtitle}</p>}
            </div>
          ))}
        </div>
      );

    case "funnel":
      return (
        <div className="space-y-2">
          {v.items.map((it) => (
            <div key={it.title} className="rounded-xl bg-slate-50 p-3">
              <p className="font-extrabold text-ink">{it.title}</p>
              {it.subtitle && <p className="mt-0.5 font-mono text-xs font-bold text-muted">{it.subtitle}</p>}
              {it.highlight && <p className="mt-1.5 inline-block rounded-lg bg-primary-soft px-2 py-1 text-sm font-black text-primary">{it.highlight}</p>}
            </div>
          ))}
        </div>
      );

    case "checklist":
      return (
        <ul className="space-y-2.5">
          {v.items.map((it) => (
            <li key={it.title} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-white">
                <Check size={12} strokeWidth={3.5} />
              </span>
              <span className="min-w-0 text-sm leading-snug text-slate-700">
                <span className="font-black text-ink">{it.title}</span>
                {it.subtitle && (
                  <>
                    {": "}
                    <RichText text={it.subtitle} strongClass="font-extrabold text-ink" />
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      );
  }
}

/** Lado da Batalha Visual com uma estratégia: título, pontos e um número de destaque. */
export function OptionCard({ v }: { v: OptionVisual }) {
  return (
    <div className="flex h-full flex-col rounded-xl bg-slate-50 p-2.5 text-left">
      <p className="text-[13.5px] font-black leading-tight text-ink">{v.title}</p>
      <ul className="mt-2 flex-1 space-y-1.5">
        {v.details.map((d) => (
          <li key={d} className="flex items-start gap-1.5 text-[12px] font-semibold leading-snug text-slate-600">
            <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
            {d}
          </li>
        ))}
      </ul>
      {v.metric && <p className="mt-2 rounded-lg bg-white px-2 py-1 text-center text-[12px] font-black text-primary ring-1 ring-line">{v.metric}</p>}
    </div>
  );
}
