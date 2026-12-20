"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, ClipboardCheck, PackageCheck, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { track as analytics } from "@/lib/analytics";
import { track } from "@/lib/content/track";
import { dayKey } from "@/lib/progress/engine";
import { playSfx } from "@/lib/sound";
import { cn } from "@/lib/tones";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { ToolGate } from "@/components/tools/ToolGate";
import { Button } from "@/components/ui/Button";

export default function ChecklistPage() {
  return (
    <RequireOnboarding>
      <TopBar title="Checklist" />
      <ToolGate tool="checklist-expedicao">
        <Checklist />
      </ToolGate>
      <BottomNav />
    </RequireOnboarding>
  );
}

/** Salvo no aparelho: itens marcados do pacote atual e pacotes conferidos hoje. */
interface ChecklistState {
  day: string;
  checked: string[];
  packages: number;
}
const KEY = "vp:checklist:v1";

function load(): ChecklistState {
  const fresh = { day: dayKey(), checked: [], packages: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null") as ChecklistState | null;
    if (!s) return fresh;
    // Novo dia: zera a contagem de pacotes, mantém o pacote em andamento
    return s.day === fresh.day ? s : { ...s, day: fresh.day, packages: 0 };
  } catch {
    return fresh;
  }
}

function Checklist() {
  const data = track.tools?.checklist;
  const [s, setS] = useState<ChecklistState>({ day: "", checked: [], packages: 0 });
  const [ready, setReady] = useState(false);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    setS(load());
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch {}
  }, [s, ready]);

  if (!data) return null;
  const total = data.items.length;
  const done = data.items.filter((i) => s.checked.includes(i.id)).length;
  const complete = done === total;

  const toggle = (id: string) => {
    playSfx("tap");
    setS((cur) => ({ ...cur, checked: cur.checked.includes(id) ? cur.checked.filter((c) => c !== id) : [...cur.checked, id] }));
  };
  const nextPackage = () => {
    playSfx("correct");
    analytics("tool_use", { props: { tool: "checklist" } });
    setS((cur) => ({ ...cur, checked: [], packages: cur.packages + 1 }));
    setBump((b) => b + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="space-y-5 px-4 pb-36 pt-4">
      <Link href="/calculadora" className="inline-flex items-center gap-1 text-sm font-black text-primary">
        <ArrowLeft size={16} strokeWidth={3} /> Calculadora
      </Link>
      <div className="relative overflow-hidden rounded-3xl border-b-[6px] border-success-dark bg-success p-4 text-white">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <ClipboardCheck size={26} strokeWidth={2.4} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-black leading-tight">{data.title}</h2>
            <p className="text-sm font-semibold text-white/85">{data.subtitle}</p>
          </div>
        </div>
        <div className="relative mt-4 flex items-center justify-between rounded-2xl bg-white/15 px-3 py-2.5">
          <span className="flex items-center gap-2 text-sm font-extrabold">
            <PackageCheck size={18} /> Pacotes conferidos hoje
          </span>
          <motion.span key={bump} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="text-xl font-black tabular-nums">
            {s.packages}
          </motion.span>
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between px-1 text-xs font-black uppercase tracking-wider text-muted">
          <span>Pacote atual</span>
          <span className={complete ? "text-success" : undefined}>
            {done}/{total}
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <motion.div className="h-full rounded-full bg-success" initial={false} animate={{ width: `${(done / total) * 100}%` }} />
        </div>
      </div>

      {data.categories.map((cat) => {
        const items = data.items.filter((i) => i.category === cat.id);
        if (!items.length) return null;
        return (
          <section key={cat.id}>
            <h3 className="mb-2 px-1 text-xs font-black uppercase tracking-wider text-muted">{cat.label}</h3>
            <ul className="space-y-2">
              {items.map((item) => {
                const on = s.checked.includes(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => toggle(item.id)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-2xl border-2 border-b-4 p-3.5 text-left transition-[transform,border-width,background-color] duration-75 active:translate-y-0.5 active:border-b-2",
                        on ? "border-success/40 bg-success-soft" : "border-line bg-white",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors",
                          on ? "border-success bg-success text-white" : "border-slate-300 bg-white",
                        )}
                      >
                        {on && <Check size={17} strokeWidth={3.5} />}
                      </span>
                      <span className="min-w-0">
                        <span className={cn("block text-[15px] font-extrabold leading-snug", on ? "text-success-dark" : "text-ink")}>{item.title}</span>
                        <span className="mt-0.5 block text-[13px] font-semibold leading-snug text-muted">{item.detail}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <AnimatePresence>
        {complete && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <p className="mb-2 text-center text-sm font-extrabold text-success-dark">Pacote blindado! Pode fechar a caixa. ✅</p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="space-y-2">
        <Button full variant={complete ? "success" : "primary"} disabled={!complete} onClick={nextPackage}>
          <PackageCheck size={18} /> Próximo pacote
        </Button>
        {done > 0 && !complete && (
          <Button full variant="ghost" onClick={() => setS((cur) => ({ ...cur, checked: [] }))}>
            <RotateCcw size={16} /> Desmarcar tudo
          </Button>
        )}
      </div>
    </main>
  );
}
