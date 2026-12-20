"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { appConfig } from "@/config/app.config";
import type { IconKey } from "@/lib/icons";
import { track } from "@/lib/content/track";
import { CARD_IMAGE_SIZES, webpSrcSet } from "@/lib/images";
import { firstLessonFor } from "@/lib/progress/engine";
import { cn } from "@/lib/tones";
import { AppFooter } from "@/components/layout/AppFooter";
import { Splash } from "@/components/layout/Splash";
import { useProgress } from "@/components/providers/ProgressProvider";
import { Button } from "@/components/ui/Button";
import { IconBadge } from "@/components/ui/IconBadge";
import { LogoMark } from "@/components/ui/Logo";
import { MentorAvatar } from "@/components/ui/MentorAvatar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RichText } from "@/components/ui/RichText";

interface Opt {
  id: string;
  label: string;
  description: string;
  icon: IconKey;
  extra?: string;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { ready, actions } = useProgress();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ level?: string; goal?: string; minutes?: string }>({});

  const goals: Opt[] = appConfig.game.dailyGoals.map((g) => ({
    id: String(g.minutes),
    label: `${g.minutes} min por dia`,
    description: g.description,
    icon: "timer",
    extra: g.label,
  }));

  const steps: { key: "level" | "goal" | "minutes"; speech: string; options: Opt[] }[] = [
    {
      key: "level",
      speech: track.mentor.voice?.intro.length
        ? "Me conta: como tá sua **experiência com vendas online**?"
        : `Prazer, eu sou o ${track.mentor.name}! 👋 Me conta: como tá sua **experiência com vendas online**?`,
      options: track.onboarding.levels,
    },
    { key: "goal", speech: "Massa! E qual é o seu **objetivo** com isso?", options: track.onboarding.goals },
    { key: "minutes", speech: "Último passo: quanto tempo por dia você topa investir? Constância vale mais que maratona 😉", options: goals },
  ];

  const intro = track.mentor.voice?.intro ?? [];

  if (!ready) return <Splash />;

  const current = steps[step];
  const value = answers[current.key];
  const last = step === steps.length - 1;

  const next = () => {
    if (!value) return;
    if (!last) return setStep((s) => s + 1);
    actions.finishOnboarding({ level: answers.level!, goal: answers.goal!, dailyMinutes: Number(answers.minutes) });
    router.push(`/licao/${firstLessonFor(answers.level)}`);
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center gap-3 px-4 pb-2 pt-[max(env(safe-area-inset-top),14px)]">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          aria-label="Voltar"
          className={cn("flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100", step === 0 && "invisible")}
        >
          <ArrowLeft size={24} strokeWidth={3} />
        </button>
        <ProgressBar value={(step + (value ? 1 : 0.35)) / steps.length} className="flex-1" color="bg-primary" />
        <LogoMark size={30} />
      </header>

      <AnimatePresence mode="wait">
        <motion.main
          key={step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ type: "spring", stiffness: 360, damping: 32 }}
          className="flex-1 px-5 pb-6 pt-4"
        >
          {step === 0 && track.onboarding.welcomeImage && <WelcomeHero src={track.onboarding.welcomeImage} />}
          <div className="flex items-start gap-3">
            <MentorAvatar size={64} className="shadow-md" mood="feliz" />
            <div className="mt-1 flex-1 space-y-2">
              {/* Apresentação do mentor (só na 1ª pergunta), um balão de cada vez */}
              {[...(step === 0 ? intro : []), current.speech].map((text, i) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: step === 0 ? 0.15 + i * 0.9 : 0 }}
                  className={cn("relative rounded-3xl border border-line bg-white px-4 py-3 shadow-[0_2px_0_var(--vp-line)]", i === 0 ? "rounded-tl-md" : "")}
                >
                  <p className="text-[16px] font-bold leading-snug text-slate-700">
                    <RichText text={text} />
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {current.options.map((o, i) => {
              const sel = value === o.id;
              return (
                <motion.button
                  key={o.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (step === 0 ? intro.length * 0.9 + 0.3 : 0.08) + i * 0.06 }}
                  onClick={() => setAnswers((a) => ({ ...a, [current.key]: o.id }))}
                  className={cn(
                    "flex w-full items-center gap-3.5 rounded-3xl border-2 border-b-4 p-3.5 text-left transition-[transform,border-width,background-color] duration-75 active:translate-y-1 active:border-b-2",
                    sel ? "border-primary bg-primary-soft" : "border-line bg-white hover:bg-slate-50",
                  )}
                >
                  <IconBadge icon={o.icon} tone={sel ? "primary" : i % 2 ? "accent" : "success"} solid={sel} />
                  <span className="min-w-0 flex-1">
                    <span className={cn("block font-extrabold", sel ? "text-primary-dark" : "text-ink")}>{o.label}</span>
                    <span className="block text-sm font-semibold text-muted">{o.description}</span>
                  </span>
                  {o.extra && (
                    <span
                      className={cn(
                        "flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-black",
                        sel ? "bg-primary text-white" : "bg-slate-100 text-slate-500",
                      )}
                    >
                      <Clock size={11} /> {o.extra}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.main>
      </AnimatePresence>

      <footer className="border-t border-line px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-4">
        <Button full disabled={!value} onClick={next}>
          {last ? "Começar minha 1ª lição" : "Continuar"}
        </Button>
        {step === 0 && <AppFooter className="mt-3" feedback={false} />}
      </footer>
    </div>
  );
}

/** Ilustração da boas-vindas: some sem deixar buraco se o arquivo faltar. */
function WelcomeHero({ src }: { src: string }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={webpSrcSet(src)}
      sizes={CARD_IMAGE_SIZES}
      alt=""
      width={1200}
      height={675}
      fetchPriority="high"
      decoding="async"
      onError={() => setOk(false)}
      className="mb-4 aspect-[2/1] w-full rounded-3xl border border-line object-cover"
    />
  );
}
