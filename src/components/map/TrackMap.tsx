"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, Crown, Lock, Play, RotateCcw, Sparkles, Star, Trophy, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Lesson, Module } from "@/lib/content/types";
import { track } from "@/lib/content/track";
import { getIcon } from "@/lib/icons";
import { lessonStatus, type LessonStatus } from "@/lib/progress/engine";
import { cn } from "@/lib/tones";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";
import { ArtImage, useImageState } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { MentorAvatar } from "@/components/ui/MentorAvatar";

const MAP_W = 300;
const ROW_H = 132;
const OFFSETS = [0, 58, 86, 58, 0, -58, -86, -58];
const offsetAt = (i: number) => OFFSETS[i % OFFSETS.length];

const NODE_STYLE: Record<LessonStatus, string> = {
  completed: "bg-success border-success-dark text-white",
  current: "bg-primary border-primary-dark text-white",
  locked: "bg-slate-200 border-slate-300 text-slate-400",
  premium: "bg-slate-200 border-slate-300 text-slate-400",
};

export function TrackMap() {
  return (
    <div className="space-y-6">
      {track.modules.map((m) => (
        <ModuleSection key={m.id} module={m} />
      ))}
      <div className="flex flex-col items-center gap-2 pb-6 pt-2 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary shadow-sm ring-1 ring-line">
          <Sparkles size={22} />
        </span>
        <p className="text-sm font-extrabold text-muted">Mais módulos chegando em breve 🚀</p>
      </div>
    </div>
  );
}

function ModuleSection({ module }: { module: Module }) {
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  const [open, setOpen] = useState<string | null>(null);
  const currentRef = useRef<HTMLDivElement>(null);
  const scrolled = useRef(false);

  const statuses = module.lessons.map((l) => (progress ? lessonStatus(progress, l.id) : "locked"));
  const done = statuses.filter((s) => s === "completed").length;
  const locked = module.premium && !progress?.pro.active;
  const ModIcon = getIcon(module.icon);
  const height = module.lessons.length * ROW_H + 24;

  useEffect(() => {
    if (scrolled.current || !currentRef.current) return;
    scrolled.current = true;
    const t = setTimeout(() => currentRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 350);
    return () => clearTimeout(t);
  }, []);

  const centers = module.lessons.map((_, i) => ({ x: MAP_W / 2 + offsetAt(i), y: i * ROW_H + 64 }));

  return (
    <section>
      {/* Banner do módulo */}
      <div
        className={cn(
          "relative mx-4 overflow-hidden rounded-3xl border-b-[6px] p-4 text-white",
          locked ? "border-slate-950 bg-gradient-to-br from-slate-700 to-slate-900" : "border-primary-dark bg-primary",
        )}
      >
        <div className="pointer-events-none absolute -right-6 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="pointer-events-none absolute -bottom-10 right-16 h-24 w-24 rounded-full bg-white/5" />
        <div className="relative flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-white/75">
              Módulo {module.number}
              {locked && (
                <span className="inline-flex items-center gap-1 rounded-md bg-xp px-1.5 py-0.5 text-[10px] text-amber-950">
                  <Crown size={10} /> PRO
                </span>
              )}
            </p>
            <h2 className="mt-0.5 text-lg font-black leading-tight">{module.title}</h2>
            <p className="mt-0.5 text-sm font-semibold text-white/80">{module.subtitle}</p>
          </div>
          {locked ? (
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <Lock size={26} strokeWidth={2.6} />
            </span>
          ) : (
            <ArtImage
              src={module.cover}
              alt=""
              width={256}
              height={256}
              className="h-[72px] w-[72px] shrink-0 rounded-2xl object-cover ring-2 ring-white/20"
              fallback={
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                  <ModIcon size={28} strokeWidth={2.4} />
                </span>
              }
            />
          )}
        </div>
        {locked ? (
          <Button variant="xp" size="md" full className="relative mt-4" onClick={() => openPaywall(`Desbloqueie o Módulo ${module.number}: ${module.title}.`)}>
            <Crown size={18} /> Desbloquear com o Pro
          </Button>
        ) : (
          <div className="relative mt-3 flex items-center gap-2">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/20">
              <motion.div className="h-full rounded-full bg-xp" initial={false} animate={{ width: `${(done / module.lessons.length) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 16 }} />
            </div>
            <span className="text-xs font-black">
              {done}/{module.lessons.length}
            </span>
          </div>
        )}
      </div>

      {/* Trilha */}
      <div className={cn("relative mx-auto mt-4", locked && "opacity-60 grayscale-[30%]")} style={{ width: MAP_W, height }}>
        <svg className="absolute inset-0" width={MAP_W} height={height} aria-hidden>
          {centers.slice(1).map((c, i) => {
            const p = centers[i];
            const reached = statuses[i] === "completed";
            return (
              <path
                key={i}
                d={`M ${p.x} ${p.y} C ${p.x} ${p.y + ROW_H * 0.55}, ${c.x} ${c.y - ROW_H * 0.55}, ${c.x} ${c.y}`}
                fill="none"
                stroke={reached ? "var(--vp-success)" : "var(--vp-line)"}
                strokeWidth={10}
                strokeLinecap="round"
                strokeDasharray={reached ? undefined : "2 18"}
              />
            );
          })}
        </svg>

        {/* Mentor decorativo */}
        {!locked && (
          <motion.div
            className="absolute flex flex-col items-center"
            style={{ left: MAP_W / 2 - 86 - 70, top: 2 * ROW_H + 14 }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="mb-1 rounded-xl bg-white px-2 py-1 text-[11px] font-black text-primary shadow-sm ring-1 ring-line">Bora! 💪</span>
            <MentorAvatar size={52} className="shadow-md" />
          </motion.div>
        )}

        {module.lessons.map((lesson, i) => {
          const status = statuses[i];
          const c = centers[i];
          return (
            <div
              key={lesson.id}
              ref={status === "current" ? currentRef : undefined}
              className="absolute"
              style={{ left: c.x, top: c.y, transform: "translate(-50%, -50%)", zIndex: open === lesson.id ? 20 : 1 }}
            >
              <LessonNode
                lesson={lesson}
                status={status}
                onClick={() => {
                  if (status === "premium") openPaywall(`Desbloqueie o Módulo ${module.number}: ${module.title}.`);
                  else setOpen((o) => (o === lesson.id ? null : lesson.id));
                }}
              />
            </div>
          );
        })}

        {/* Troféu do fim do módulo */}
        {!locked && (
          <div className="absolute flex flex-col items-center" style={{ left: MAP_W / 2 + 70, top: (module.lessons.length - 1) * ROW_H + 40 }}>
            <span
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl border-b-4",
                done === module.lessons.length ? "border-xp-dark bg-xp text-white" : "border-slate-300 bg-slate-200 text-slate-400",
              )}
            >
              <Trophy size={24} strokeWidth={2.4} />
            </span>
          </div>
        )}

        {/* Popover da lição */}
        <AnimatePresence>
          {open &&
            (() => {
              const i = module.lessons.findIndex((l) => l.id === open);
              const lesson = module.lessons[i];
              return (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setOpen(null)} />
                  <LessonPopover key={open} lesson={lesson} status={statuses[i]} top={centers[i].y + (lesson.kind === "boss" ? 82 : 74)} arrowX={centers[i].x} />
                </>
              );
            })()}
        </AnimatePresence>
      </div>
    </section>
  );
}

function LessonNode({ lesson, status, onClick }: { lesson: Lesson; status: LessonStatus; onClick: () => void }) {
  const boss = lesson.kind === "boss";
  const Icon = getIcon(lesson.icon);
  const size = boss ? 88 : 72;
  const isCurrent = status === "current";
  const closed = status === "locked" || status === "premium";
  const art = useImageState(lesson.art) === "ok" ? lesson.art : undefined;
  /** A ilustração fica dentro do botão, deixando um aro na cor do status. */
  const artSize = size - 16;

  return (
    <div className="relative flex flex-col items-center">
      {isCurrent && (
        <motion.span
          className="absolute -top-12 z-10 whitespace-nowrap rounded-xl border-2 border-b-4 border-line bg-white px-3 py-1.5 text-xs font-black uppercase tracking-wider text-primary"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {boss ? "Enfrentar!" : "Começar"}
          <span className="absolute -bottom-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-line bg-white" />
        </motion.span>
      )}

      {isCurrent && (
        <motion.span
          className={cn("absolute rounded-full border-4", boss ? "border-accent/40" : "border-primary/40")}
          style={{ width: size + 18, height: size + 18, top: -9 }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.8, 0.2, 0.8] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      )}

      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ scale: 1.04 }}
        aria-label={`${lesson.code} ${lesson.title}`}
        className={cn(
          "relative flex items-center justify-center rounded-full border-b-[7px] transition-[transform,border-width] duration-75 active:translate-y-1.5 active:border-b-[2px]",
          boss && status === "current"
            ? "border-accent-dark bg-accent text-white"
            : boss && status === "completed"
              ? "border-xp-dark bg-xp text-white"
              : NODE_STYLE[status],
        )}
        style={{ width: size, height: size }}
      >
        {art ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={art}
              alt=""
              width={artSize}
              height={artSize}
              draggable={false}
              className={cn("pointer-events-none absolute rounded-full object-cover", closed && "opacity-60 grayscale")}
              style={{ width: artSize, height: artSize, left: 8, top: 4 }}
            />
            {status === "completed" && (
              <span className={cn("absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-white", boss ? "bg-xp" : "bg-success")}>
                {boss ? <Crown size={14} strokeWidth={2.8} /> : <Check size={15} strokeWidth={3.5} />}
              </span>
            )}
            {status === "locked" && (
              <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-400 text-white">
                <Lock size={13} strokeWidth={2.8} />
              </span>
            )}
          </>
        ) : (
          <span className="pointer-events-none absolute inset-x-3 top-2 h-3 rounded-full bg-white/25" />
        )}
        {art ? null : status === "completed" ? (
          boss ? <Crown size={38} strokeWidth={2.6} /> : <Check size={34} strokeWidth={3.5} />
        ) : status === "locked" || status === "premium" ? (
          boss ? <Crown size={34} strokeWidth={2.4} /> : <Lock size={28} strokeWidth={2.6} />
        ) : (
          <Icon size={boss ? 40 : 32} strokeWidth={2.4} />
        )}
        {status === "premium" && (
          <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-xp text-white">
            <Crown size={14} />
          </span>
        )}
      </motion.button>
      <span className={cn("mt-1.5 rounded-lg px-2 py-0.5 text-[11px] font-black", status === "locked" || status === "premium" ? "text-slate-400" : "bg-white text-slate-600 shadow-sm ring-1 ring-line")}>
        {lesson.code}
      </span>
    </div>
  );
}

function LessonPopover({ lesson, status, top, arrowX }: { lesson: Lesson; status: LessonStatus; top: number; arrowX: number }) {
  const router = useRouter();
  const Icon = getIcon(lesson.icon);
  const locked = status === "locked";
  const boss = lesson.kind === "boss";
  const art = useImageState(lesson.art) === "ok" ? lesson.art : undefined;
  const ref = useRef<HTMLDivElement>(null);

  // Lição perto do rodapé: rola até o balão ficar inteiro acima do menu inferior
  useEffect(() => {
    const t = setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -8 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      style={{ top, transformOrigin: `${arrowX}px 0px` }}
      className={cn("absolute -left-4 -right-4 z-20 scroll-mb-28 rounded-3xl border-b-[6px] p-4", locked ? "border-slate-300 bg-slate-100" : boss ? "border-accent-dark bg-accent" : "border-primary-dark bg-primary")}
    >
      <span
        className={cn("absolute -top-2 h-4 w-4 rotate-45", locked ? "bg-slate-100" : boss ? "bg-accent" : "bg-primary")}
        style={{ left: arrowX + 16 - 8 }}
      />
      <div className={cn("flex items-start gap-3", locked ? "text-slate-500" : "text-white")}>
        <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl", locked ? "bg-slate-200" : "bg-white/20")}>
          {locked ? (
            <Lock size={22} />
          ) : art ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={art} alt="" width={44} height={44} className="h-full w-full object-cover" />
          ) : (
            <Icon size={22} strokeWidth={2.4} />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn("text-[11px] font-black uppercase tracking-wider", locked ? "text-slate-400" : "text-white/75")}>
            {boss ? "Chefão do módulo" : `Lição ${lesson.code}`}
          </p>
          <p className="text-[17px] font-black leading-tight">{lesson.title}</p>
          <p className={cn("mt-0.5 text-sm font-semibold", locked ? "text-slate-400" : "text-white/85")}>{lesson.subtitle}</p>
        </div>
      </div>

      {locked ? (
        <p className="mt-3 rounded-2xl bg-white px-3 py-2.5 text-center text-sm font-bold text-slate-500">Complete a lição anterior pra desbloquear 🔒</p>
      ) : (
        <>
          <div className="mt-3 flex gap-2 text-xs font-black text-white">
            <span className="flex items-center gap-1 rounded-lg bg-white/20 px-2 py-1">
              <Zap size={12} className="fill-white" /> +{lesson.xpReward} XP
            </span>
            <span className="flex items-center gap-1 rounded-lg bg-white/20 px-2 py-1">
              <Star size={12} className="fill-white" /> {lesson.cards.length} {lesson.cards.length === 1 ? "card" : "cards"}
            </span>
            {lesson.estimatedMinutes && (
              <span className="flex items-center gap-1 rounded-lg bg-white/20 px-2 py-1">
                <Clock size={12} strokeWidth={3} /> ~{lesson.estimatedMinutes} min
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => router.push(`/licao/${lesson.id}`)}
            className={cn(
              "mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-slate-200 bg-white text-[15px] font-black uppercase tracking-wide transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-0",
              boss ? "text-accent" : "text-primary",
            )}
          >
            {status === "completed" ? (
              <>
                <RotateCcw size={18} strokeWidth={3} /> Praticar de novo
              </>
            ) : (
              <>
                <Play size={18} strokeWidth={3} className="fill-current" /> {boss ? "Enfrentar" : "Começar"}
              </>
            )}
          </button>
        </>
      )}
    </motion.div>
  );
}
