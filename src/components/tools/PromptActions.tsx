"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { chatGptUrl } from "@/lib/content/commands";
import { playSfx } from "@/lib/sound";
import { cn } from "@/lib/tones";
import { buttonClass } from "@/components/ui/Button";

/**
 * "Ver o prompt" + "Abrir no ChatGPT" + "Copiar".
 * `onUse` recebe como a pessoa usou (para as métricas).
 */
export function PromptActions({
  text,
  onUse,
  compact,
  openLabel = "Abrir no ChatGPT",
  previewLabel = "Ver o prompt completo",
}: {
  text: string;
  onUse?: (how: "chatgpt" | "copy") => void;
  /** Botões lado a lado e menores (lista de fotos). */
  compact?: boolean;
  openLabel?: string;
  previewLabel?: string;
}) {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Sem permissão de área de transferência: mostra o texto para copiar na mão
      setShow(true);
      return;
    }
    playSfx("correct");
    onUse?.("copy");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-expanded={show}
        className="flex w-full items-center justify-between rounded-2xl bg-slate-50 px-3.5 py-2.5 text-sm font-black text-ink"
      >
        {previewLabel}
        <ChevronDown size={18} strokeWidth={3} className={cn("text-muted transition-transform", show && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {show && (
          <motion.pre
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-2 select-all overflow-hidden whitespace-pre-wrap break-words rounded-2xl border-2 border-dashed border-line bg-white px-3.5 py-3 font-sans text-[13px] font-semibold leading-relaxed text-ink"
          >
            {text}
          </motion.pre>
        )}
      </AnimatePresence>
      <div className={cn("mt-2.5", compact ? "grid grid-cols-2 gap-2" : "space-y-2")}>
        <a
          href={chatGptUrl(text)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onUse?.("chatgpt")}
          className={cn(buttonClass({ size: "md", full: true }), compact && "px-2 text-[13px]")}
        >
          <ExternalLink size={compact ? 16 : 18} strokeWidth={2.6} /> {compact ? "ChatGPT" : openLabel}
        </a>
        <button type="button" onClick={copy} className={cn(buttonClass({ variant: "white", size: "md", full: true }), compact && "px-2 text-[13px]")}>
          {copied ? (
            <>
              <Check size={compact ? 16 : 18} strokeWidth={3} className="text-success" /> Copiado!
            </>
          ) : (
            <>
              <Copy size={compact ? 16 : 18} strokeWidth={2.6} /> Copiar
            </>
          )}
        </button>
      </div>
    </div>
  );
}
