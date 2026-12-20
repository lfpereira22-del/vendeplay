"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { canUseSmartReview } from "@/lib/access";
import { track } from "@/lib/content/track";
import type { MentorMood } from "@/lib/content/types";
import { pick, voice } from "@/lib/mentor";
import { nextLesson } from "@/lib/progress/engine";
import { weakestSkill } from "@/lib/review";
import { cn } from "@/lib/tones";
import { useGlossary } from "@/components/glossary/GlossaryProvider";
import { useProgress } from "@/components/providers/ProgressProvider";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { MentorAvatar } from "@/components/ui/MentorAvatar";
import { RichText } from "@/components/ui/RichText";

interface Msg {
  id: number;
  from: "mentor" | "me";
  text: string;
  action?: { label: string; run: () => void };
}

interface MentorCtx {
  /** Abre a conversa com o mentor. */
  openMentor: () => void;
}
const Ctx = createContext<MentorCtx | null>(null);

export function useMentor() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useMentor precisa do <MentorProvider>");
  return c;
}

type Topic = "tip" | "next" | "motivation" | "who";
const TOPICS: { id: Topic; label: string }[] = [
  { id: "tip", label: "💡 Me dá uma dica" },
  { id: "next", label: "🧭 O que eu estudo agora?" },
  { id: "motivation", label: "🔥 Me motiva" },
  { id: "who", label: "🙋 Quem é você?" },
];

/** Conversa com o mentor: respostas prontas (sem custo, funciona offline). */
export function MentorProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { progress } = useProgress();
  const { openTerm } = useGlossary();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [mood, setMood] = useState<MentorMood>("feliz");
  const [typing, setTyping] = useState(false);
  const seq = useRef(0);
  const endRef = useRef<HTMLDivElement>(null);
  const mentor = track.mentor;

  const say = useCallback((m: Omit<Msg, "id">[], nextMood: MentorMood = "feliz") => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMood(nextMood);
      setMsgs((cur) => [...cur, ...m.map((x) => ({ ...x, id: ++seq.current }))]);
    }, 550);
  }, []);

  const openMentor = useCallback(() => {
    setMsgs([]);
    setMood("feliz");
    setOpen(true);
    say([{ from: "mentor", text: pick(voice?.chat.hello, {}, "E aí! No que eu te ajudo?") }]);
  }, [say]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [msgs, typing]);

  const go = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  const ask = (topic: Topic) => {
    if (typing) return;
    const label = TOPICS.find((t) => t.id === topic)!.label.replace(/^\S+\s/, "");
    setMsgs((cur) => [...cur, { id: ++seq.current, from: "me", text: label }]);

    if (topic === "who")
      return say((voice?.bio ?? [`Eu sou o ${mentor.name}, ${mentor.role.toLowerCase()}.`]).map((text) => ({ from: "mentor" as const, text })));

    if (topic === "motivation") return say([{ from: "mentor", text: pick(voice?.chat.motivation, {}, "Bora! Uma aula de cada vez.") }], "comemorando");

    if (topic === "tip") {
      const terms = track.glossary?.terms ?? [];
      if (!terms.length) return say([{ from: "mentor", text: pick(voice?.chat.motivation) }]);
      // Sorteio sem repetir os últimos termos: usa o mesmo controle das falas
      const id = pick(
        terms.map((t) => t.id),
        {},
        "",
        "vp:leo:tips",
      );
      const term = terms.find((t) => t.id === id)!;
      return say(
        [
          {
            from: "mentor",
            text: `${pick(voice?.chat.tipIntro, {}, "Dica rápida:")} **${term.term}**. ${term.oneLineDef}`,
            action: {
              label: "Ver no Dicionário",
              run: () => {
                setOpen(false);
                openTerm(term.id);
              },
            },
          },
        ],
        "pensativo",
      );
    }

    // "O que eu estudo agora?"
    if (!progress) return;
    const out: Omit<Msg, "id">[] = [];
    const weak = weakestSkill(progress);
    const next = nextLesson(progress);
    if (weak && weak.pending >= 2) {
      out.push({
        from: "mentor",
        text: pick(voice?.chat.weakSkill, { habilidade: weak.label }),
        action: { label: "Treinar agora", run: () => go(canUseSmartReview(progress) ? `/revisar/praticar?skill=${weak.skill}` : "/revisar") },
      });
    }
    if (next) {
      const name = next.lesson.kind === "boss" ? `Chefão: ${next.lesson.title}` : `${next.lesson.code} ${next.lesson.title}`;
      out.push({ from: "mentor", text: pick(voice?.chat.nextLesson, { aula: name }), action: { label: "Começar", run: () => go(`/licao/${next.lesson.id}`) } });
    }
    if (!out.length)
      out.push({
        from: "mentor",
        text: pick(voice?.chat.allDone, {}, "Você terminou a trilha! Revise seus pontos fracos."),
        action: { label: "Revisar", run: () => go("/revisar") },
      });
    say(out, "pensativo");
  };

  const value = useMemo(() => ({ openMentor }), [openMentor]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <BottomSheet open={open} onClose={() => setOpen(false)} className="max-h-[88dvh]">
        <div className="flex max-h-[88dvh] flex-col">
          <div className="flex items-center gap-3 border-b border-line px-5 pb-3 pt-5">
            <MentorAvatar size={52} mood={mood} />
            <div className="min-w-0 flex-1">
              <p className="text-lg font-black leading-tight text-ink">{mentor.name}</p>
              <p className="text-sm font-semibold text-muted">{mentor.role}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar conversa"
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
            >
              <X size={20} strokeWidth={3} />
            </button>
          </div>

          <div className="no-scrollbar min-h-[180px] flex-1 space-y-2.5 overflow-y-auto px-4 py-4" aria-live="polite">
            <AnimatePresence initial={false}>
              {msgs.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-3xl px-4 py-2.5 text-[15px] font-semibold leading-snug",
                      m.from === "me" ? "rounded-br-md bg-primary text-white" : "rounded-bl-md border border-line bg-white text-slate-700",
                    )}
                  >
                    <RichText text={m.text} strongClass={m.from === "me" ? "font-extrabold" : "font-extrabold text-primary"} />
                    {m.action && (
                      <button
                        type="button"
                        onClick={m.action.run}
                        className="mt-2 flex items-center gap-1 rounded-xl bg-primary-soft px-3 py-1.5 text-sm font-black text-primary"
                      >
                        {m.action.label} <ArrowRight size={15} strokeWidth={3} />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && (
              <div className="flex gap-1 px-2 py-2" aria-label={`${mentor.name} está digitando`}>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full bg-slate-300"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
                  />
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex flex-wrap gap-2 border-t border-line px-4 pb-[max(env(safe-area-inset-bottom),16px)] pt-3">
            {TOPICS.map((t) => (
              <button
                key={t.id}
                type="button"
                disabled={typing}
                onClick={() => ask(t.id)}
                className="rounded-2xl border-2 border-b-4 border-line bg-white px-3 py-2 text-sm font-extrabold text-ink transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2 disabled:opacity-50"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </BottomSheet>
    </Ctx.Provider>
  );
}
