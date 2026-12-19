"use client";

import { motion } from "framer-motion";
import { BookOpen, ChevronRight, CircleCheck, Lightbulb, TriangleAlert, type LucideIcon } from "lucide-react";
import { createContext, useContext } from "react";
import type { Callout, CalloutType } from "@/lib/content/types";
import { cn } from "@/lib/tones";
import { RichText } from "./RichText";

/**
 * Os 4 selos da trilha. Cores fixas (não seguem o tema) para o selo ser
 * reconhecido em qualquer tela: amarelo = atalho, laranja = prejuízo,
 * índigo = tradução, verde = regra para guardar.
 */
const STYLES: Record<CalloutType, { title: string; icon: LucideIcon; box: string; badge: string; text: string; strong: string }> = {
  shortcut: {
    title: "Pulo do Gato",
    icon: Lightbulb,
    box: "border-[#FCD34D] bg-[#FEF3C7]",
    badge: "bg-[#D97706]",
    text: "text-[#78350F]",
    strong: "font-black text-[#92400E]",
  },
  warning: {
    title: "Olho no Prejuízo",
    icon: TriangleAlert,
    box: "border-[#FDBA74] bg-[#FFEDD5]",
    badge: "bg-[#EA580C]",
    text: "text-[#7C2D12]",
    strong: "font-black text-[#9A3412]",
  },
  translate: {
    title: "Traduzindo",
    icon: BookOpen,
    box: "border-[#C7D2FE] bg-[#EEF2FF]",
    badge: "bg-[#4F46E5]",
    text: "text-[#312E81]",
    strong: "font-black text-[#3730A3]",
  },
  takeaway: {
    title: "Guarde Isso",
    icon: CircleCheck,
    box: "border-[#A7F3D0] bg-[#ECFDF5]",
    badge: "bg-[#059669]",
    text: "text-[#064E3B]",
    strong: "font-black text-[#065F46]",
  },
};

export const CALLOUT_TITLES: Record<CalloutType, string> = Object.fromEntries(Object.entries(STYLES).map(([k, v]) => [k, v.title])) as Record<
  CalloutType,
  string
>;

/**
 * Quem sabe abrir um termo do Dicionário (sem sair da aula) se registra aqui.
 * Sem ninguém registrado, o selo "Traduzindo" aparece sem o link.
 */
export const GlossaryOpenerContext = createContext<((termId: string) => void) | null>(null);

export function CalloutBox({ callout, className, delay = 0 }: { callout: Callout; className?: string; delay?: number }) {
  const s = STYLES[callout.type];
  const Icon = s.icon;
  const openTerm = useContext(GlossaryOpenerContext);
  const linked = callout.type === "translate" && !!callout.glossaryTermId && !!openTerm;

  const body = (
    <>
      <motion.span
        initial={{ rotate: -20, scale: 0.6 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ delay: delay + 0.15, type: "spring", stiffness: 380, damping: 12 }}
        className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white", s.badge)}
      >
        <Icon size={18} strokeWidth={2.6} aria-hidden />
      </motion.span>
      <span className="min-w-0 flex-1">
        <span className={cn("block text-[11px] font-black uppercase tracking-wider", s.text)}>{callout.title ?? s.title}</span>
        <span className={cn("mt-0.5 block text-[14.5px] font-bold leading-snug", s.text)}>
          <RichText text={callout.body} strongClass={s.strong} />
        </span>
        {linked && <span className={cn("mt-1.5 block text-xs font-black underline underline-offset-2", s.text)}>Ver no Dicionário</span>}
      </span>
      {linked && <ChevronRight size={18} strokeWidth={3} className={cn("mt-1 shrink-0", s.text)} aria-hidden />}
    </>
  );

  const cls = cn("flex w-full items-start gap-3 rounded-2xl border-2 border-b-4 p-3.5 text-left", s.box, className);
  const motionProps = {
    initial: { opacity: 0, y: 14, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { delay, type: "spring" as const, stiffness: 300, damping: 22 },
  };

  return linked ? (
    <motion.button
      type="button"
      {...motionProps}
      onClick={() => openTerm!(callout.glossaryTermId!)}
      className={cn(cls, "transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2")}
    >
      {body}
    </motion.button>
  ) : (
    <motion.div {...motionProps} className={cls} role="note">
      {body}
    </motion.div>
  );
}
