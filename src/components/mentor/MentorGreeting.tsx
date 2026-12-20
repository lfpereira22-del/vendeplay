"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { track } from "@/lib/content/track";
import type { MentorMood } from "@/lib/content/types";
import { greeting } from "@/lib/mentor";
import { useProgress } from "@/components/providers/ProgressProvider";
import { MentorAvatar } from "@/components/ui/MentorAvatar";
import { RichText } from "@/components/ui/RichText";
import { useMentor } from "./MentorProvider";

/** Balão do mentor no topo da Trilha: fala conforme o momento; tocar abre a conversa. */
export function MentorGreeting() {
  const { progress } = useProgress();
  const { openMentor } = useMentor();
  const [say, setSay] = useState<{ text: string; mood: MentorMood } | null>(null);

  // Uma fala por visita à Trilha (não muda a cada ação)
  useEffect(() => {
    if (progress && !say) setSay(greeting(progress));
  }, [progress, say]);

  if (!progress || !say) return null;
  return (
    <motion.button
      type="button"
      onClick={openMentor}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      aria-label={`Conversar com o ${track.mentor.name}`}
      className="mx-4 mt-4 flex w-[calc(100%-2rem)] items-end gap-2.5 text-left"
    >
      <motion.span animate={{ rotate: [0, -6, 6, 0] }} transition={{ delay: 0.6, duration: 0.6 }} className="relative shrink-0">
        <MentorAvatar size={56} mood={say.mood} className="shadow-md" />
        <span className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-primary text-white">
          <MessageCircle size={12} strokeWidth={3} />
        </span>
      </motion.span>
      <span className="relative mb-1 flex-1 rounded-3xl rounded-bl-md border border-line bg-white px-4 py-2.5 shadow-[0_2px_0_var(--vp-line)]">
        <span className="block text-[15px] font-bold leading-snug text-slate-700">
          <RichText text={say.text} />
        </span>
        <span className="mt-0.5 block text-[11px] font-black uppercase tracking-wider text-primary">Toque pra conversar</span>
      </span>
    </motion.button>
  );
}
