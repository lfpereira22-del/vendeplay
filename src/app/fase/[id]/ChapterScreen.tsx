"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Check, Clock, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { track as trackEvent } from "@/lib/analytics";
import { getPhase, phaseLessons } from "@/lib/content/track";
import { getIcon } from "@/lib/icons";
import { CARD_IMAGE_SIZES, HERO_WIDTHS } from "@/lib/images";
import { lessonStatus } from "@/lib/progress/engine";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { useProgress } from "@/components/providers/ProgressProvider";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { CalloutBox } from "@/components/ui/CalloutBox";
import { RichText } from "@/components/ui/RichText";

export function ChapterScreen({ id }: { id: string }) {
  return (
    <RequireOnboarding>
      <Chapter id={id} />
    </RequireOnboarding>
  );
}

function Chapter({ id }: { id: string }) {
  const router = useRouter();
  const { progress, actions } = useProgress();
  const phase = getPhase(id);
  const opened = useRef(false);

  useEffect(() => {
    if (!phase || opened.current) return;
    opened.current = true;
    trackEvent("chapter_open", { props: { phase: phase.id } });
  }, [phase]);

  if (!phase || !progress) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-bold text-muted">Essa fase não existe.</p>
        <Button onClick={() => router.push("/")}>Voltar para a trilha</Button>
      </div>
    );
  }

  const lessons = phaseLessons(phase).filter((r) => r.lesson.kind !== "challenge");
  const soon = lessons.length === 0;
  const doneCount = lessons.filter((r) => progress.completedLessons[r.lesson.id]).length;
  const next = lessons.find((r) => !progress.completedLessons[r.lesson.id] && lessonStatus(progress, r.lesson.id) === "current");
  const minutes = lessons.reduce((a, r) => a + (r.lesson.estimatedMinutes ?? 4), 0);
  const Icon = getIcon(phase.icon);

  const start = () => {
    actions.seeChapter(phase.id);
    router.push(next ? `/licao/${next.lesson.id}` : "/");
  };

  const cta = soon
    ? "Voltar para a trilha"
    : next
      ? doneCount > 0
        ? "Continuar a fase"
        : "Iniciar Fase"
      : doneCount === lessons.length
        ? "Fase concluída · voltar"
        : "Voltar para a trilha";

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-bg/85 px-3 pb-2 pt-[max(env(safe-area-inset-top),10px)] backdrop-blur-md">
        <button
          onClick={() => router.push("/")}
          aria-label="Voltar para a trilha"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
        >
          <ArrowLeft size={24} strokeWidth={2.6} />
        </button>
        <span className="text-sm font-black uppercase tracking-wider text-muted">Capítulo da Fase {phase.order}</span>
      </header>

      <main className="flex-1 px-5 pb-8 pt-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-video overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-[#7C3AED] shadow-[0_4px_0_var(--vp-primary-dark)]"
        >
          <ArtImage
            src={phase.chapter.heroImage}
            widths={HERO_WIDTHS}
            sizes={CARD_IMAGE_SIZES}
            alt=""
            width={1200}
            height={675}
            className="h-full w-full object-cover"
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <span className="absolute -left-6 -top-8 h-32 w-32 rounded-full bg-white/10" />
                <span className="absolute -bottom-10 right-4 h-40 w-40 rounded-full bg-white/10" />
                <span className="relative flex h-24 w-24 items-center justify-center rounded-[28px] bg-white/20 text-white">
                  <Icon size={52} strokeWidth={2.2} />
                </span>
              </div>
            }
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <p className="mt-5 text-xs font-black uppercase tracking-wider text-primary">
            Fase {phase.order} · {phase.title}
          </p>
          <h1 className="mt-1 text-[26px] font-black leading-tight text-ink">{phase.chapter.headline}</h1>
          {!soon && (
            <p className="mt-2 flex items-center gap-3 text-xs font-extrabold text-muted">
              <span className="flex items-center gap-1">
                <Sparkles size={14} /> {lessons.length} aulas
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} /> ~{minutes} min
              </span>
              {doneCount > 0 && (
                <span className="text-success">
                  {doneCount}/{lessons.length} feitas
                </span>
              )}
            </p>
          )}
        </motion.div>

        <div className="mt-4 space-y-3">
          {phase.chapter.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06 }}
              className="text-[16px] font-semibold leading-relaxed text-slate-700"
            >
              <RichText text={p} strongClass="font-black text-ink" />
            </motion.p>
          ))}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-6 rounded-3xl border-2 border-line bg-white p-4"
        >
          <h2 className="text-xs font-black uppercase tracking-wider text-muted">O que você vai dominar</h2>
          <ul className="mt-3 space-y-2.5">
            {phase.chapter.keyOutcomes.map((k) => (
              <li key={k} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-success text-white">
                  <Check size={14} strokeWidth={4} />
                </span>
                <span className="font-bold leading-snug text-ink">{k}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        {phase.chapter.callout && <CalloutBox callout={phase.chapter.callout} className="mt-4" delay={0.45} />}

        {soon && (
          <p className="mt-5 rounded-2xl border-2 border-dashed border-line p-4 text-center text-sm font-bold text-muted">
            As aulas desta fase estão em produção e chegam na Beta 2.0. 🚀
          </p>
        )}
      </main>

      <div className="sticky bottom-0 border-t border-line bg-bg/90 px-5 pb-[max(env(safe-area-inset-bottom),16px)] pt-4 backdrop-blur">
        <Button full size="lg" variant={soon || !next ? "white" : "primary"} onClick={start}>
          {cta}
        </Button>
      </div>
    </div>
  );
}
