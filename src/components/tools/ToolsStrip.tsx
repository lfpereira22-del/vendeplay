"use client";

import { ChevronRight, Lock, Sparkles, Target, WandSparkles } from "lucide-react";
import Link from "next/link";
import { canAccessTool } from "@/lib/access";
import { adBuilder } from "@/lib/content/ad-builder";
import { commands } from "@/lib/content/commands";
import { missionCounts } from "@/lib/content/missions";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/tones";
import { TOOL_IDS, TOOLS } from "@/lib/tools/registry";
import { useProgress } from "@/components/providers/ProgressProvider";
import { toolSourceName } from "./ToolGate";

const CARD = "flex flex-col gap-2 rounded-3xl border-2 border-b-4 p-3 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2";

/** Missões práticas: quantas já foram feitas. */
function MissionsTile() {
  const { progress } = useProgress();
  const { done, total } = missionCounts(progress);
  if (!total) return null;
  return (
    <Link href="/missoes" className={cn(CARD, "border-accent/30 bg-accent-soft")}>
      <span className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent text-white">
          <Target size={22} strokeWidth={2.4} />
        </span>
        <ChevronRight size={18} className="text-accent-dark" />
      </span>
      <span className="text-sm font-black leading-tight text-ink">Missões práticas</span>
      <span className="text-[11px] font-bold leading-snug text-muted">
        {done} de {total} feitas
      </span>
    </Link>
  );
}

/** Atalhos das ferramentas: Comandos de IA, Missões e as desbloqueáveis (topo da Calculadora e Perfil). */
export function ToolsStrip({ className }: { className?: string }) {
  const { progress } = useProgress();
  if (!progress) return null;
  return (
    <section className={className}>
      <h3 className="mb-2 px-1 text-xs font-black uppercase tracking-wider text-muted">Suas ferramentas</h3>
      <div className="grid grid-cols-2 gap-2.5">
        {adBuilder && (
          <Link
            href="/calculadora/anuncio"
            className={cn(
              CARD,
              "col-span-2 flex-row items-center gap-3 border-primary-dark/30 bg-gradient-to-br from-primary to-[color-mix(in_srgb,var(--vp-primary)_55%,var(--vp-accent))] text-white",
            )}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/20">
              <WandSparkles size={24} strokeWidth={2.4} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-black leading-tight">Gerador de Anúncio</span>
              <span className="block text-[11px] font-bold leading-snug text-white/85">Título, descrição, fotos e vídeo com IA</span>
            </span>
            <ChevronRight size={20} className="text-white/80" />
          </Link>
        )}
        {commands && (
          <Link href="/calculadora/comandos" className={cn(CARD, "border-primary/25 bg-primary-soft")}>
            <span className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-white">
                <Sparkles size={22} strokeWidth={2.4} />
              </span>
              <ChevronRight size={18} className="text-primary" />
            </span>
            <span className="text-sm font-black leading-tight text-ink">{commands.title}</span>
            <span className="text-[11px] font-bold leading-snug text-muted">{commands.items.length} comandos prontos</span>
          </Link>
        )}
        <MissionsTile />
        {TOOL_IDS.map((id) => {
          const t = TOOLS[id];
          const Icon = getIcon(t.icon);
          const open = canAccessTool(progress, id).allowed;
          return (
            <Link key={id} href={t.href} className={cn(CARD, open ? "border-success-dark/30 bg-success-soft" : "border-line bg-white")}>
              <span className="flex items-center justify-between">
                <span className={cn("flex h-10 w-10 items-center justify-center rounded-2xl", open ? "bg-success text-white" : "bg-slate-100 text-slate-400")}>
                  <Icon size={22} strokeWidth={2.4} />
                </span>
                {open ? <ChevronRight size={18} className="text-success-dark" /> : <Lock size={16} className="text-slate-400" />}
              </span>
              <span className="text-sm font-black leading-tight text-ink">{t.name}</span>
              <span className="text-[11px] font-bold leading-snug text-muted">{open ? "Liberada" : `Vença ${toolSourceName(id)}`}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
