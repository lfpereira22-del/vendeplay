"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, ChevronDown, ChevronRight, Copy, Crown, ExternalLink, GraduationCap, Package, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { track as analytics } from "@/lib/analytics";
import { commandValuesFrom, emptyProduct, loadProducts } from "@/lib/content/ad-builder";
import { canUseCommand, chatGptUrl, commandLessonLabel, commands, fillCommand, getCommand } from "@/lib/content/commands";
import type { AdProduct, AiCommand } from "@/lib/content/types";
import { getIcon } from "@/lib/icons";
import { playSfx } from "@/lib/sound";
import { cn } from "@/lib/tones";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button, buttonClass } from "@/components/ui/Button";

export default function CommandsPage() {
  return (
    <RequireOnboarding>
      <TopBar title="Comandos" />
      <Commands />
      <BottomNav />
    </RequireOnboarding>
  );
}

/** O que a pessoa já digitou em cada comando fica salvo no aparelho (não vai para a nuvem). */
const KEY = "vp:commands:v1";
type Saved = Record<string, Record<string, string>>;

function loadSaved(): Saved {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Saved;
  } catch {
    return {};
  }
}

function Commands() {
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  const [cat, setCat] = useState<string>("todos");
  const [openId, setOpenId] = useState<string | null>(null);

  // ?c=<id> abre direto um comando (vem das Missões práticas)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("c");
    if (id && getCommand(id)) setOpenId(id);
  }, []);

  if (!commands) return null;
  const items = cat === "todos" ? commands.items : commands.items.filter((c) => c.category === cat);
  const current = openId ? getCommand(openId) : undefined;

  const open = (c: AiCommand) => {
    playSfx("tap");
    if (!canUseCommand(progress, c)) return openPaywall("Libere todos os Comandos de IA e o resto da trilha.");
    setOpenId(c.id);
  };

  return (
    <main className="space-y-5 px-4 pb-36 pt-4">
      <Link href="/calculadora" className="inline-flex items-center gap-1 text-sm font-black text-primary">
        <ArrowLeft size={16} strokeWidth={3} /> Calculadora
      </Link>

      <div className="relative overflow-hidden rounded-3xl border-b-[6px] border-primary-dark bg-primary p-4 text-white">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <Sparkles size={26} strokeWidth={2.4} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-black leading-tight">{commands.title}</h2>
            <p className="text-sm font-semibold text-white/85">{commands.subtitle}</p>
          </div>
        </div>
        <p className="relative mt-3 rounded-2xl bg-white/15 px-3 py-2.5 text-[13px] font-bold leading-snug">
          A fórmula de todos: diga <b>quem</b> a IA é, o <b>contexto</b>, a <b>tarefa</b> e o <b>formato</b> da resposta. Já vem pronta, é só preencher.
        </p>
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
        {[{ id: "todos", label: "Todos" }, ...commands.categories].map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            aria-pressed={cat === c.id}
            className={cn(
              "shrink-0 rounded-full border-2 px-3.5 py-1.5 text-sm font-black transition-colors",
              cat === c.id ? "border-primary bg-primary text-white" : "border-line bg-white text-muted",
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      {commands.categories
        .filter((c) => cat === "todos" || c.id === cat)
        .map((c) => {
          const list = items.filter((i) => i.category === c.id);
          if (!list.length) return null;
          return (
            <section key={c.id}>
              <h3 className="mb-2 px-1 text-xs font-black uppercase tracking-wider text-muted">{c.label}</h3>
              <ul className="space-y-2">
                {list.map((item) => (
                  <li key={item.id}>
                    <CommandRow item={item} locked={!canUseCommand(progress, item)} onOpen={() => open(item)} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

      <p className="px-2 text-center text-xs font-semibold leading-relaxed text-muted">
        A IA ajuda, mas pode errar. Confira preços, prazos e regras do marketplace antes de publicar ou responder.
      </p>

      <BottomSheet open={!!current} onClose={() => setOpenId(null)} className="max-h-[90dvh] overflow-y-auto">
        {current && <CommandSheet key={current.id} item={current} onClose={() => setOpenId(null)} />}
      </BottomSheet>
    </main>
  );
}

function CommandRow({ item, locked, onOpen }: { item: AiCommand; locked: boolean; onOpen: () => void }) {
  const Icon = getIcon(item.icon);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full items-center gap-3 rounded-2xl border-2 border-b-4 border-line bg-white p-3.5 text-left transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <Icon size={22} strokeWidth={2.4} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-black leading-tight text-ink">{item.title}</span>
        <span className="mt-0.5 block text-xs font-bold leading-snug text-muted">{item.subtitle}</span>
      </span>
      {locked ? (
        <span className="flex items-center gap-1 rounded-full bg-xp-soft px-2 py-1 text-[11px] font-black text-xp-dark">
          <Crown size={12} strokeWidth={3} /> Pro
        </span>
      ) : (
        <ChevronRight size={20} strokeWidth={3} className="text-slate-300" />
      )}
    </button>
  );
}

function CommandSheet({ item, onClose }: { item: AiCommand; onClose: () => void }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [showFull, setShowFull] = useState(false);
  const [copied, setCopied] = useState(false);
  const Icon = getIcon(item.icon);
  const lesson = commandLessonLabel(item);

  const [products, setProducts] = useState<AdProduct[]>([]);
  useEffect(() => {
    setValues(loadSaved()[item.id] ?? {});
    setProducts(loadProducts());
  }, [item.id]);
  // Produto salvo no Gerador de Anúncio: preenche os campos com o mesmo id
  const fillable = products.filter((p) => p.name.trim()).slice(0, 3);
  const mapsAny = item.fields.some((f) => f.id in commandValuesFrom(emptyProduct()));

  const text = useMemo(() => fillCommand(item, values), [item, values]);
  const filled = item.fields.filter((f) => values[f.id]?.trim()).length;

  const set = (id: string, v: string) => {
    const next = { ...values, [id]: v };
    setValues(next);
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...loadSaved(), [item.id]: next }));
    } catch {}
  };

  const fillFrom = (p: AdProduct) => {
    playSfx("tap");
    const from = commandValuesFrom(p);
    const next = { ...values };
    for (const f of item.fields) if (from[f.id]) next[f.id] = from[f.id];
    setValues(next);
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...loadSaved(), [item.id]: next }));
    } catch {}
  };

  const use = (how: "chatgpt" | "copy") => analytics("command_use", { props: { command: item.id, how, filled } });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Navegador sem permissão de área de transferência: seleciona o texto para copiar na mão
      setShowFull(true);
      return;
    }
    playSfx("correct");
    use("copy");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="px-5 pb-2 pt-6">
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_3px_0_var(--vp-primary-dark)]">
          <Icon size={24} strokeWidth={2.4} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-black leading-tight text-ink">{item.title}</p>
          <p className="text-sm font-semibold leading-snug text-muted">{item.subtitle}</p>
        </div>
      </div>

      {mapsAny && fillable.length > 0 && (
        <div className="mt-4">
          <span className="mb-1.5 block text-xs font-black uppercase tracking-wider text-muted">Preencher com um produto seu</span>
          <div className="flex flex-wrap gap-2">
            {fillable.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => fillFrom(p)}
                className="flex max-w-full items-center gap-1.5 rounded-full border-2 border-primary/30 bg-primary-soft px-3 py-1.5 text-sm font-black text-primary"
              >
                <Package size={14} strokeWidth={2.6} /> <span className="truncate">{p.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 space-y-3.5">
        {item.fields.map((f) => (
          <label key={f.id} className="block">
            <span className="mb-1 block text-xs font-black uppercase tracking-wider text-muted">{f.label}</span>
            {f.multiline ? (
              <textarea
                value={values[f.id] ?? ""}
                onChange={(e) => set(f.id, e.target.value)}
                placeholder={f.placeholder}
                rows={3}
                className="w-full resize-none rounded-2xl border-2 border-line bg-white px-3.5 py-3 text-[15px] font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
              />
            ) : (
              <input
                value={values[f.id] ?? ""}
                onChange={(e) => set(f.id, e.target.value)}
                placeholder={f.placeholder}
                className="h-12 w-full rounded-2xl border-2 border-line bg-white px-3.5 text-[15px] font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
              />
            )}
          </label>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setShowFull((s) => !s)}
        aria-expanded={showFull}
        className="mt-4 flex w-full items-center justify-between rounded-2xl bg-slate-50 px-3.5 py-3 text-sm font-black text-ink"
      >
        Ver o comando completo
        <ChevronDown size={18} strokeWidth={3} className={cn("text-muted transition-transform", showFull && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {showFull && (
          <motion.pre
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-2 select-all overflow-hidden whitespace-pre-wrap break-words rounded-2xl border-2 border-dashed border-line bg-white px-3.5 py-3 font-sans text-[13px] font-semibold leading-relaxed text-ink"
          >
            {text}
          </motion.pre>
        )}
      </AnimatePresence>

      {item.tip && <p className="mt-3 rounded-2xl bg-accent-soft px-3.5 py-2.5 text-[13px] font-bold leading-snug text-ink">💡 {item.tip}</p>}

      <div className="mt-5 space-y-2.5">
        <a href={chatGptUrl(text)} target="_blank" rel="noopener noreferrer" onClick={() => use("chatgpt")} className={buttonClass({ full: true })}>
          <ExternalLink size={20} strokeWidth={2.6} /> Abrir no ChatGPT
        </a>
        <Button full variant="white" onClick={copy}>
          {copied ? (
            <>
              <Check size={20} strokeWidth={3} className="text-success" /> Copiado! Cole em qualquer IA
            </>
          ) : (
            <>
              <Copy size={20} strokeWidth={2.6} /> Copiar o comando
            </>
          )}
        </Button>
      </div>

      <div className="mt-4 flex items-center justify-between">
        {lesson && item.lessonId ? (
          <Link href={`/licao/${item.lessonId}`} onClick={onClose} className="flex items-center gap-1.5 text-sm font-black text-primary">
            <GraduationCap size={16} strokeWidth={2.6} /> Aprenda na {lesson}
          </Link>
        ) : (
          <span />
        )}
        <button type="button" onClick={onClose} className="text-sm font-black text-muted">
          Fechar
        </button>
      </div>
    </div>
  );
}
