"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CircleCheck, Clock, ExternalLink, Share2, Sparkles, Zap } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { appConfig } from "@/config/app.config";
import type { NewsBlock } from "@/lib/content/types";
import { NEWS_TAG, getNews, news, newsCover, newsDate } from "@/lib/content/news";
import { CARD_IMAGE_SIZES, HERO_WIDTHS } from "@/lib/images";
import { markNewsSeen } from "@/lib/content/news-seen";
import { track } from "@/lib/analytics";
import { NEWS_XP } from "@/lib/progress/engine";
import { TONE, cn } from "@/lib/tones";
import { useWideLayout } from "@/lib/useWideLayout";
import { DesktopChrome } from "@/components/layout/DesktopChrome";
import { useProgress } from "@/components/providers/ProgressProvider";
import { AppFooter } from "@/components/layout/AppFooter";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { CalloutBox } from "@/components/ui/CalloutBox";
import { IconBadge } from "@/components/ui/IconBadge";
import { RichText } from "@/components/ui/RichText";
import { NewsCard } from "./NewsCard";

/**
 * Artigo das Novidades. Abre para qualquer pessoa (o link é compartilhável);
 * quem já está na trilha ganha +10 XP ao chegar ao fim, uma vez por artigo.
 */
export function NewsArticleScreen({ slug }: { slug: string }) {
  const article = getNews(slug)!;
  const router = useRouter();
  useWideLayout();
  const { progress, ready, actions } = useProgress();
  const member = !!progress?.onboarding.completed;
  const alreadyRead = !!progress?.newsRead?.[slug];
  const [justEarned, setJustEarned] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const tag = NEWS_TAG[article.tag];

  useEffect(() => markNewsSeen([slug]), [slug]);

  // Métrica: abriu o artigo (member=false é quem chegou por um link compartilhado)
  const opened = useRef<string | null>(null);
  useEffect(() => {
    if (!ready || opened.current === slug) return;
    opened.current = slug;
    track("news_open", { props: { slug, member } });
  }, [ready, slug, member]);

  // Chegou ao fim do texto: conta como lido (e dá o XP na primeira vez)
  useEffect(() => {
    if (!ready || !member || alreadyRead || !endRef.current) return;
    const el = endRef.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        actions.readNews(slug);
        track("news_read", { props: { slug } });
        setJustEarned(true);
      },
      { threshold: 1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ready, member, alreadyRead, slug, actions]);

  const url = `${appConfig.url}/novidades/${slug}`;
  const share = async () => {
    track("news_share", { props: { slug } });
    const text = `${article.title}\n${article.summary}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.title, text, url });
        return;
      } catch {
        /* cancelou: tudo bem */
      }
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener");
  };

  const more = news.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <div className="min-h-dvh pb-12">
      <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-line bg-bg/85 px-3 pb-2 pt-[max(env(safe-area-inset-top),10px)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? router.back() : router.push("/novidades"))}
          aria-label="Voltar"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
        >
          <ArrowLeft size={24} strokeWidth={3} />
        </button>
        <span className="min-w-0 flex-1 truncate text-base font-black text-ink">Novidades</span>
        <button
          type="button"
          onClick={share}
          aria-label="Compartilhar"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
        >
          <Share2 size={22} strokeWidth={2.6} />
        </button>
      </header>

      <article className="px-4 xl:mx-auto xl:max-w-[680px] xl:px-0">
        <ArtImage
          src={newsCover(slug)}
          widths={HERO_WIDTHS}
          sizes={CARD_IMAGE_SIZES}
          width={1200}
          height={675}
          className="mt-4 aspect-video w-full rounded-3xl border border-line bg-slate-50 object-cover"
          fallback={null}
        />
        <div className="mt-4 flex items-center gap-2.5">
          <IconBadge icon={article.icon} tone={tag.tone} size="sm" />
          <p className="flex flex-wrap items-center gap-x-2 text-xs font-black uppercase tracking-wide">
            <span className={TONE[tag.tone].text}>{tag.label}</span>
            <span className="text-muted">{newsDate(article.date)}</span>
            <span className="flex items-center gap-1 text-muted">
              <Clock size={12} strokeWidth={3} /> {article.readMinutes} min
            </span>
          </p>
        </div>
        <h1 className="mt-2 text-[1.6rem] font-black leading-[1.15] text-ink">{article.title}</h1>
        <p className="mt-2 text-base font-semibold leading-snug text-muted">{article.summary}</p>

        {/* Em 30 segundos */}
        <section className="mt-5 rounded-3xl border-2 border-primary/20 bg-primary-soft p-4">
          <h2 className="flex items-center gap-1.5 text-sm font-black uppercase tracking-wide text-primary">
            <Zap size={16} strokeWidth={3} /> Em 30 segundos
          </h2>
          <ul className="mt-2 space-y-2">
            {article.quick.map((q, i) => (
              <li key={i} className="flex gap-2 text-[15px] font-semibold leading-snug text-ink">
                <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-primary" />
                <RichText text={q} />
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-5 space-y-4">
          {article.body.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>

        {/* Como aplicar hoje */}
        <section className="mt-6 rounded-3xl border-2 border-b-4 border-success/30 bg-success-soft p-4">
          <h2 className="text-lg font-black text-ink">Como aplicar hoje</h2>
          <ol className="mt-3 space-y-3">
            {article.apply.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success text-sm font-black text-white">{i + 1}</span>
                <span className="pt-0.5 text-[15px] font-semibold leading-snug text-ink">
                  <RichText text={s} strongClass="font-black text-success-dark" />
                </span>
              </li>
            ))}
          </ol>
          {article.cta && (
            <Button
              variant="success"
              size="md"
              full
              className="mt-4 max-[379px]:px-3 max-[379px]:text-[13px]"
              onClick={() => {
                track("news_cta", { props: { slug, href: article.cta!.href } });
                router.push(article.cta!.href);
              }}
            >
              {article.cta.label} <ArrowRight size={18} strokeWidth={3} />
            </Button>
          )}
        </section>

        {/* Fim do texto: marca como lido */}
        <div ref={endRef} className="mt-5">
          <AnimatePresence mode="wait">
            {member && (alreadyRead || justEarned) ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-2xl py-3 text-sm font-black",
                  justEarned ? "bg-xp-soft text-xp-dark" : "bg-slate-100 text-slate-500",
                )}
              >
                {justEarned ? (
                  <>
                    <Sparkles size={18} strokeWidth={2.8} /> Leitura concluída: +{NEWS_XP} XP
                  </>
                ) : (
                  <>
                    <CircleCheck size={18} strokeWidth={2.8} /> Você já leu este artigo
                  </>
                )}
              </motion.div>
            ) : !member && ready ? (
              <motion.div
                key="join"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-3xl border-b-[6px] border-primary-dark bg-primary p-4 text-white"
              >
                <p className="text-lg font-black leading-tight">Aprenda a vender com lucro jogando</p>
                <p className="mt-1 text-sm font-semibold text-white/85">Aulas de 5 minutos sobre preço, anúncio, frete e live. Comece grátis.</p>
                <Button variant="xp" size="md" full className="mt-3" onClick={() => router.push("/onboarding")}>
                  Começar grátis <ArrowRight size={18} strokeWidth={3} />
                </Button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <Button variant="white" size="md" full className="mt-3" onClick={share}>
          <Share2 size={18} strokeWidth={2.8} /> Mandar para um amigo
        </Button>

        {/* Fontes */}
        <section className="mt-6">
          <h2 className="text-xs font-black uppercase tracking-wide text-muted">Fontes</h2>
          <ul className="mt-2 space-y-1.5">
            {article.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-1.5 text-sm font-bold leading-snug text-slate-500 underline decoration-slate-300 underline-offset-2 hover:text-primary"
                >
                  <ExternalLink size={14} strokeWidth={2.6} className="mt-0.5 shrink-0" />
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs font-semibold leading-snug text-slate-400">
            Taxas e regras mudam com frequência. Confira sempre no painel da plataforma e, em impostos, com o seu contador.
          </p>
        </section>

        {/* Leia também */}
        {more.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-black text-ink">Leia também</h2>
            <ul className="mt-3 space-y-3 xl:grid xl:grid-cols-2 xl:gap-3 xl:space-y-0">
              {more.map((a) => (
                <li key={a.slug}>
                  <NewsCard article={a} read={!!progress?.newsRead?.[a.slug]} />
                </li>
              ))}
            </ul>
            <Link href="/novidades" className="mt-3 block text-center text-sm font-black text-primary">
              Ver todas as novidades
            </Link>
          </section>
        )}
      </article>
      <AppFooter className="mt-10" />
      <DesktopChrome />
    </div>
  );
}

function Block({ block }: { block: NewsBlock }) {
  switch (block.type) {
    case "h":
      return <h2 className="pt-2 text-xl font-black leading-tight text-ink">{block.text}</h2>;
    case "p":
      return (
        <p className="text-[16px] font-medium leading-relaxed text-slate-700">
          <RichText text={block.text} strongClass="font-extrabold text-ink" />
        </p>
      );
    case "list":
      return (
        <ul className="space-y-2.5">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-2.5 text-[16px] font-medium leading-relaxed text-slate-700">
              <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
              <span>
                <RichText text={it} strongClass="font-extrabold text-ink" />
              </span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return <CalloutBox callout={block.callout} />;
  }
}
