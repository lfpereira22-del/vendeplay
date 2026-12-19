"use client";

import { motion } from "framer-motion";
import { CircleCheck, CircleX, Rocket, Zap } from "lucide-react";
import { useMemo } from "react";
import { appConfig } from "@/config/app.config";
import { cn } from "@/lib/tones";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { CalloutBox } from "@/components/ui/CalloutBox";
import type { ActivityResult } from "@/components/activities";

const RIGHT = ["Mandou bem!", "Isso aí!", "Show de bola!", "Na mosca!", "Arrasou!"];
const WRONG = ["Quase lá!", "Opa, não foi dessa vez", "Errar faz parte!", "Bora ajustar isso"];

export function FeedbackSheet({ result, onContinue, showXp = true }: { result: ActivityResult | null; onContinue: () => void; showXp?: boolean }) {
  // Se a explicação já abre com uma exclamação curta ("Na mosca!", "Opa, inverteu um passo!"),
  // ela vira o título — evita repetir "Na mosca! ... Na mosca!".
  const { title, body } = useMemo(() => {
    if (!result) return { title: "", body: "" };
    const m = result.explanation.match(/^([^.!?:\n]{2,32}!)\s+([\s\S]+)$/);
    if (m) return { title: m[1], body: m[2] };
    const list = result.correct ? RIGHT : WRONG;
    return { title: list[Math.floor(Math.random() * list.length)], body: result.explanation };
  }, [result]);

  const ok = result?.correct;

  return (
    <BottomSheet
      open={!!result}
      backdrop={false}
      dismissible={false}
      className={ok ? "bg-[color-mix(in_srgb,var(--vp-success)_14%,white)]" : "bg-[color-mix(in_srgb,var(--vp-danger)_12%,white)]"}
    >
      {result && (
        <div className="px-5 pt-5">
          <div className="flex items-start gap-3">
            <motion.span
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 16, delay: 0.05 }}
              className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white shadow-sm", ok ? "text-success" : "text-danger")}
            >
              {ok ? <CircleCheck size={30} strokeWidth={2.6} /> : <CircleX size={30} strokeWidth={2.6} />}
            </motion.span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className={cn("text-xl font-black", ok ? "text-success-dark" : "text-danger-dark")}>{title}</h3>
                {ok && showXp && (
                  <motion.span
                    initial={{ scale: 0, y: 8 }}
                    animate={{ scale: [0, 1.25, 1], y: 0 }}
                    transition={{ delay: 0.2, duration: 0.45 }}
                    className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-xp px-2.5 py-1 text-xs font-black text-amber-950"
                  >
                    <Zap size={12} className="fill-current" /> +{appConfig.game.xpPerCorrect} XP
                  </motion.span>
                )}
              </div>
              {!ok && result.answer && (
                <p className="mt-1 text-sm font-extrabold text-danger-dark">
                  {result.answerLabel ?? "Resposta certa"}: <span className="font-bold">{result.answer}</span>
                </p>
              )}
              <p className={cn("mt-1.5 text-[15px] font-semibold leading-snug", ok ? "text-success-dark/90" : "text-danger-dark/90")}>{body}</p>
            </div>
          </div>
          {result.tip && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-3 flex gap-2.5 rounded-2xl border border-xp/40 bg-white px-3 py-2.5"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-xp-soft text-xp-dark">
                <Rocket size={16} strokeWidth={2.6} aria-hidden />
              </span>
              <p className="text-sm font-semibold leading-snug text-slate-700">
                <span className="block text-[11px] font-black uppercase tracking-wider text-xp-dark">Para escalar</span>
                {result.tip}
              </p>
            </motion.div>
          )}
          {result.callout && <CalloutBox callout={result.callout} className="mt-3" delay={0.3} />}
          <Button full variant={ok ? "success" : "danger"} className="mt-5" onClick={onContinue} autoFocus>
            Continuar
          </Button>
        </div>
      )}
    </BottomSheet>
  );
}
