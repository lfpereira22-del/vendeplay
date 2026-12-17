"use client";

import { motion } from "framer-motion";
import type { ChatPillCard } from "@/lib/content/types";
import { track } from "@/lib/content/track";
import { Button } from "@/components/ui/Button";
import { MentorAvatar } from "@/components/ui/MentorAvatar";
import { RichText } from "@/components/ui/RichText";
import { VisualRenderer } from "@/components/visuals/Visuals";
import { ActivityLayout, type ActivityProps } from "./shared";

export function ChatPill({ card, onContinue }: ActivityProps<ChatPillCard>) {
  return (
    <ActivityLayout
      footer={
        <Button full onClick={onContinue}>
          {card.cta ?? "Continuar"}
        </Button>
      }
    >
      <div className="flex items-end gap-3 pt-2">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 420, damping: 18 }}>
          <MentorAvatar size={56} className="shadow-md" />
        </motion.div>
        <div className="pb-1">
          <p className="text-sm font-extrabold text-ink">{track.mentor.name}</p>
          <p className="text-xs font-semibold text-muted">{track.mentor.role}</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.12, type: "spring", stiffness: 300, damping: 24 }}
        className="relative mt-3 rounded-3xl rounded-tl-md border border-line bg-white p-5 shadow-[0_2px_0_var(--vp-line)]"
      >
        <span className="absolute -top-2 left-6 h-4 w-4 rotate-45 border-l border-t border-line bg-white" />
        <p className="relative text-[17px] font-semibold leading-relaxed text-slate-700">
          <RichText text={card.message} />
        </p>
      </motion.div>

      {card.visual && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, type: "spring", stiffness: 260, damping: 24 }} className="mt-4">
          <VisualRenderer visual={card.visual} />
        </motion.div>
      )}
    </ActivityLayout>
  );
}
