"use client";

import { MessageCircleHeart } from "lucide-react";
import Link from "next/link";
import { appConfig } from "@/config/app.config";
import { cn } from "@/lib/tones";
import { useFeedback } from "@/components/feedback/FeedbackProvider";

/** Ano do direito autoral (do lançamento até o ano atual). */
const SINCE = 2026;
const year = new Date().getFullYear();
export const COPYRIGHT_YEARS = year > SINCE ? `${SINCE}–${year}` : `${SINCE}`;

/** Rodapé discreto no fim das telas: fase do app + assinatura + direitos + atalho de feedback. */
export function AppFooter({ className, feedback = true }: { className?: string; feedback?: boolean }) {
  const { stage, version, author } = appConfig.release;
  const { openFeedback } = useFeedback();
  return (
    <div className={cn("flex flex-col items-center gap-2 px-4 text-center", className)}>
      {feedback && (
        <button
          type="button"
          onClick={() => openFeedback({ context: "rodape" })}
          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-black text-primary transition hover:bg-primary-soft"
        >
          <MessageCircleHeart size={17} strokeWidth={2.4} /> Dar feedback do beta
        </button>
      )}
      <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-xs font-bold text-slate-500">
        <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-accent-dark">Beta</span>
        <span>
          {appConfig.name} · {stage} {version}
          {appConfig.creator.visible && (
            <>
              {" "}
              · por{" "}
              <Link href="/sobre" className="text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary">
                {author}
              </Link>
            </>
          )}
        </span>
      </div>
      <p className="text-[11px] font-semibold leading-snug text-slate-400">
        © {COPYRIGHT_YEARS} {appConfig.name} · Feito por {author} · Todos os direitos reservados ·{" "}
        <Link href="/termos" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-500">
          Termos de uso
        </Link>
      </p>
    </div>
  );
}
