"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Swords, X } from "lucide-react";
import { useState } from "react";
import type { VisualBattleCard } from "@/lib/content/types";
import { SQUARE_WIDTHS } from "@/lib/images";
import { cn } from "@/lib/tones";
import { useImageState } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { VisualRenderer } from "@/components/visuals/Visuals";
import { ActivityLayout, Kicker, KickerIcon, Prompt, type ActivityProps } from "./shared";

export function VisualBattle({ card, onResult, locked }: ActivityProps<VisualBattleCard>) {
  const [selected, setSelected] = useState<"a" | "b" | null>(null);
  const [checked, setChecked] = useState(false);

  // Fotos reais só quando os dois anúncios têm foto carregada; senão, os dois ficam no desenho.
  const adSrc = (k: "a" | "b") => (card[k].visual.kind === "ad" ? card[k].visual.imageSrc : undefined);
  const bothAds = card.a.visual.kind === "ad" && card.b.visual.kind === "ad";
  const photoA = useImageState(adSrc("a"), SQUARE_WIDTHS, "180px");
  const photoB = useImageState(adSrc("b"), SQUARE_WIDTHS, "180px");
  const allowImage = !bothAds || (photoA === "ok" && photoB === "ok");

  const check = () => {
    if (!selected) return;
    setChecked(true);
    const correct = selected === card.correct;
    onResult({
      correct,
      explanation: correct ? card.explanation.correct : card.explanation.wrong,
      answer: `${card.correct.toUpperCase()} — ${card[card.correct].label}`,
    });
  };

  const side = (key: "a" | "b") => {
    const item = card[key];
    const isSel = selected === key;
    const isCorrect = checked && key === card.correct;
    const isWrong = checked && isSel && key !== card.correct;
    return (
      <motion.button
        type="button"
        key={key}
        disabled={checked}
        onClick={() => setSelected(key)}
        initial={{ opacity: 0, x: key === "a" ? -24 : 24 }}
        animate={isWrong ? { opacity: 1, x: [0, -6, 6, -4, 4, 0] } : { opacity: 1, x: 0, scale: isCorrect ? [1, 1.04, 1] : 1 }}
        transition={{ duration: 0.45 }}
        className={cn(
          "relative flex flex-col gap-2 rounded-3xl border-2 border-b-[5px] bg-white p-2 text-left",
          "transition-[transform,border-width] duration-75",
          !checked && "active:translate-y-1 active:border-b-2",
          !checked && !isSel && "border-line",
          !checked && isSel && "border-primary bg-primary-soft",
          isCorrect && "border-success bg-success-soft",
          isWrong && "border-danger bg-danger-soft",
          checked && !isCorrect && !isWrong && "border-line opacity-60",
        )}
      >
        <span className="flex items-center gap-1.5 px-1 pt-0.5">
          <span
            className={cn(
              "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black",
              isCorrect ? "bg-success text-white" : isWrong ? "bg-danger text-white" : isSel ? "bg-primary text-white" : "bg-slate-100 text-muted",
            )}
          >
            {isCorrect ? <Check size={14} strokeWidth={3.5} /> : isWrong ? <X size={14} strokeWidth={3.5} /> : key.toUpperCase()}
          </span>
          <span className="truncate text-[13px] font-extrabold text-ink">{item.label}</span>
        </span>
        <div className="pointer-events-none">
          <VisualRenderer visual={item.visual} compact allowImage={allowImage} />
        </div>
        <AnimatePresence>
          {checked && item.reveal && (
            <motion.p
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              transition={{ delay: key === card.correct ? 0.15 : 0.3, type: "spring", stiffness: 320, damping: 26 }}
              className={cn(
                "overflow-hidden rounded-xl px-2 py-1.5 text-center text-[11.5px] font-extrabold leading-snug",
                key === card.correct ? "bg-success-dark text-white" : "bg-slate-100 text-slate-600",
              )}
            >
              {item.reveal}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.button>
    );
  };

  return (
    <ActivityLayout
      footer={
        <Button full disabled={!selected || checked || locked} onClick={check}>
          Verificar
        </Button>
      }
    >
      <Prompt kicker={<Kicker icon={<KickerIcon icon={card.icon} fallback={Swords} />} label="Batalha visual" className="bg-accent-soft text-accent-dark" />}>
        {card.question}
      </Prompt>
      <div className={cn("relative grid grid-cols-2 gap-3", card.a.visual.kind === "option" && card.b.visual.kind === "option" ? "items-stretch" : "items-start")}>
        {side("a")}
        {side("b")}
        <span className="pointer-events-none absolute left-1/2 top-[3px] z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-bg bg-accent text-xs font-black text-white shadow-lg">
          VS
        </span>
      </div>
    </ActivityLayout>
  );
}
