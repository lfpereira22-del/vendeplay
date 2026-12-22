"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Crown, Infinity as InfinityIcon, LockOpen, PartyPopper, Pencil, Sparkles, Wrench, X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { appConfig, type ProPlanId } from "@/config/app.config";
import { brl } from "@/lib/game/pricing";
import { SQUARE_WIDTHS } from "@/lib/images";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/tones";
import { formatPhone, savedWaitlist, sendWaitlist, validEmail, validName, validPhone } from "@/lib/waitlist";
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
  { icon: LockOpen, title: "A trilha inteira liberada", text: "Módulo 4 completo, o bônus de Live Commerce e as Fases 3 e 4: operação, Ads, DRE e escala", cls: "bg-primary" },
  { icon: InfinityIcon, title: "Vidas ilimitadas", text: "Erre à vontade, aprenda no seu ritmo", cls: "bg-danger" },
  { icon: Sparkles, title: "Revisão Inteligente", text: "Treinos focados nos seus pontos fracos", cls: "bg-xp" },
  { icon: Wrench, title: "Ferramentas de prêmio", text: "Checklist Anti-Erro de expedição e Simulador de DRE & Escala", cls: "bg-success" },
];

/** O que continua grátis (mostrado embaixo dos benefícios). */
const FREE_NOTE =
  "Grátis pra sempre: Fases 0 e 1, Módulo 3, a Aula 4.1 de degustação, a 1ª aula de Live Commerce, o Dicionário e a Calculadora de Preço.";

export function PaywallProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string | undefined>();
  const [plan, setPlan] = useState<ProPlanId>("yearly");
  const [view, setView] = useState<"pitch" | "form" | "done">("pitch");
  const { actions } = useProgress();

  const openPaywall = useCallback((r?: string) => {
    track("paywall_open", { props: { reason: r?.slice(0, 80) ?? "padrao" } });
    setReason(r);
    // Já mandou o cadastro neste aparelho: mostra a confirmação
    setView(savedWaitlist()?.sent ? "done" : "pitch");
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const value = useMemo(() => ({ openPaywall }), [openPaywall]);
  const { plans, trialDays } = appConfig.pro;
  // Desconto de cada plano em relação ao mais caro (o sem fidelidade)
  const fullPrice = Math.max(...plans.map((p) => p.monthly));
  const planCards = plans.map((p) => {
    const off = Math.round((1 - p.monthly / fullPrice) * 100);
    return {
      id: p.id,
      label: p.label,
      price: brl(p.monthly),
      sub: p.minMonths > 1 ? `Mínimo de ${p.minMonths} meses · ${brl(p.monthly * p.minMonths)} no período` : "Mínimo de 1 mês · cancele quando quiser",
      tag: off > 0 ? (p.minMonths >= 12 ? `Mais vantajoso · -${off}%` : `-${off}%`) : null,
    };
  });

  return (
    <Ctx.Provider value={value}>
      {children}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[60] flex items-end justify-center">
            <motion.div
              className="absolute inset-0 bg-slate-900/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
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
              <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-primary via-[#6D28D9] to-[#9333EA] px-6 pb-7 pt-6 text-white">
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10" />
                <div className="pointer-events-none absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-accent/30 blur-2xl" />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fechar"
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                >
                  <X size={18} strokeWidth={3} />
                </button>
                {view === "form" ? (
                  <>
                    <h2 className="pr-10 text-2xl font-black leading-tight">Lista VIP do Pro</h2>
                    <p className="mt-1 text-sm font-semibold text-white/85">Seja avisado primeiro e ganhe {trialDays} dias grátis no lançamento.</p>
                  </>
                ) : (
                  <>
                    <motion.span
                      initial={{ rotate: -20, scale: 0.4 }}
                      animate={{ rotate: [-20, 8, 0], scale: 1 }}
                      transition={{ duration: 0.6 }}
                      className="inline-flex"
                    >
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
                  </>
                )}
              </div>

              <div className="no-scrollbar flex-1 overflow-y-auto px-6 pb-4 pt-5">
                {view === "form" ? (
                  <WaitlistForm
                    plan={plan}
                    context={reason}
                    onDone={() => {
                      actions.joinProWaitlist();
                      setView("done");
                    }}
                  />
                ) : view === "done" ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
                      <PartyPopper size={32} />
                    </span>
                    <h3 className="mt-4 text-xl font-black text-ink">Você tá na lista VIP! 🎉</h3>
                    <p className="mx-auto mt-2 max-w-[300px] font-semibold text-muted">
                      O Pro tá saindo do forno. Assim que abrir, a gente te chama no WhatsApp, com {trialDays} dias grátis garantidos.
                    </p>
                    <button
                      type="button"
                      onClick={() => setView("form")}
                      className="mx-auto mt-4 flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-black text-primary hover:bg-primary-soft"
                    >
                      <Pencil size={15} strokeWidth={2.6} /> Corrigir meus dados
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <ul className="space-y-3.5">
                      {BENEFITS.map((b, i) => (
                        <motion.li
                          key={b.title}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + i * 0.06 }}
                          className="flex items-center gap-3"
                        >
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

                    <p className="mt-4 rounded-2xl bg-slate-50 p-3 text-xs font-semibold leading-snug text-muted">{FREE_NOTE}</p>

                    <div className="mt-5 space-y-2.5">
                      {planCards.map((p) => {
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
                            <span
                              className={cn(
                                "flex h-6 w-6 items-center justify-center rounded-full border-2",
                                sel ? "border-primary bg-primary text-white" : "border-slate-300",
                              )}
                            >
                              {sel && <Check size={14} strokeWidth={3.5} />}
                            </span>
                            <span className="flex-1">
                              <span className="block font-extrabold text-ink">{p.label}</span>
                              <span className="block text-xs font-semibold text-muted">{p.sub}</span>
                            </span>
                            <span className="shrink-0 text-right">
                              <span className="block font-black leading-tight text-ink">{p.price}</span>
                              <span className="block text-[11px] font-bold text-muted">por mês</span>
                            </span>
                            {p.tag && (
                              <span className="absolute -top-2.5 right-4 rounded-full bg-accent-dark px-2 py-0.5 text-[11px] font-black text-white">
                                {p.tag}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              <div className="border-t border-line px-6 pb-[max(env(safe-area-inset-bottom),18px)] pt-4">
                {view === "done" ? (
                  <Button full onClick={() => setOpen(false)}>
                    Voltar a aprender
                  </Button>
                ) : view === "form" ? (
                  <>
                    <Button key="enviar" full variant="accent" type="submit" form="waitlist-form">
                      <Crown size={18} /> Entrar na lista VIP
                    </Button>
                    <button
                      type="button"
                      onClick={() => setView("pitch")}
                      className="mt-1.5 w-full py-1.5 text-center text-sm font-bold text-muted hover:text-ink"
                    >
                      Voltar
                    </button>
                  </>
                ) : (
                  <>
                    {/* key diferente: senão o mesmo <button> vira "submit" no meio do clique e envia o formulário vazio */}
                    <Button key="abrir-form" full variant="accent" onClick={() => setView("form")}>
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

/* ------------------------- formulário da lista ------------------------- */

function Field({ label, error, children, optional }: { label: string; error?: string | false; children: React.ReactNode; optional?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-extrabold text-ink">
        {label} {optional && <span className="font-semibold text-muted">(opcional)</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs font-bold text-danger">{error}</span>}
    </label>
  );
}

const inputCls = (bad?: boolean | string) =>
  cn(
    "w-full rounded-2xl border-2 bg-white px-4 py-3 text-[16px] font-semibold text-ink outline-none transition placeholder:font-medium placeholder:text-slate-400 focus:border-primary",
    bad ? "border-danger" : "border-line",
  );

function WaitlistForm({ plan, context, onDone }: { plan: ProPlanId; context?: string; onDone: () => void }) {
  const saved = typeof window !== "undefined" ? savedWaitlist() : null;
  const [name, setName] = useState(saved?.name ?? "");
  const [phone, setPhone] = useState(saved?.whatsapp ? formatPhone(saved.whatsapp) : "");
  const [email, setEmail] = useState(saved?.email ?? "");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [tried, setTried] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const errs = {
    name: !validName(name) && "Conta pra gente seu nome.",
    phone: !validPhone(phone) && "WhatsApp com DDD, ex.: (11) 91234-5678.",
    email: !validEmail(email) && "Confere o e-mail? Ex.: voce@gmail.com",
    consent: !consent && "Marque para a gente poder te avisar.",
  };
  const ok = !Object.values(errs).some(Boolean);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    setFailed(false);
    if (!ok || sending) return;
    setSending(true);
    try {
      await sendWaitlist({ name, whatsapp: phone, email, comment, plan, context: context?.slice(0, 64) ?? "padrao" });
      onDone();
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <form id="waitlist-form" onSubmit={submit} noValidate className="space-y-3.5 pb-1">
      <Field label="Nome" error={tried && errs.name}>
        <input
          className={inputCls(tried && errs.name)}
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          placeholder="Como podemos te chamar?"
          maxLength={80}
        />
      </Field>
      <Field label="WhatsApp" error={tried && errs.phone}>
        <input
          className={inputCls(tried && errs.phone)}
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="(11) 91234-5678"
        />
      </Field>
      <Field label="E-mail" error={tried && errs.email}>
        <input
          className={inputCls(tried && errs.email)}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          placeholder="voce@email.com"
          maxLength={120}
        />
      </Field>
      <Field label="Comentário" optional>
        <textarea
          className={cn(inputCls(), "min-h-[84px] resize-none")}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="O que você mais quer aprender ou ter no Pro?"
          maxLength={1000}
        />
      </Field>
      <label className="flex cursor-pointer items-start gap-2.5 rounded-2xl bg-slate-50 p-3">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--vp-primary)]"
        />
        <span className="text-[13px] font-semibold leading-snug text-slate-600">
          Aceito receber contato do {appConfig.name} por WhatsApp e e-mail sobre o lançamento do Pro. Meus dados não serão compartilhados.
        </span>
      </label>
      {tried && errs.consent && <p className="-mt-2 text-xs font-bold text-danger">{errs.consent}</p>}
      {failed && (
        <p role="alert" className="rounded-2xl bg-danger/10 p-3 text-center text-sm font-bold text-danger">
          Não deu pra enviar agora. Confere a internet e tenta de novo.
        </p>
      )}
      {sending && <p className="text-center text-sm font-bold text-muted">Enviando…</p>}
    </form>
  );
}
