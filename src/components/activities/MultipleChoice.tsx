"use client";

import { motion } from "framer-motion";
import { Target } from "lucide-react";
import { useState } from "react";
import type { MultipleChoiceCard } from "@/lib/content/types";
import { getIcon } from "@/lib/icons";
import { Button } from "@/components/ui/Button";
import { VisualRenderer } from "@/components/visuals/Visuals";
import { ActivityLayout, Kicker, KickerIcon, LetterBadge, OptionButton, Prompt, type ActivityProps, type OptionState } from "./shared";

export function MultipleChoice({ card, onResult, locked }: ActivityProps<MultipleChoiceCard>) {
  const [selected, setSelected] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const stateOf = (id: string): OptionState => {
    if (!checked) return selected === id ? "selected" : "idle";
    if (id === card.correctId) return "correct";
    if (id === selected) return "wrong";
    return "dim";
  };

  const check = () => {
    if (!selected) return;
    setChecked(true);
    const correct = selected === card.correctId;
    onResult({
      correct,
      explanation: correct ? card.explanation.correct : card.explanation.wrong,
      answer: card.options.find((o) => o.id === card.correctId)?.text,
    });
  };

  return (
    <ActivityLayout
      footer={
        <Button full disabled={!selected || checked || locked} onClick={check}>
          Verificar
        </Button>
      }
    >
      <Prompt kicker={<Kicker icon={<KickerIcon icon={card.icon} fallback={Target} />} label="Quiz rápido" />}>{card.question}</Prompt>
      {card.visual && <div className="mb-5">{<VisualRenderer visual={card.visual} />}</div>}
      <div className="space-y-3">
        {card.options.map((o, i) => {
          const Icon = o.icon ? getIcon(o.icon) : null;
          const st = stateOf(o.id);
          return (
            <motion.div key={o.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
              <OptionButton
                state={st}
                disabled={checked}
                onClick={() => setSelected(o.id)}
                badge={<LetterBadge letter={String.fromCharCode(65 + i)} state={st} />}
              >
                <span className="flex items-center justify-between gap-2">
                  {o.text}
                  {Icon && <Icon size={18} className="shrink-0 opacity-50" />}
                </span>
              </OptionButton>
            </motion.div>
          );
        })}
      </div>
    </ActivityLayout>
  );
}
