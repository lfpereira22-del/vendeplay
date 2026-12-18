"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, MessageCircleHeart, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { appConfig } from "@/config/app.config";
import { getIcon, type IconKey } from "@/lib/icons";
import { useFeedback } from "@/components/feedback/FeedbackProvider";
import { AppFooter } from "@/components/layout/AppFooter";
import { Button } from "@/components/ui/Button";
import { CreatorAvatar } from "@/components/ui/CreatorAvatar";
import { RichText } from "@/components/ui/RichText";

export default function AboutPage() {
  const router = useRouter();
  const { openFeedback } = useFeedback();
  const { creator } = appConfig;

  return (
    <div className="min-h-dvh pb-10">
      <header className="flex items-center gap-2 px-3 pb-1 pt-[max(env(safe-area-inset-top),12px)]">
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? router.back() : router.push("/"))}
          aria-label="Voltar"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
        >
          <ArrowLeft size={24} strokeWidth={3} />
        </button>
        <h1 className="text-lg font-black text-ink">Sobre o criador</h1>
      </header>

      <main className="px-4">
        {/* Cartão de apresentação */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="relative mt-2 overflow-hidden rounded-3xl border-b-[6px] border-primary-dark bg-primary px-5 pb-5 pt-6 text-center text-white"
        >
          <div className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-12 -left-6 h-28 w-28 rounded-full bg-white/5" />
          <CreatorAvatar size={104} className="relative mx-auto shadow-lg ring-white/90" />
          <h2 className="relative mt-3 text-2xl font-black leading-tight">{creator.name}</h2>
          <p className="relative text-sm font-bold text-white/80">{creator.role}</p>
          <p className="relative mx-auto mt-3 max-w-[300px] text-[17px] font-extrabold leading-snug">{creator.headline}</p>
        </motion.section>

        {/* Destaques */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {creator.highlights.map((h, i) => {
            const Icon = getIcon(h.icon as IconKey);
            return (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
                className="flex flex-col items-center rounded-2xl border border-line bg-white px-2 py-3 text-center shadow-[0_2px_0_var(--vp-line)]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent-dark">
                  <Icon size={19} strokeWidth={2.5} aria-hidden />
                </span>
                <span className="mt-1.5 text-[15px] font-black leading-tight text-ink">{h.value}</span>
                <span className="mt-0.5 text-[11px] font-bold leading-tight text-muted">{h.label}</span>
              </motion.div>
            );
          })}
        </div>

        {/* História */}
        <section className="mt-4 space-y-3 rounded-3xl border border-line bg-white p-5 shadow-[0_2px_0_var(--vp-line)]">
          {creator.bio.map((p, i) => (
            <p key={i} className="text-[15.5px] font-semibold leading-relaxed text-slate-700">
              <RichText text={p} strongClass="font-extrabold text-ink" />
            </p>
          ))}
          <p className="pt-1 text-right font-black text-primary">— {appConfig.release.author}</p>
        </section>

        {creator.links.length > 0 && (
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {creator.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-sm font-black text-primary ring-1 ring-line"
              >
                {l.label} <ExternalLink size={14} strokeWidth={2.6} />
              </a>
            ))}
          </div>
        )}

        <div className="mt-5 space-y-2">
          <Button full onClick={() => router.push("/")}>
            <Play size={18} strokeWidth={3} className="fill-current" /> Bora jogar
          </Button>
          <Button full variant="ghost" onClick={() => openFeedback({ context: "sobre", title: `Mande um recado pro ${creator.name.split(" ")[0]}` })}>
            <MessageCircleHeart size={18} /> Mandar um recado
          </Button>
        </div>
      </main>

      <AppFooter className="mt-8" feedback={false} />
    </div>
  );
}
