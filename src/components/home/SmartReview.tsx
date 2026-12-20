"use client";

import { ChevronRight, Crown, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { canUseSmartReview } from "@/lib/access";
import { getIcon } from "@/lib/icons";
import { skillReport, SESSION_SIZE, type SkillReport } from "@/lib/review";
import { cn } from "@/lib/tones";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";

const pctText = (v: number) => `${Math.round(v * 100)}%`;

function detail(r: SkillReport) {
  const parts = [];
  if (r.pending) parts.push(`${r.pending} ${r.pending === 1 ? "erro pendente" : "erros pendentes"}`);
  if (r.accuracy !== undefined) parts.push(`${pctText(r.accuracy)} de acerto`);
  if (!parts.length) parts.push(`${r.available} ${r.available === 1 ? "card" : "cards"} para treinar`);
  return parts.join(" · ");
}

/** Revisão Inteligente: habilidades ordenadas do ponto mais fraco ao mais forte. */
export function SmartReview({ className }: { className?: string }) {
  const router = useRouter();
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  if (!progress) return null;
  const report = skillReport(progress);
  if (!report.length) return null;
  const allowed = canUseSmartReview(progress);
  const [top, ...rest] = report;
  const weak = top.weakness > 0;

  const train = (r: SkillReport) => {
    if (!allowed) return openPaywall("Revisão Inteligente: treinos focados nos seus pontos fracos.");
    router.push(`/revisar/praticar?skill=${r.skill}`);
  };
  const TopIcon = getIcon(top.icon);

  return (
    <section className={className}>
      <h3 className="mb-1 flex items-center gap-1.5 px-1 text-xs font-black uppercase tracking-wider text-muted">
        <Sparkles size={14} className="text-xp" /> Revisão Inteligente
        {!allowed && (
          <span className="inline-flex items-center gap-1 rounded-md bg-xp px-1.5 py-0.5 text-[10px] text-amber-950">
            <Crown size={10} /> PRO
          </span>
        )}
      </h3>
      <p className="mb-3 px-1 text-sm font-semibold text-muted">Treinos de {SESSION_SIZE} cards no que você mais precisa, com as aulas que já fez.</p>

      <button
        type="button"
        onClick={() => train(top)}
        className="relative w-full overflow-hidden rounded-3xl border-b-[6px] border-primary-dark bg-gradient-to-br from-primary to-[#7C3AED] p-4 text-left text-white transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-2"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <TopIcon size={26} strokeWidth={2.4} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-black uppercase tracking-wider text-white/75">{weak ? "Seu ponto fraco agora" : "Bora reforçar"}</p>
            <p className="text-lg font-black leading-tight">{top.label}</p>
            <p className="text-xs font-bold text-white/85">{detail(top)}</p>
          </div>
        </div>
        <span className="relative mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-white text-sm font-black uppercase tracking-wide text-primary">
          {allowed ? <Sparkles size={16} /> : <Crown size={16} />} Treinar agora
        </span>
      </button>

      {rest.length > 0 && (
        <ul className="mt-3 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
          {rest.map((r) => {
            const Icon = getIcon(r.icon);
            return (
              <li key={r.skill}>
                <button type="button" onClick={() => train(r)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-slate-50">
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl",
                      r.pending ? "bg-danger-soft text-danger" : "bg-primary-soft text-primary",
                    )}
                  >
                    <Icon size={20} strokeWidth={2.4} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-extrabold text-ink">{r.label}</span>
                    <span className="block text-xs font-semibold text-muted">{detail(r)}</span>
                    {r.accuracy !== undefined && (
                      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <span
                          className={cn("block h-full rounded-full", r.accuracy >= 0.8 ? "bg-success" : r.accuracy >= 0.6 ? "bg-xp" : "bg-danger")}
                          style={{ width: pctText(r.accuracy) }}
                        />
                      </span>
                    )}
                  </span>
                  {allowed ? <ChevronRight size={18} className="text-slate-400" /> : <Crown size={16} className="text-xp" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
