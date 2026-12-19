"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { appConfig } from "@/config/app.config";
import type { ChatPillCard } from "@/lib/content/types";
import { track } from "@/lib/content/track";
import { getIcon } from "@/lib/icons";
import { CARD_IMAGE_SIZES, webpSrcSet } from "@/lib/images";
import { Button } from "@/components/ui/Button";
import { CreatorAvatar } from "@/components/ui/CreatorAvatar";
import { MentorAvatar } from "@/components/ui/MentorAvatar";
import { RichText } from "@/components/ui/RichText";
import { VisualRenderer } from "@/components/visuals/Visuals";
import { ActivityLayout, type ActivityProps } from "./shared";
import { CalloutBox } from "@/components/ui/CalloutBox";

/** "/images/x.webp" → srcset com a versão leve "/images/x-800.webp" (se existir). */
export function ChatPill({ card: raw, onContinue }: ActivityProps<ChatPillCard>) {
  // Criador oculto: a fala passa para o mentor, com o texto alternativo do card
  const hideCreator = raw.speaker === "creator" && !appConfig.creator.visible;
  // Modo Criador ligado: fala do mentor com versão do criador passa a ser do criador
  const useCreatorVariant = raw.speaker !== "creator" && !!raw.creatorVariant && appConfig.creator.visible;
  const card: ChatPillCard = hideCreator
    ? { ...raw, speaker: "mentor", ...raw.mentorFallback }
    : useCreatorVariant
      ? { ...raw, speaker: "creator", ...raw.creatorVariant }
      : raw;
  const Icon = getIcon(card.icon ?? "message");
  const creator = card.speaker === "creator";
  const [imgState, setImgState] = useState<"loading" | "ok" | "fail">("loading");
  const imgRef = useRef<HTMLImageElement>(null);

  // Imagem já em cache antes da hidratação → marca como carregada
  useEffect(() => {
    const el = imgRef.current;
    if (el?.complete) setImgState(el.naturalWidth > 0 ? "ok" : "fail");
  }, [card.image]);

  return (
    <ActivityLayout
      footer={
        <Button full onClick={onContinue}>
          {card.cta ?? "Continuar"}
        </Button>
      }
    >
      {card.image && imgState !== "fail" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 8 }}
          animate={imgState === "ok" ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 8 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="mb-3 aspect-[2/1] overflow-hidden rounded-3xl bg-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={imgRef}
            src={card.image}
            srcSet={webpSrcSet(card.image)}
            sizes={CARD_IMAGE_SIZES}
            alt=""
            decoding="async"
            width={1200}
            height={675}
            onLoad={() => setImgState("ok")}
            onError={() => setImgState("fail")}
            className="h-full w-full object-cover"
          />
        </motion.div>
      )}

      <div className="flex items-end gap-3 pt-2">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 420, damping: 18 }}>
          {creator ? <CreatorAvatar size={56} className="shadow-md" /> : <MentorAvatar size={56} className="shadow-md" />}
        </motion.div>
        <div className="min-w-0 flex-1 pb-1">
          <p className="text-sm font-extrabold text-ink">{creator ? appConfig.creator.name : track.mentor.name}</p>
          <p className="text-xs font-semibold text-muted">{creator ? appConfig.creator.role : track.mentor.role}</p>
        </div>
        {card.badge && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.25, type: "spring", stiffness: 420, damping: 16 }}
            className="mb-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-dark px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-[0_2px_0_rgb(124_45_18)]"
          >
            <Icon size={12} strokeWidth={3} />
            {card.badge}
          </motion.span>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.12, type: "spring", stiffness: 300, damping: 24 }}
        className="relative mt-3 rounded-3xl rounded-tl-md border border-line bg-white p-5 shadow-[0_2px_0_var(--vp-line)]"
      >
        <span className="absolute -top-2 left-6 h-4 w-4 rotate-45 border-l border-t border-line bg-white" />
        {card.title && <h2 className="relative mb-2 text-[19px] font-black leading-tight text-ink">{card.title}</h2>}
        <p className="relative whitespace-pre-line text-[16px] font-semibold leading-relaxed text-slate-700">
          <RichText text={card.message} />
        </p>
      </motion.div>

      {card.callout && <CalloutBox callout={card.callout} className="mt-3" delay={0.3} />}

      {!card.callout && card.highlight && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 300, damping: 22 }}
          className="mt-3 flex items-start gap-3 rounded-2xl border-2 border-b-4 border-xp/40 bg-xp-soft p-3.5"
        >
          <motion.span
            initial={{ rotate: -20, scale: 0.6 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ delay: 0.45, type: "spring", stiffness: 380, damping: 12 }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-xp text-white"
          >
            <Lightbulb size={18} strokeWidth={2.6} />
          </motion.span>
          <p className="text-[14.5px] font-bold leading-snug text-xp-dark">
            <RichText text={card.highlight} strongClass="font-black text-xp-dark" />
          </p>
        </motion.div>
      )}

      {card.visual && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, type: "spring", stiffness: 260, damping: 24 }}
          className="mt-4"
        >
          <VisualRenderer visual={card.visual} />
        </motion.div>
      )}
    </ActivityLayout>
  );
}
