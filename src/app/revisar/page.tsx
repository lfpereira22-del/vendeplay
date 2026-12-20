"use client";

import { motion } from "framer-motion";
import { Heart, RotateCcw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { appConfig } from "@/config/app.config";
import { CARD_TYPE_META, cardPreview, getCard, getLesson } from "@/lib/content/track";
import { SQUARE_WIDTHS } from "@/lib/images";
import { SmartReview } from "@/components/home/SmartReview";
import { AppFooter } from "@/components/layout/AppFooter";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { useProgress } from "@/components/providers/ProgressProvider";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { IconBadge } from "@/components/ui/IconBadge";

export default function ReviewPage() {
  return (
    <RequireOnboarding>
      <TopBar title="Revisar" />
      <ReviewList />
      <BottomNav />
    </RequireOnboarding>
  );
}

function ReviewList() {
  const router = useRouter();
  const { progress } = useProgress();
  if (!progress) return null;

  const items = progress.mistakes.map((m) => ({ m, found: getCard(m.cardId), ref: getLesson(m.lessonId) })).filter((x) => x.found && x.ref);

  if (items.length === 0) {
    return (
      <main className="flex flex-col items-center px-8 pb-32 pt-16 text-center">
        <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14 }}>
          <ArtImage
            src={appConfig.art.reviewEmpty}
            widths={SQUARE_WIDTHS}
            sizes="176px"
            width={800}
            height={800}
            className="h-44 w-44 rounded-[40px] object-cover shadow-lg ring-4 ring-white"
            fallback={
              <span className="flex h-24 w-24 items-center justify-center rounded-[28px] border-b-[6px] border-success-dark bg-success text-white">
                <ShieldCheck size={48} strokeWidth={2.2} />
              </span>
            }
          />
        </motion.div>
        <h2 className="mt-6 text-2xl font-black text-ink">Nenhum erro pra revisar!</h2>
        <p className="mt-2 font-semibold text-muted">Quando você errar algum card, ele aparece aqui pra você treinar de novo. Erro revisado não volta! 😉</p>
        <Link href="/" className="mt-8 w-full">
          <Button full>Ir pra trilha</Button>
        </Link>
        <SmartReview className="mt-10 w-full text-left" />
        <AppFooter className="mt-10" />
      </main>
    );
  }

  return (
    <main className="px-4 pb-32 pt-4">
      <div className="relative overflow-hidden rounded-3xl border-b-[6px] border-accent-dark bg-accent p-5 text-white">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
            <RotateCcw size={30} strokeWidth={2.4} />
          </span>
          <div>
            <p className="text-2xl font-black">
              {items.length} {items.length === 1 ? "card" : "cards"}
            </p>
            <p className="text-sm font-bold text-white/85">esperando sua revanche</p>
          </div>
        </div>
        <p className="relative mt-3 flex items-center gap-1.5 text-sm font-bold text-white/90">
          <Heart size={16} className="fill-white" /> Cada acerto na revisão devolve 1 vida
        </p>
        <button
          onClick={() => router.push("/revisar/praticar")}
          className="relative mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-slate-200 bg-white text-[15px] font-black uppercase tracking-wide text-accent transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-0"
        >
          <RotateCcw size={18} strokeWidth={3} /> Praticar tudo
        </button>
      </div>

      <SmartReview className="mt-7" />

      <h3 className="mb-3 mt-7 px-1 text-xs font-black uppercase tracking-wider text-muted">Seus erros</h3>
      <ul className="space-y-3">
        {items.map(({ m, found, ref }, i) => {
          const meta = CARD_TYPE_META[found!.card.type];
          return (
            <motion.li
              key={m.cardId}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-3xl border border-line bg-white p-4 shadow-[0_2px_0_var(--vp-line)]"
            >
              <div className="flex items-start gap-3">
                <IconBadge icon={meta.icon} tone={found!.card.type === "boss_chat" ? "accent" : "primary"} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-black uppercase tracking-wider">
                    <span className="text-primary">{meta.label}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-muted">{ref!.lesson.kind === "boss" ? ref!.lesson.title : `${ref!.lesson.code} ${ref!.lesson.title}`}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[15px] font-bold leading-snug text-ink">{cardPreview(found!.card)}</p>
                  {m.misses > 1 && (
                    <span className="mt-1.5 inline-block rounded-lg bg-danger-soft px-2 py-0.5 text-[11px] font-black text-danger">errou {m.misses}x</span>
                  )}
                </div>
              </div>
              <Button variant="white" size="md" full className="mt-3" onClick={() => router.push(`/revisar/praticar?card=${encodeURIComponent(m.cardId)}`)}>
                <RotateCcw size={16} strokeWidth={3} /> Refazer
              </Button>
            </motion.li>
          );
        })}
      </ul>
      <AppFooter className="mt-10" />
    </main>
  );
}
