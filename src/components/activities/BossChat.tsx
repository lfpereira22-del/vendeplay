"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Info, ShieldCheck, Star, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { BossChatCard, BossRound } from "@/lib/content/types";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/tones";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { OptionButton, type ActivityProps, type OptionState } from "./shared";

type Reply = BossRound["options"][number];

function repColor(v: number) {
  if (v >= 70) return { bar: "bg-success", text: "text-success" };
  if (v >= 40) return { bar: "bg-xp", text: "text-xp-dark" };
  return { bar: "bg-danger", text: "text-danger" };
}

const DEFAULT_START = 60;
const DEFAULT_PASS = 70;

export function BossChat({
  card,
  onResult,
  locked,
  resumeKey,
  sharedReputation,
}: ActivityProps<BossChatCard>) {
  const passReputation = card.passReputation ?? DEFAULT_PASS;
  const multiRound = card.rounds.length > 1;
  const [round, setRound] = useState(0);
  const [shown, setShown] = useState(0);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [reputation, setReputation] = useState(
    card.startReputation ?? DEFAULT_START,
  );
  const [delta, setDelta] = useState<{ v: number; key: number } | null>(null);
  const lastResume = useRef(resumeKey);
  const scrollRef = useRef<HTMLDivElement>(null);

  const current = card.rounds[round];
  const answered = replies.length > round;
  const allShown = shown >= current.messages.length;
  const isLast = round === card.rounds.length - 1;
  const nextMsg = current.messages[shown];

  // Revela as mensagens da rodada uma a uma (com "digitando...")
  useEffect(() => {
    if (shown >= current.messages.length) return;
    const delay =
      current.messages[shown].from === "customer"
        ? shown === 0 && round === 0
          ? 500
          : 1000
        : 650;
    const t = setTimeout(() => setShown((s) => s + 1), delay);
    return () => clearTimeout(t);
  }, [shown, round, current.messages]);

  // Próxima rodada quando o usuário toca "Continuar" no feedback
  useEffect(() => {
    if (resumeKey === lastResume.current) return;
    lastResume.current = resumeKey;
    if (replies.length > round && round < card.rounds.length - 1) {
      setRound((r) => r + 1);
      setShown(0);
      setSelected(null);
    }
  }, [resumeKey, replies.length, round, card.rounds.length]);

  // Auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [shown, round, replies.length, selected]);

  const send = () => {
    const opt = current.options.find((o) => o.id === selected);
    if (!opt) return;
    const next = Math.max(0, Math.min(100, reputation + opt.reputation));
    setReplies((r) => [...r, opt]);
    setReputation(next);
    setDelta({ v: opt.reputation, key: Date.now() });
    onResult({
      correct: opt.correct,
      explanation: opt.feedback,
      answer: opt.correct
        ? undefined
        : current.options.find((o) => o.correct)?.text,
      stay: !isLast,
      callout: isLast ? card.callout : undefined,
      reputationDelta: opt.reputation,
      boss:
        isLast && !sharedReputation
          ? { reputation: next, passed: next >= passReputation }
          : undefined,
    });
  };

  const rc = repColor(reputation);
  const stars = Math.round(reputation / 20);

  const optState = (o: Reply): OptionState => {
    if (!answered) return selected === o.id ? "selected" : "idle";
    const chosen = replies[round];
    if (o.id === chosen.id) return o.correct ? "correct" : "wrong";
    return o.correct ? "correct" : "dim";
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Painel do Chefão */}
      <div className="mx-5 mb-2 rounded-3xl border border-line bg-white p-3.5 shadow-[0_2px_0_var(--vp-line)]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <ArtImage
              src={card.customer.avatar}
              alt={card.customer.name}
              width={384}
              height={384}
              className="h-11 w-11 rounded-full bg-slate-100 object-cover ring-2 ring-white"
              fallback={
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent to-danger text-sm font-black text-white">
                  {card.customer.initials}
                </span>
              }
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-success" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-extrabold text-ink">
              {card.customer.name}
            </p>
            <p className="truncate text-xs font-semibold text-muted">
              {card.customer.role ?? "Cliente"}
              {card.storeName && ` · ${card.storeName}`}
            </p>
          </div>
          {multiRound && (
            <span className="shrink-0 rounded-xl bg-accent-soft px-2.5 py-1 text-xs font-black text-accent-dark">
              Rodada {round + 1}/{card.rounds.length}
            </span>
          )}
        </div>

        {!sharedReputation && (
          <div className="mt-3">
            <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
              <span className="flex items-center gap-1 text-slate-600">
                <ShieldCheck size={14} className={rc.text} strokeWidth={2.6} />{" "}
                Reputação da Loja
              </span>
              <span className="relative flex items-center gap-1.5">
                <span className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={
                        i < stars ? "fill-xp text-xp" : "text-slate-300"
                      }
                    />
                  ))}
                </span>
                <span className={rc.text}>{reputation}%</span>
                <AnimatePresence>
                  {delta && (
                    <motion.span
                      key={delta.key}
                      initial={{ opacity: 0, y: 6, scale: 0.6 }}
                      animate={{ opacity: [0, 1, 1, 0], y: -22, scale: 1 }}
                      transition={{ duration: 1.4 }}
                      className={cn(
                        "absolute -right-1 -top-1 rounded-full px-1.5 text-[11px] font-black text-white",
                        delta.v >= 0 ? "bg-success" : "bg-danger",
                      )}
                    >
                      {delta.v > 0 ? `+${delta.v}` : delta.v}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </div>
            <div className="relative h-3.5 overflow-hidden rounded-full bg-line">
              <motion.div
                className={cn("h-full rounded-full", rc.bar)}
                initial={false}
                animate={{ width: `${reputation}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
              />
              <span
                className="absolute inset-y-0 w-0.5 bg-ink/40"
                style={{ left: `${passReputation}%` }}
                title="Mínimo para vencer"
              />
            </div>
          </div>
        )}

        {multiRound && (
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {card.rounds.map((r, i) => {
              const Icon = getIcon(r.icon);
              const res = replies[i];
              return (
                <div
                  key={r.id}
                  className={cn(
                    "flex items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-[11px] font-extrabold",
                    res
                      ? res.correct
                        ? "bg-success-soft text-success-dark"
                        : "bg-danger-soft text-danger-dark"
                      : i === round
                        ? "bg-primary-soft text-primary"
                        : "bg-slate-100 text-slate-400",
                  )}
                >
                  {res ? (
                    res.correct ? (
                      <Check size={12} strokeWidth={3.5} />
                    ) : (
                      <X size={12} strokeWidth={3.5} />
                    )
                  ) : (
                    <Icon size={12} strokeWidth={2.8} />
                  )}
                  <span className="truncate">{r.title}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Conversa */}
      <div
        ref={scrollRef}
        className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-5 pb-4 pt-2"
      >
        <div className="flex flex-col gap-2.5">
          {card.rounds.slice(0, round + 1).map((r, ri) => {
            const msgs = ri < round ? r.messages : r.messages.slice(0, shown);
            return (
              <div key={r.id} className="flex flex-col gap-2.5">
                {ri > 0 && (
                  <div className="my-1 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span className="h-px flex-1 bg-line" /> {r.title}{" "}
                    <span className="h-px flex-1 bg-line" />
                  </div>
                )}
                {msgs.map((m, mi) =>
                  m.from === "system" ? (
                    <motion.div
                      key={`${r.id}-${mi}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mx-auto flex max-w-[92%] items-start gap-1.5 rounded-2xl bg-xp-soft px-3 py-2 text-center text-[12.5px] font-bold text-xp-dark"
                    >
                      <Info
                        size={14}
                        className="mt-0.5 shrink-0"
                        strokeWidth={2.6}
                      />
                      {m.text}
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`${r.id}-${mi}`}
                      initial={{ opacity: 0, y: 10, x: -10 }}
                      animate={{ opacity: 1, y: 0, x: 0 }}
                      className="max-w-[84%] self-start rounded-3xl rounded-bl-md border border-line bg-white px-4 py-2.5 text-[15px] font-semibold leading-snug text-ink shadow-[0_2px_0_var(--vp-line)]"
                    >
                      {m.text}
                    </motion.div>
                  ),
                )}
                {replies[ri] && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, x: 10 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    className={cn(
                      "max-w-[84%] self-end rounded-3xl rounded-br-md px-4 py-2.5 text-[15px] font-semibold leading-snug text-white",
                      replies[ri].correct ? "bg-primary" : "bg-slate-500",
                    )}
                  >
                    {replies[ri].text}
                  </motion.div>
                )}
                {replies[ri]?.reaction && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, x: -10 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    transition={{ delay: ri === round ? 0.7 : 0 }}
                    className={cn(
                      "max-w-[84%] self-start rounded-3xl rounded-bl-md border px-4 py-2.5 text-[15px] font-semibold leading-snug shadow-[0_2px_0_var(--vp-line)]",
                      replies[ri].correct ? "border-success/30 bg-success-soft text-success-dark" : "border-danger/30 bg-danger-soft text-danger-dark",
                    )}
                  >
                    {replies[ri].reaction}
                  </motion.div>
                )}
              </div>
            );
          })}

          {!allShown && nextMsg?.from === "customer" && (
            <div className="flex w-16 items-center justify-center gap-1 self-start rounded-3xl rounded-bl-md border border-line bg-white px-3 py-3">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-2 w-2 rounded-full bg-slate-400"
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </div>
          )}

          {allShown && !answered && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 space-y-2.5"
            >
              <p className="text-xs font-extrabold uppercase tracking-wider text-muted">
                Sua resposta
              </p>
              {current.options.map((o) => (
                <OptionButton
                  key={o.id}
                  state={optState(o)}
                  onClick={() => setSelected(o.id)}
                  className="py-3 text-[14px]"
                >
                  {o.text}
                </OptionButton>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      <div className="border-t border-line bg-bg/90 px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-4 backdrop-blur">
        <Button
          full
          disabled={!selected || answered || locked || !allShown}
          onClick={send}
        >
          Enviar resposta
        </Button>
      </div>
    </div>
  );
}
