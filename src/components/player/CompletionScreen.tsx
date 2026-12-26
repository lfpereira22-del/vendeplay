"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Flame, RotateCcw, ShieldAlert, Target, Trophy, Zap } from "lucide-react";
import { RATINGS, sendFeedback } from "@/lib/feedback";
import { playSfx } from "@/lib/sound";
import type { MentorMood } from "@/lib/content/types";
import { getIcon, type IconKey } from "@/lib/icons";
import { SQUARE_WIDTHS } from "@/lib/images";
import { MISSION_XP } from "@/lib/progress/engine";
import { cn } from "@/lib/tones";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { appConfig } from "@/config/app.config";
import { ArtImage, useImageState } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { Confetti } from "@/components/ui/Confetti";
import { useFeedback } from "@/components/feedback/FeedbackProvider";
import { MentorAvatar } from "@/components/ui/MentorAvatar";
import { useProgress } from "@/components/providers/ProgressProvider";
import { track } from "@/lib/content/track";

export interface CompletionData {
  title: string;
  subtitle: string;
  summary: string;
  xp: number;
  accuracy: number; // 0..1
  streak: number;
  passed: boolean;
  boss?: { reputation: number };
  /** Ilustração da conquista (quadrada). Sem arquivo, fica o troféu/escudo. */
  art?: string;
  medal?: { name: string; description: string; icon: IconKey; image?: string; isNew: boolean };
  /** Reação do mentor (curta) e o rosto dele. */
  mentor?: { line: string; mood: MentorMood };
  /** Ferramenta liberada como prêmio (Chefão 5, Desafio Final). */
  tool?: { name: string; subtitle: string; href: string; icon: IconKey; isNew: boolean };
  /** Comemoração extra (meta do dia, ofensiva, fase concluída). Só aparece com a ilustração. */
  moment?: { kind: "goal" | "streak" | "phase"; title: string; text: string };
  /** Missão prática liberada por esta aula (ainda não cumprida). */
  mission?: { id: string; title: string; minutes: number; isNew: boolean };
}

const MOMENT_ART = { goal: appConfig.art.dailyGoal, streak: appConfig.art.streak, phase: appConfig.art.phaseDone } as const;

/** Cartão de comemoração: sem a imagem no servidor, não aparece (a tela fica como antes). */
function MomentCard({ moment }: { moment: NonNullable<CompletionData["moment"]> }) {
  const src = MOMENT_ART[moment.kind];
  const state = useImageState(src);
  if (state !== "ok") return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.0, type: "spring", stiffness: 260, damping: 18 }}
      className="mt-5 flex w-full items-center gap-3 rounded-3xl border-2 border-b-4 border-primary/25 bg-primary-soft p-3 text-left"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={400} height={400} className="h-[72px] w-[72px] shrink-0 rounded-2xl bg-white object-cover" />
      <div className="min-w-0">
        <p className="text-[17px] font-black leading-tight text-ink">{moment.title}</p>
        <p className="text-xs font-semibold text-slate-600">{moment.text}</p>
      </div>
    </motion.div>
  );
}

function ToolCard({ tool }: { tool: NonNullable<CompletionData["tool"]> }) {
  const Icon = getIcon(tool.icon);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.3, type: "spring", stiffness: 260, damping: 16 }}
      className="relative mt-3 flex w-full items-center gap-3 overflow-hidden rounded-3xl border-2 border-b-4 border-success-dark/30 bg-success-soft p-3.5 text-left"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-b-4 border-success-dark bg-success text-white shadow">
        <Icon size={28} strokeWidth={2.4} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-black uppercase tracking-wider text-success-dark">{tool.isNew ? "Ferramenta desbloqueada!" : "Sua ferramenta"}</p>
        <p className="text-[17px] font-black leading-tight text-ink">{tool.name}</p>
        <p className="text-xs font-semibold text-slate-600">Fica na aba Calculadora</p>
      </div>
      <Link href={tool.href} className="shrink-0 rounded-xl bg-white px-3 py-2 text-sm font-black text-success-dark shadow-sm ring-1 ring-success/30">
        Abrir
      </Link>
    </motion.div>
  );
}

/** "Missão liberada": leva a aula para a loja de verdade. */
function MissionCard({ mission }: { mission: NonNullable<CompletionData["mission"]> }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 16 }}
      className="relative mt-3 flex w-full items-center gap-3 overflow-hidden rounded-3xl border-2 border-b-4 border-accent-dark/30 bg-accent-soft p-3.5 text-left"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-b-4 border-accent-dark bg-accent text-white shadow">
        <Target size={28} strokeWidth={2.4} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-black uppercase tracking-wider text-accent-dark">{mission.isNew ? "Missão prática liberada!" : "Sua missão prática"}</p>
        <p className="text-[17px] font-black leading-tight text-ink">{mission.title}</p>
        <p className="text-xs font-semibold text-slate-600">{mission.minutes} min na sua loja · +{MISSION_XP} XP</p>
      </div>
      <Link href={`/missoes/${mission.id}`} className="shrink-0 rounded-xl bg-white px-3 py-2 text-sm font-black text-accent-dark shadow-sm ring-1 ring-accent/30">
        Ver
      </Link>
    </motion.div>
  );
}

function MedalCard({ medal }: { medal: NonNullable<CompletionData["medal"]> }) {
  const Icon = getIcon(medal.icon);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.05, type: "spring", stiffness: 260, damping: 16 }}
      className="relative mt-5 flex w-full items-center gap-3 overflow-hidden rounded-3xl border-2 border-b-4 border-xp-dark/30 bg-xp-soft p-3.5 text-left"
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-white/70"
        initial={{ left: "-20%" }}
        animate={{ left: "120%" }}
        transition={{ delay: 1.5, duration: 0.9, ease: "easeInOut" }}
      />
      <motion.span
        initial={{ rotate: -180, scale: 0 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ delay: 1.15, type: "spring", stiffness: 200, damping: 12 }}
        className="relative shrink-0"
      >
        <ArtImage
          src={medal.image}
          alt=""
          width={256}
          height={256}
          className="h-16 w-16 rounded-full bg-white object-cover shadow-lg ring-4 ring-white"
          fallback={
            <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-xp to-accent text-white shadow-lg">
              <Icon size={28} strokeWidth={2.4} />
            </span>
          }
        />
      </motion.span>
      <div className="relative min-w-0">
        <p className="text-[11px] font-black uppercase tracking-wider text-xp-dark">{medal.isNew ? "Medalha desbloqueada!" : "Medalha conquistada"}</p>
        <p className="text-[17px] font-black leading-tight text-ink">{medal.name}</p>
        <p className="text-xs font-semibold text-slate-600">{medal.description}</p>
      </div>
    </motion.div>
  );
}

/** Nota rápida da lição: um toque no emoji já envia. Depois, convite para comentar. */
function QuickRating({ context }: { context: string }) {
  const { openFeedback } = useFeedback();
  const [sent, setSent] = useState<number | null>(null);

  const rate = (value: number) => {
    setSent(value);
    sendFeedback({ context, rating: value }).catch(() => undefined);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-4 w-full">
      <AnimatePresence mode="wait" initial={false}>
        {sent === null ? (
          <motion.div
            key="ask"
            exit={{ opacity: 0, y: -6 }}
            className="flex items-center justify-between gap-2 rounded-3xl border border-line bg-white py-2 pl-4 pr-2"
          >
            <p className="whitespace-nowrap text-sm font-extrabold text-slate-600">O que achou?</p>
            <div className="flex gap-0.5" role="group" aria-label="Avalie esta lição">
              {RATINGS.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => rate(r.value)}
                  aria-label={r.label}
                  title={r.label}
                  className="flex h-10 w-9 items-center justify-center rounded-xl text-[22px] transition hover:scale-110 hover:bg-slate-100 active:scale-95"
                >
                  {r.emoji}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between gap-2 rounded-3xl border border-success/30 bg-success-soft px-4 py-2.5"
          >
            <p className="text-sm font-extrabold text-success-dark">{RATINGS.find((r) => r.value === sent)?.emoji} Valeu pela nota!</p>
            <button
              type="button"
              onClick={() => openFeedback({ context, ratingSent: true })}
              className="rounded-xl px-2 py-1.5 text-sm font-black text-primary underline-offset-2 hover:underline"
            >
              Quer contar mais?
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function CompletionScreen({
  data,
  onContinue,
  onRetry,
  feedbackContext,
}: {
  data: CompletionData;
  onContinue: () => void;
  onRetry?: () => void;
  /** Mostra a nota rápida por emoji (ex.: "licao:1-3"). */
  feedbackContext?: string;
}) {
  const { passed } = data;
  const { progress } = useProgress();
  // Início curto: o objetivo saiu do cadastro e é perguntado aqui, na 1ª vitória
  const [askGoal] = useState(() => passed && !!progress?.onboarding.completed && !progress.onboarding.goal);
  // Fanfarra (ou o "quase") quando a tela abre; brilho junto com a medalha
  useEffect(() => {
    playSfx(passed ? "complete" : "fail", 0.15);
    if (passed && data.medal) playSfx("medal", 1.15);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const stats = [
    { label: "XP ganho", value: data.xp, suffix: "", prefix: "+", icon: Zap, cls: "bg-xp-dark border-xp-dark", text: "text-xp-dark" },
    {
      label: "Precisão",
      value: Math.round(data.accuracy * 100),
      suffix: "%",
      prefix: "",
      icon: Target,
      cls: "bg-success-dark border-success-dark",
      text: "text-success-dark",
    },
    {
      label: "Ofensiva",
      value: data.streak,
      suffix: data.streak === 1 ? " dia" : " dias",
      prefix: "",
      icon: Flame,
      cls: "bg-accent-dark border-accent-dark",
      text: "text-accent-dark",
    },
  ];

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden px-6 pb-[max(env(safe-area-inset-bottom),20px)] pt-10">
      {passed && <Confetti pieces={90} />}

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 12 }}
          className="relative flex h-44 w-44 items-center justify-center"
        >
          <motion.span
            className={cn("absolute inset-6 rounded-full blur-2xl", passed ? "bg-xp/40" : "bg-danger/25")}
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
          <ArtImage
            src={data.art}
            widths={SQUARE_WIDTHS}
            sizes="176px"
            width={800}
            height={800}
            className="relative h-44 w-44 rounded-[40px] object-cover shadow-xl ring-4 ring-white"
            fallback={
              <span
                className={cn(
                  "relative flex h-32 w-32 items-center justify-center rounded-[36px] border-b-8 text-white shadow-xl",
                  passed ? "border-xp-dark bg-gradient-to-br from-xp to-accent" : "border-danger-dark bg-gradient-to-br from-danger to-accent",
                )}
              >
                {passed ? <Trophy size={64} strokeWidth={2.2} /> : <ShieldAlert size={64} strokeWidth={2.2} />}
              </span>
            }
          />
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-3 text-3xl font-black text-ink">
          {data.title}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-1 font-bold text-muted">
          {data.subtitle}
        </motion.p>

        <div className="mt-7 grid w-full grid-cols-3 gap-2.5">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.45 + i * 0.12, type: "spring", stiffness: 300, damping: 20 }}
              className={cn("overflow-hidden rounded-2xl border-2 border-b-4", s.cls)}
            >
              <p className="flex items-center justify-center gap-1 py-1.5 text-[11px] font-black uppercase tracking-wider text-white">
                <s.icon size={12} strokeWidth={3} /> {s.label}
              </p>
              <p className={cn("rounded-t-xl bg-white py-3 text-2xl font-black", s.text)}>
                <AnimatedNumber value={s.value} prefix={s.prefix} suffix={s.suffix} duration={1.1} />
              </p>
            </motion.div>
          ))}
        </div>

        {data.boss && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-3 text-sm font-extrabold text-slate-600">
            Reputação final da loja: <span className={passed ? "text-success" : "text-danger"}>{data.boss.reputation}%</span>
          </motion.p>
        )}

        {passed && data.medal && <MedalCard medal={data.medal} />}
        {passed && data.tool && <ToolCard tool={data.tool} />}
        {passed && data.mission && <MissionCard mission={data.mission} />}
        {passed && data.moment && <MomentCard moment={data.moment} />}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
          className="mt-5 flex w-full items-start gap-3 rounded-3xl border border-line bg-white p-4 text-left"
        >
          <MentorAvatar size={44} mood={data.mentor?.mood} />
          <p className="text-[15px] font-semibold leading-snug text-slate-700">
            {data.mentor?.line && <span className="mb-0.5 block font-black text-ink">{data.mentor.line}</span>}
            {data.summary}
          </p>
        </motion.div>

        {askGoal ? <GoalAsk /> : feedbackContext && <QuickRating context={feedbackContext} />}
      </div>

      <div className="mt-6 space-y-3">
        <Button full variant={passed ? "primary" : "accent"} onClick={passed || !onRetry ? onContinue : onRetry}>
          {passed || !onRetry ? (
            "Continuar"
          ) : (
            <>
              <RotateCcw size={18} /> Tentar de novo
            </>
          )}
        </Button>
        {!passed && onRetry && (
          <Button full variant="ghost" onClick={onContinue}>
            Voltar pra trilha
          </Button>
        )}
      </div>
    </div>
  );
}

/** "Qual é o seu objetivo?" na 1ª vitória. Opcional: dá para seguir sem responder. */
function GoalAsk() {
  const { actions } = useProgress();
  const [chosen, setChosen] = useState<string | null>(null);
  const goals = track.onboarding.goals;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.1 }}
      className="mt-4 w-full rounded-3xl border border-line bg-white p-4 text-left"
    >
      <AnimatePresence mode="wait">
        {chosen ? (
          <motion.p key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-sm font-black text-success-dark">
            Anotado! Bora juntos nessa. 💪
          </motion.p>
        ) : (
          <motion.div key="ask" exit={{ opacity: 0 }}>
            <p className="text-sm font-black text-ink">Pra eu te conhecer melhor: qual é o seu objetivo?</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {goals.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    setChosen(g.id);
                    actions.setGoal(g.id);
                  }}
                  className="rounded-2xl border-2 border-b-4 border-line bg-white px-2 py-2.5 text-sm font-extrabold leading-tight text-slate-700 transition-[transform,border-width] duration-75 hover:bg-slate-50 active:translate-y-0.5 active:border-b-2"
                >
                  {g.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
