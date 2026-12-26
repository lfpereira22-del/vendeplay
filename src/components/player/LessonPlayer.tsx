"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Crown, Heart, Infinity as InfinityIcon, RotateCcw, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { appConfig } from "@/config/app.config";
import { finishLine } from "@/lib/mentor";
import { TOOLS } from "@/lib/tools/registry";
import { track } from "@/lib/analytics";
import { playSfx } from "@/lib/sound";
import type { BossConfig, Card, Lesson } from "@/lib/content/types";
import { gradedCount, phaseLessons, phaseOfLesson } from "@/lib/content/track";
import { CARD_IMAGE_SIZES, HERO_WIDTHS, SQUARE_WIDTHS } from "@/lib/images";
import * as engine from "@/lib/progress/engine";
import type { UserProgress } from "@/lib/progress/types";
import { ActivityRenderer, type ActivityResult } from "@/components/activities";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { preloadArt } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { OutOfHeartsArt } from "@/components/ui/OutOfHeartsArt";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { BossReputationBar } from "./BossReputationBar";
import { missionAfter } from "@/lib/content/missions";
import { CompletionScreen, type CompletionData } from "./CompletionScreen";
import { FeedbackSheet } from "./FeedbackSheet";
import { markProMoment, PRO_MOMENT_MIN_LESSONS } from "@/lib/proMoments";

const DEFAULT_BOSS: BossConfig = { startReputation: 50, passReputation: 70, correctDelta: 15, wrongDelta: 15 };
const clampRep = (v: number) => Math.max(0, Math.min(100, v));

export interface PlayItem {
  card: Card;
  lessonId: string;
}

interface Props {
  items: PlayItem[];
  mode: "lesson" | "review";
  lesson?: Lesson;
  onExit: () => void;
}

export function LessonPlayer({ items, mode, lesson, onExit }: Props) {
  const router = useRouter();
  const { progress, actions, update } = useProgress();
  const { openPaywall } = usePaywall();

  const [run, setRun] = useState(0);
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState<ActivityResult | null>(null);
  const [resumeKey, setResumeKey] = useState(0);
  const [answeredInCard, setAnsweredInCard] = useState(0);
  const [cardMissed, setCardMissed] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const bossCfg = mode === "lesson" && lesson?.kind === "boss" ? (lesson.boss ?? DEFAULT_BOSS) : undefined;
  const [rep, setRep] = useState(bossCfg?.startReputation ?? 0);
  const [repDelta, setRepDelta] = useState<{ v: number; key: number } | null>(null);
  const [done, setDone] = useState<CompletionData | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const [outOfHearts, setOutOfHearts] = useState(false);
  const startedAt = useRef(0);
  /** Sequências da sessão (para a fala do mentor no feedback). */
  const run_ = useRef({ right: 0, wrong: 0, lastMiss: false });
  const [feedbackCtx, setFeedbackCtx] = useState<{ streak: number; wrongStreak: number; afterMiss: boolean; revenge: boolean; boss: boolean }>();

  // Métricas: cada tentativa (inclusive "tentar de novo") conta como um início.
  useEffect(() => {
    startedAt.current = Date.now();
    track(mode === "review" ? "review_start" : "lesson_start", {
      lessonId: lesson?.id,
      props: { cards: items.length, attempt: run + 1 },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  // Baixa as ilustrações do fim enquanto a pessoa joga: a tela de conquista abre pronta.
  useEffect(() => {
    const { art } = appConfig;
    const square = (src?: string) => preloadArt(src, SQUARE_WIDTHS, "176px");
    if (mode === "review") square(art.reviewDone);
    else if (lesson?.kind === "boss") [art.bossWin, art.bossFail].forEach(square);
    else square(art.lessonComplete);
    preloadArt(lesson?.reward?.medal.image);
    preloadArt(art.outOfHearts, HERO_WIDTHS, CARD_IMAGE_SIZES);
  }, [mode, lesson]);

  const item = items[idx];
  const isPro = progress?.pro.active ?? false;
  const hearts = progress?.hearts.count ?? appConfig.game.maxHearts;

  const cardFraction = result && !result.stay ? 1 : answeredInCard / Math.max(1, gradedCount(item.card));
  const pctDone = (idx + Math.min(1, cardFraction)) / items.length;

  const finish = useCallback(
    (finalScore: { correct: number; total: number }) => {
      if (!progress) return;
      const accuracy = finalScore.total ? finalScore.correct / finalScore.total : 1;
      const streak = engine.addXp(progress, 0).streak.count;
      const stats = {
        accuracy: Math.round(accuracy * 1000) / 1000,
        correct: finalScore.correct,
        total: finalScore.total,
        duration_sec: Math.round((Date.now() - startedAt.current) / 1000),
        attempt: run + 1,
      };

      if (mode === "review") {
        const xp = finalScore.correct * appConfig.game.xpPerCorrect + 5;
        actions.completeReview(xp);
        track("review_complete", { props: { ...stats, xp, passed: true } });
        setDone({
          title: "Revisão feita!",
          subtitle: "Erro revisado é erro que não volta",
          summary: accuracy === 1 ? "Cada acerto aqui ainda te devolveu uma vida. 💪" : "Os que ainda escaparam continuam na sua fila. Repetição é o segredo!",
          xp,
          accuracy,
          streak,
          passed: true,
          mentor: finishLine({ kind: "review", passed: true, accuracy }),
          art: appConfig.art.reviewDone,
        });
        return;
      }

      if (!lesson) return;
      const passed = bossCfg ? rep >= bossCfg.passReputation : true;
      const medal = passed && lesson.reward ? { ...lesson.reward.medal, isNew: !progress.completedLessons[lesson.id] } : undefined;
      const tool = passed && lesson.reward?.tool ? { ...TOOLS[lesson.reward.tool], isNew: !progress.completedLessons[lesson.id] } : undefined;
      const xp = passed ? engine.calcLessonXp(finalScore.correct, finalScore.total, lesson.xpReward) : finalScore.correct * appConfig.game.xpPerCorrect;
      actions.completeLesson({ lessonId: lesson.id, xp, accuracy, passed });
      const moment = passed ? momentFor(progress, lesson.id, xp, streak) : undefined;
      const m = passed ? missionAfter(lesson.id) : undefined;
      const mission = m && !progress.missions?.[m.id]?.doneAt ? { id: m.id, title: m.title, minutes: m.minutes, isNew: !progress.completedLessons[lesson.id] } : undefined;
      // Boa hora pra mostrar o Pro quando voltar pra Trilha (a regra de frequência fica em proMoments)
      if (passed) {
        const doneCount = Object.keys(progress.completedLessons).length + (progress.completedLessons[lesson.id] ? 0 : 1);
        if (lesson.kind === "boss") markProMoment("boss");
        else if (doneCount >= PRO_MOMENT_MIN_LESSONS) markProMoment("lessons");
      }
      track("lesson_complete", {
        lessonId: lesson.id,
        props: { ...stats, xp, passed, reputation: bossCfg ? rep : undefined, first_time: !progress.completedLessons[lesson.id] },
      });
      setDone({
        title:
          lesson.kind === "boss" ? (passed ? "Chefão derrotado!" : "Quase, chefe!") : lesson.kind === "challenge" ? "Desafio concluído!" : "Lição concluída!",
        subtitle: `${lesson.code} · ${lesson.title}`,
        summary: passed
          ? lesson.summary
          : `A reputação ficou abaixo de ${bossCfg?.passReputation ?? 70}%. Revise as respostas e tenta de novo — você tá perto!`,
        xp,
        accuracy,
        streak,
        passed,
        boss: bossCfg ? { reputation: rep } : undefined,
        medal,
        tool,
        moment,
        mission,
        mentor: finishLine({ kind: lesson.kind, passed, accuracy }),
        art: lesson.kind === "boss" ? (passed ? appConfig.art.bossWin : appConfig.art.bossFail) : appConfig.art.lessonComplete,
      });
    },
    [actions, bossCfg, lesson, mode, progress, rep, run],
  );

  const advance = useCallback(
    (missed: boolean, nextScore = score) => {
      if (mode === "review" && !missed) update((p) => engine.resolveMistake(p, item.card.id));
      if (idx + 1 < items.length) {
        setIdx((i) => i + 1);
        setAnsweredInCard(0);
        setCardMissed(false);
      } else {
        finish(nextScore);
      }
    },
    [finish, idx, item, items.length, mode, score, update],
  );

  const onResult = (r: ActivityResult) => {
    // Feedback tátil (Android): toque curto no acerto, duplo no erro
    try {
      navigator.vibrate?.(r.correct ? 18 : [35, 50, 35]);
    } catch {}
    playSfx(r.correct ? "correct" : "wrong");
    const seq = run_.current;
    const afterMiss = seq.lastMiss;
    if (r.correct) run_.current = { right: seq.right + 1, wrong: 0, lastMiss: false };
    else run_.current = { right: 0, wrong: seq.wrong + 1, lastMiss: true };
    setFeedbackCtx({
      streak: run_.current.right,
      wrongStreak: run_.current.wrong,
      afterMiss,
      revenge: mode === "review" && !!progress?.mistakes.some((m) => m.cardId === item.card.id),
      boss: !!bossCfg,
    });
    const exp = "explanation" in item.card ? item.card.explanation : undefined;
    setResult(exp && !r.stay ? { ...r, tip: exp.tip, callout: exp.callout } : r);
    setAnsweredInCard((n) => n + 1);
    setScore((s) => ({ correct: s.correct + (r.correct ? 1 : 0), total: s.total + 1 }));
    if (!r.correct) setCardMissed(true);
    if (bossCfg) {
      const d = r.reputationDelta ?? (r.correct ? bossCfg.correctDelta : -bossCfg.wrongDelta);
      setRep((v) => clampRep(v + d));
      setRepDelta({ v: d, key: Date.now() });
    }
    actions.answer({ correct: r.correct, cardId: item.card.id, lessonId: item.lessonId, review: mode === "review" });
    track("card_answer", {
      lessonId: item.lessonId,
      cardId: item.card.id,
      props: { correct: r.correct, type: item.card.type, review: mode === "review", card_index: idx },
    });
  };

  const onSheetContinue = () => {
    const r = result;
    setResult(null);
    if (!r) return;
    if (r.stay) {
      setResumeKey((k) => k + 1);
      return;
    }
    if (mode === "lesson" && !isPro && hearts <= 0) {
      track("out_of_hearts", { lessonId: lesson?.id, props: { card_index: idx, cards: items.length } });
      playSfx("fail");
      setOutOfHearts(true);
      return;
    }
    advance(cardMissed || !r.correct);
  };

  const retry = () => {
    run_.current = { right: 0, wrong: 0, lastMiss: false };
    setRun((r) => r + 1);
    setIdx(0);
    setResult(null);
    setAnsweredInCard(0);
    setCardMissed(false);
    setScore({ correct: 0, total: 0 });
    setRep(bossCfg?.startReputation ?? 0);
    setRepDelta(null);
    setDone(null);
  };

  const quit = () => {
    track("lesson_quit", { lessonId: mode === "lesson" ? lesson?.id : undefined, props: { mode, card_index: idx, cards: items.length } });
    onExit();
  };

  if (done) {
    return (
      <CompletionScreen
        data={done}
        onContinue={onExit}
        onRetry={!done.passed ? retry : undefined}
        feedbackContext={mode === "lesson" && lesson ? `licao:${lesson.id}` : undefined}
      />
    );
  }

  return (
    <div className="flex h-dvh flex-col">
      {/* Topo: fechar + progresso + vidas */}
      <header className="flex items-center gap-3 px-4 pb-3 pt-[max(env(safe-area-inset-top),14px)]">
        <button
          onClick={() => setConfirmExit(true)}
          aria-label="Sair da lição"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
        >
          <X size={26} strokeWidth={3} />
        </button>
        <ProgressBar value={pctDone} className="flex-1" />
        {mode === "review" ? (
          <span className="flex items-center gap-1 rounded-xl bg-primary-soft px-2 py-1 text-sm font-black text-primary">
            <RotateCcw size={16} strokeWidth={2.6} />
          </span>
        ) : (
          <motion.span
            key={hearts}
            initial={{ scale: 1 }}
            animate={{ scale: [1, 1.35, 1], rotate: [0, -12, 12, 0] }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-1 text-base font-black text-danger"
          >
            <Heart size={22} className="fill-danger" strokeWidth={2} />
            {isPro ? <InfinityIcon size={18} strokeWidth={3} /> : hearts}
          </motion.span>
        )}
      </header>

      {bossCfg && lesson && <BossReputationBar title={lesson.title} reputation={rep} pass={bossCfg.passReputation} delta={repDelta} />}

      {/* Card atual */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${run}-${idx}`}
          className="flex min-h-0 flex-1 flex-col"
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -48 }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
        >
          <ActivityRenderer
            card={item.card}
            onResult={onResult}
            onContinue={() => advance(false)}
            locked={!!result}
            resumeKey={resumeKey}
            sharedReputation={!!bossCfg}
          />
        </motion.div>
      </AnimatePresence>

      <FeedbackSheet result={result} onContinue={onSheetContinue} context={feedbackCtx} />

      {/* Confirmar saída */}
      <BottomSheet open={confirmExit} onClose={() => setConfirmExit(false)}>
        <div className="px-6 pt-6 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-3xl">🥺</span>
          <h3 className="mt-3 text-xl font-black text-ink">Já vai embora?</h3>
          <p className="mt-1 font-semibold text-muted">Se sair agora, você perde o progresso desta {mode === "review" ? "revisão" : "lição"}.</p>
          <div className="mt-5 space-y-2">
            <Button full onClick={() => setConfirmExit(false)}>
              Continuar aprendendo
            </Button>
            <Button full variant="ghost" className="!text-danger" onClick={quit}>
              Sair mesmo assim
            </Button>
          </div>
        </div>
      </BottomSheet>

      {/* Sem vidas */}
      <BottomSheet open={outOfHearts} dismissible={false}>
        <div className="px-6 pt-6 text-center">
          <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
            <OutOfHeartsArt />
          </motion.div>
          <h3 className="mt-4 text-xl font-black text-ink">Suas vidas acabaram</h3>
          <p className="mt-1 font-semibold text-muted">Elas recarregam amanhã. Revisar erros devolve vidas — ou vire Pro e tenha vidas ilimitadas.</p>
          <div className="mt-5 space-y-2">
            <Button full variant="accent" onClick={() => openPaywall("Vidas ilimitadas pra você nunca parar no meio da lição.")}>
              <Crown size={18} /> Conhecer o Pro
            </Button>
            <Button full variant="white" onClick={() => router.push("/revisar")}>
              <RotateCcw size={18} /> Revisar erros (+ vidas)
            </Button>
            <Button full variant="ghost" onClick={onExit}>
              Voltar pra trilha
            </Button>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
}

const STREAK_MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365];

/**
 * A comemoração extra da vitória, na ordem: fase concluída, ofensiva redonda,
 * meta do dia batida agora. Só vale na primeira vez que acontece.
 */
function momentFor(before: UserProgress, lessonId: string, xp: number, streak: number): CompletionData["moment"] {
  const phase = phaseOfLesson(lessonId);
  if (phase && !before.completedLessons[lessonId]) {
    const rest = phaseLessons(phase).filter((r) => r.lesson.kind !== "challenge" && !before.completedLessons[r.lesson.id]);
    if (rest.length === 1 && rest[0].lesson.id === lessonId) {
      return { kind: "phase", title: `Fase ${phase.order} concluída!`, text: `Você fechou "${phase.title}". Próxima fase liberada.` };
    }
  }
  if (streak > before.streak.count && STREAK_MILESTONES.includes(streak)) {
    return { kind: "streak", title: `Ofensiva de ${streak} dias!`, text: "Constância vale mais que maratona. Amanhã tem mais." };
  }
  const goal = engine.dailyGoalXp(before);
  const today = engine.todayXp(before);
  if (today < goal && today + xp >= goal) {
    return { kind: "goal", title: "Meta do dia batida!", text: `${today + xp} XP hoje. Você cumpriu o combinado.` };
  }
  return undefined;
}
