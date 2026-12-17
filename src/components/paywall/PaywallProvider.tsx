"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Check, Crown, Infinity as InfinityIcon, LockOpen, PartyPopper, Sparkles, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { appConfig } from "@/config/app.config";
import { brl } from "@/lib/game/pricing";
import { SQUARE_WIDTHS } from "@/lib/images";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/tones";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { useProgress } from "@/components/providers/ProgressProvider";

interface PaywallCtx {
  openPaywall: (reason?: string) => void;
}
const Ctx = createContext<PaywallCtx | null>(null);

export function usePaywall() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePaywall precisa do <PaywallProvider>");
  return c;
}

const BENEFITS = [
  { icon: LockOpen, title: "Todos os módulos liberados", text: "Ads, kits, curva ABC, live commerce e mais", cls: "bg-primary" },
  { icon: InfinityIcon, title: "Vidas ilimitadas", text: "Erre à vontade, aprenda no seu ritmo", cls: "bg-danger" },
  { icon: Calculator, title: "Calculadoras extras", text: "Margem, frete, kits e preço por marketplace", cls: "bg-success" },
  { icon: Sparkles, title: "Revisão inteligente", text: "Treinos focados nos seus pontos fracos", cls: "bg-xp" },
];

export function PaywallProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string | undefined>();
  const [plan, setPlan] = useState<"yearly" | "monthly">("yearly");
  const [joined, setJoined] = useState(false);
  const { progress, actions } = useProgress();

  const openPaywall = useCallback((r?: string) => {
    track("paywall_open", { props: { reason: r?.slice(0, 80) ?? "padrao" } });
    setReason(r);
    setJoined(false);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const value = useMemo(() => ({ openPaywall }), [openPaywall]);
  const { monthly, yearly, trialDays } = appConfig.pro;
  const savings = Math.round((1 - yearly / (monthly * 12)) * 100);
  const alreadyIn = progress?.pro.waitlist;

  return (
    <Ctx.Provider value={value}>
      {children}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] flex items-end justify-center">
            <motion.div className="absolute inset-0 bg-slate-900/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Plano Pro"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="relative flex max-h-[94dvh] w-full max-w-[430px] flex-col overflow-hidden rounded-t-[32px] bg-white"
            >
              {/* Hero */}
              <div className="relative overflow-hidden bg-gradient-to-br from-primary via-[#6D28D9] to-[#9333EA] px-6 pb-7 pt-6 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
                <div className="pointer-events-none absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-accent/30 blur-2xl" />
                <button onClick={() => setOpen(false)} aria-label="Fechar" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25">
                  <X size={18} strokeWidth={3} />
                </button>
                <motion.span initial={{ rotate: -20, scale: 0.4 }} animate={{ rotate: [-20, 8, 0], scale: 1 }} transition={{ duration: 0.6 }} className="inline-flex">
                  <ArtImage
                    src={appConfig.art.proHeader}
                    widths={SQUARE_WIDTHS}
                    sizes="96px"
                    width={800}
                    height={800}
                    className="h-24 w-24 rounded-3xl object-cover shadow-lg ring-2 ring-white/25"
                    fallback={
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl border-b-4 border-xp-dark bg-xp shadow-lg">
                        <Crown size={34} strokeWidth={2.4} />
                      </span>
                    }
                  />
                </motion.span>
                <h2 className="mt-4 text-[28px] font-black leading-tight">{appConfig.name} Pro</h2>
                <p className="mt-1 font-semibold text-white/85">{reason ?? "Acelera de verdade: tudo liberado, sem limite de vidas."}</p>
              </div>

              <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-4 pt-5">
                {joined || alreadyIn ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
                      <PartyPopper size={32} />
                    </span>
                    <h3 className="mt-4 text-xl font-black text-ink">Você tá na lista VIP! 🎉</h3>
                    <p className="mx-auto mt-2 max-w-[300px] font-semibold text-muted">
                      O Pro tá saindo do forno. Assim que abrir, você é o primeiro a saber — com {trialDays} dias grátis garantidos.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <ul className="space-y-3.5">
                      {BENEFITS.map((b, i) => (
                        <motion.li key={b.title} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.06 }} className="flex items-center gap-3">
                          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white", b.cls)}>
                            <b.icon size={22} strokeWidth={2.4} />
                          </span>
                          <div>
                            <p className="font-extrabold text-ink">{b.title}</p>
                            <p className="text-sm font-semibold text-muted">{b.text}</p>
                          </div>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-6 space-y-2.5">
                      {(
                        [
                          { id: "yearly", label: "Anual", price: `${brl(yearly / 12)}/mês`, sub: `${brl(yearly)} por ano`, tag: `-${savings}%` },
                          { id: "monthly", label: "Mensal", price: `${brl(monthly)}/mês`, sub: "Cancele quando quiser", tag: null },
                        ] as const
                      ).map((p) => {
                        const sel = plan === p.id;
                        return (
                          <button
                            key={p.id}
                            onClick={() => setPlan(p.id)}
                            className={cn(
                              "relative flex w-full items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-2",
                              sel ? "border-primary bg-primary-soft" : "border-line bg-white",
                            )}
                          >
                            <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border-2", sel ? "border-primary bg-primary text-white" : "border-slate-300")}>
                              {sel && <Check size={14} strokeWidth={3.5} />}
                            </span>
                            <span className="flex-1">
                              <span className="block font-extrabold text-ink">{p.label}</span>
                              <span className="block text-xs font-semibold text-muted">{p.sub}</span>
                            </span>
                            <span className="font-black text-ink">{p.price}</span>
                            {p.tag && <span className="absolute -top-2.5 right-4 rounded-full bg-accent-dark px-2 py-0.5 text-[11px] font-black text-white">{p.tag}</span>}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              <div className="border-t border-line px-6 pb-[max(env(safe-area-inset-bottom),18px)] pt-4">
                {joined || alreadyIn ? (
                  <Button full onClick={() => setOpen(false)}>
                    Voltar a aprender
                  </Button>
                ) : (
                  <>
                    <Button
                      full
                      variant="accent"
                      onClick={() => {
                        actions.joinProWaitlist();
                        setJoined(true);
                      }}
                    >
                      <Crown size={18} /> Quero ser Pro
                    </Button>
                    <p className="mt-2.5 text-center text-xs font-semibold text-muted">Lançamento em breve · entre na lista e ganhe {trialDays} dias grátis</p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}
