"use client";

import { Crown, Lock, Swords } from "lucide-react";
import Link from "next/link";
import { canAccessTool, toolSource } from "@/lib/access";
import { allLessons } from "@/lib/content/track";
import type { ToolId } from "@/lib/content/types";
import { getIcon } from "@/lib/icons";
import { lessonStatus } from "@/lib/progress/engine";
import { TOOLS } from "@/lib/tools/registry";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";
import { Button } from "@/components/ui/Button";

/** Nome curto da aula que libera a ferramenta: "Chefão do Módulo 5", "Desafio de Escala 3". */
export function toolSourceName(tool: ToolId): string {
  const ref = toolSource(tool);
  if (!ref) return "a trilha";
  if (ref.lesson.kind === "boss") return ref.module.bonus ? "o Chefão do Bônus" : `o Chefão do Módulo ${ref.module.number}`;
  const n = allLessons.filter((r) => r.lesson.kind === "challenge").findIndex((r) => r.lesson.id === ref.lesson.id) + 1;
  return `o Desafio de Escala ${n}`;
}

/** Trava da ferramenta: ainda não conquistada (vença a aula) ou só no Pro. */
export function ToolGate({ tool, children }: { tool: ToolId; children: React.ReactNode }) {
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  if (!progress) return null;
  const check = canAccessTool(progress, tool);
  if (check.allowed) return <>{children}</>;

  const meta = TOOLS[tool];
  const Icon = getIcon(meta.icon);
  const src = toolSource(tool);
  const canPlay = src && ["current", "completed"].includes(lessonStatus(progress, src.lesson.id));

  return (
    <main className="flex flex-col items-center px-8 pb-36 pt-14 text-center">
      <span className="relative flex h-24 w-24 items-center justify-center rounded-[28px] border-b-[6px] border-slate-300 bg-slate-200 text-slate-400">
        <Icon size={46} strokeWidth={2.2} />
        <span className="absolute -bottom-2 -right-2 flex h-10 w-10 items-center justify-center rounded-full border-4 border-bg bg-slate-500 text-white">
          {check.reason === "pro_required" ? <Crown size={18} /> : <Lock size={18} strokeWidth={2.8} />}
        </span>
      </span>
      <h2 className="mt-6 text-2xl font-black text-ink">{meta.name}</h2>
      <p className="mt-1 font-semibold text-muted">{meta.subtitle}</p>
      <p className="mt-5 rounded-2xl bg-white p-4 text-[15px] font-bold leading-snug text-slate-600 ring-1 ring-line">
        {check.reason === "pro_required"
          ? `Você já conquistou esta ferramenta! Ela faz parte do Pro.`
          : `É o prêmio por vencer ${toolSourceName(tool)}. Continue a trilha para liberar.`}
      </p>
      <div className="mt-8 w-full space-y-2">
        {check.reason === "pro_required" ? (
          <Button full variant="accent" onClick={() => openPaywall(`Use o ${meta.name} no dia a dia da sua loja.`)}>
            <Crown size={18} /> Conhecer o Pro
          </Button>
        ) : canPlay && src ? (
          <Link href={`/licao/${src.lesson.id}`} className="block">
            <Button full variant="accent">
              <Swords size={18} /> Ir para o desafio
            </Button>
          </Link>
        ) : (
          <Link href="/" className="block">
            <Button full>Ver minha trilha</Button>
          </Link>
        )}
        <Link href="/calculadora" className="block">
          <Button full variant="ghost">
            Voltar
          </Button>
        </Link>
      </div>
    </main>
  );
}
