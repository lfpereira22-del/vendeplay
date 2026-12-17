"use client";

import { motion } from "framer-motion";
import { Heart, Send, X } from "lucide-react";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { RATINGS, savedContact, sendFeedback } from "@/lib/feedback";
import { cn } from "@/lib/tones";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";

export interface FeedbackRequest {
  /** Onde foi aberto: "perfil", "rodape", "licao:1-3"... */
  context: string;
  title?: string;
  /** Nota que a pessoa já deu (ex.: emoji tocado na tela de conclusão). */
  rating?: number;
  /** A nota já foi enviada: a janela só pede o comentário. */
  ratingSent?: boolean;
}

interface FeedbackCtx {
  openFeedback: (req: FeedbackRequest) => void;
}
const Ctx = createContext<FeedbackCtx | null>(null);

export function useFeedback() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useFeedback precisa do <FeedbackProvider>");
  return c;
}

type Status = "idle" | "sending" | "sent" | "error";

export function FeedbackProvider({ children }: { children: React.ReactNode }) {
  const [req, setReq] = useState<FeedbackRequest | null>(null);
  const [rating, setRating] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const openFeedback = useCallback((r: FeedbackRequest) => {
    setReq(r);
    setRating(r.rating ?? null);
    setMessage("");
    setContact(savedContact());
    setStatus("idle");
  }, []);

  const close = useCallback(() => setReq(null), []);
  const value = useMemo(() => ({ openFeedback }), [openFeedback]);

  const askRating = !req?.ratingSent;
  const canSend = status !== "sending" && (message.trim().length > 0 || (askRating && rating !== null));

  const submit = async () => {
    if (!req || !canSend) return;
    setStatus("sending");
    try {
      await sendFeedback({ context: req.context, rating: askRating ? rating : null, message, contact });
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <BottomSheet open={!!req} onClose={close} className="max-h-[92dvh] overflow-y-auto">
        <div className="relative px-6 pt-6">
          <button onClick={close} aria-label="Fechar" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100">
            <X size={20} strokeWidth={3} />
          </button>

          {status === "sent" ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="pb-2 pt-4 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
                <Heart size={30} className="fill-success" />
              </span>
              <h3 className="mt-4 text-xl font-black text-ink">Valeu demais! 🙌</h3>
              <p className="mx-auto mt-1 max-w-[300px] font-semibold text-muted">Cada comentário vira melhoria no VendePlay. Obrigado por testar com a gente.</p>
              <Button full className="mt-6" onClick={close}>
                Fechar
              </Button>
            </motion.div>
          ) : (
            <>
              <p className="text-[11px] font-black uppercase tracking-wider text-accent">Versão beta</p>
              <h3 className="mt-1 pr-8 text-xl font-black leading-tight text-ink">
                {req?.ratingSent ? "Quer contar mais?" : (req?.title ?? "Como tá sendo o VendePlay?")}
              </h3>

              {askRating && (
                <div className="mt-4 grid grid-cols-5 gap-2" role="radiogroup" aria-label="Sua nota">
                  {RATINGS.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      role="radio"
                      aria-checked={rating === r.value}
                      onClick={() => setRating(r.value)}
                      className={cn(
                        "flex flex-col items-center gap-1 rounded-2xl border-2 border-b-4 py-2 transition",
                        rating === r.value ? "border-primary bg-primary-soft" : "border-line bg-white hover:bg-slate-50",
                      )}
                    >
                      <span className={cn("text-[28px] leading-none transition", rating !== null && rating !== r.value && "opacity-50 grayscale")}>{r.emoji}</span>
                      <span className={cn("text-[11px] font-extrabold", rating === r.value ? "text-primary" : "text-slate-500")}>{r.label}</span>
                    </button>
                  ))}
                </div>
              )}

              <label className="mt-4 block">
                <span className="text-sm font-extrabold text-slate-700">O que ajudou, o que confundiu, o que falta?</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, 1000))}
                  rows={4}
                  placeholder="Ex.: a lição de kits me ajudou, mas não entendi o cálculo do frete…"
                  className="mt-1.5 w-full resize-none rounded-2xl border-2 border-line bg-white px-4 py-3 text-base font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
                />
                <span className="block text-right text-xs font-bold text-slate-400">{message.length}/1000</span>
              </label>

              <label className="mt-1 block">
                <span className="text-sm font-extrabold text-slate-700">
                  WhatsApp ou e-mail <span className="font-semibold text-slate-400">(opcional)</span>
                </span>
                <input
                  value={contact}
                  onChange={(e) => setContact(e.target.value.slice(0, 120))}
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Só se quiser que a gente te chame"
                  className="mt-1.5 h-12 w-full rounded-2xl border-2 border-line bg-white px-4 text-base font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
                />
              </label>

              {status === "error" && (
                <p role="alert" className="mt-3 rounded-2xl bg-danger-soft px-4 py-2.5 text-sm font-bold text-danger-dark">
                  Não deu pra enviar agora. Confere a internet e tenta de novo.
                </p>
              )}

              <Button full className="mt-4" disabled={!canSend} onClick={submit}>
                <Send size={18} /> {status === "sending" ? "Enviando…" : "Enviar"}
              </Button>
              <p className="mt-2 text-center text-xs font-semibold text-slate-400">Seu comentário é anônimo, a não ser que você deixe um contato.</p>
            </>
          )}
        </div>
      </BottomSheet>
    </Ctx.Provider>
  );
}
