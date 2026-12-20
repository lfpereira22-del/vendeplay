"use client";

import { ChevronRight, Lock } from "lucide-react";
import Link from "next/link";
import { canAccessTool } from "@/lib/access";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/tones";
import { TOOL_IDS, TOOLS } from "@/lib/tools/registry";
import { useProgress } from "@/components/providers/ProgressProvider";
import { toolSourceName } from "./ToolGate";

/** Atalhos das ferramentas desbloqueáveis (topo da Calculadora e Perfil). */
export function ToolsStrip({ className }: { className?: string }) {
  const { progress } = useProgress();
  if (!progress) return null;
  return (
    <section className={className}>
      <h3 className="mb-2 px-1 text-xs font-black uppercase tracking-wider text-muted">Suas ferramentas</h3>
      <div className="grid grid-cols-2 gap-2.5">
        {TOOL_IDS.map((id) => {
          const t = TOOLS[id];
          const Icon = getIcon(t.icon);
          const open = canAccessTool(progress, id).allowed;
          return (
            <Link
              key={id}
              href={t.href}
              className={cn(
                "flex flex-col gap-2 rounded-3xl border-2 border-b-4 p-3 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2",
                open ? "border-success-dark/30 bg-success-soft" : "border-line bg-white",
              )}
            >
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
