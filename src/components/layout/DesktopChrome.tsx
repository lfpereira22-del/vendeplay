"use client";

import { UserAvatar } from "@/components/profile/UserAvatar";
import { ChevronRight, Crown, Flame, Heart, Music2, Smartphone, Zap } from "lucide-react";
import Link from "next/link";
import { appConfig } from "@/config/app.config";
import { COPYRIGHT_YEARS } from "@/components/layout/AppFooter";
import { NEWS_TAG, news } from "@/lib/content/news";
import { useUnseenNews } from "@/lib/content/news-seen";
import { dailyGoalXp, dayKey, todayXp } from "@/lib/progress/engine";
import { TONE, cn } from "@/lib/tones";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";
import { useSound } from "@/components/providers/SoundProvider";
import { IconBadge } from "@/components/ui/IconBadge";
import { Logo } from "@/components/ui/Logo";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useNavTabs } from "./BottomNav";

/**
 * Computador (1024px ou mais): menu na lateral esquerda e painel na direita,
 * presos às bordas da coluna do app (que continua no centro). No celular, nada aparece.
 */
const SIDE = "w-[240px]";
const GAP = "20px";

export function DesktopChrome() {
  return (
    <>
      <SideMenu />
      <SidePanel />
    </>
  );
}

function SideMenu() {
  const tabs = useNavTabs();
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  const { music, toggleMusic } = useSound();
  const pro = !!progress?.pro.active;

  return (
    <aside
      aria-label="Menu"
      className={cn("fixed top-0 z-30 hidden h-dvh flex-col py-6 lg:flex", SIDE)}
      style={{ right: `calc(50% + var(--vp-center) / 2 + ${GAP})` }}
    >
      <Link href="/" className="px-3" aria-label={`${appConfig.name}: início`}>
        <Logo size={36} />
      </Link>

      <nav className="mt-7">
        <ul className="space-y-1.5">
          {tabs.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                aria-current={t.active ? "page" : undefined}
                className={cn(
                  "relative flex h-12 items-center gap-3 rounded-2xl border-2 px-3 text-[15px] font-black uppercase tracking-wide transition",
                  t.active ? "border-primary/30 bg-primary-soft text-primary" : "border-transparent text-slate-500 hover:bg-white/70",
                )}
              >
                <t.icon size={24} strokeWidth={2.4} />
                <span className="flex-1">{t.label}</span>
                {!!t.badge && <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-danger px-1.5 text-xs text-white">{t.badge}</span>}
                {t.dot && !t.badge && (
                  <span className="h-3 w-3 rounded-full bg-danger">
                    <span className="sr-only">Tem novidade</span>
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto space-y-1.5">
        <button
          type="button"
          onClick={toggleMusic}
          aria-pressed={music}
          className="flex h-11 w-full items-center gap-3 rounded-2xl px-3 text-sm font-extrabold text-slate-500 transition hover:bg-white/70"
        >
          <Music2 size={20} strokeWidth={2.4} className={music ? "text-primary" : ""} />
          Música {music ? "ligada" : "desligada"}
        </button>
        {progress && !pro && (
          <button
            type="button"
            onClick={() => openPaywall()}
            className="flex h-11 w-full items-center gap-3 rounded-2xl px-3 text-sm font-extrabold text-xp-dark transition hover:bg-xp-soft"
          >
            <Crown size={20} strokeWidth={2.4} /> Conheça o Pro
          </button>
        )}
        <p className="px-3 pt-2 text-xs font-bold text-slate-400">
          {appConfig.release.stage} {appConfig.release.version}
        </p>
        <p className="px-3 pt-1 text-[11px] font-semibold leading-snug text-slate-400">
          © {COPYRIGHT_YEARS} · Feito por {appConfig.release.author} ·{" "}
          <Link href="/termos" className="underline decoration-slate-300 underline-offset-2 hover:text-slate-500">
            Termos
          </Link>
        </p>
      </div>
    </aside>
  );
}

function SidePanel() {
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  const unseen = useUnseenNews(progress);
  if (!progress?.onboarding.completed) {
    return (
      <PanelShell>
        <QrCard />
      </PanelShell>
    );
  }

  const goal = dailyGoalXp(progress);
  const today = todayXp(progress);
  const pro = progress.pro.active;
  const streakToday = progress.streak.lastActiveDay === dayKey();
  const article = news.find((a) => !progress.newsRead?.[a.slug]) ?? news[0];
  const fresh = !!article && unseen.some((a) => a.slug === article.slug);

  return (
    <PanelShell>
      {/* Seu dia */}
      <section className="rounded-3xl border-2 border-line bg-white p-4">
        <div className="flex items-center gap-2.5">
          {progress.avatar && <UserAvatar size={32} />}
          <h2 className="text-sm font-black uppercase tracking-wide text-muted">Seu dia</h2>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <Stat
            icon={<Flame size={20} strokeWidth={2.4} className={streakToday ? "fill-accent/30" : ""} />}
            tone="text-accent"
            value={progress.streak.count}
            label="ofensiva"
          />
          <Stat icon={<Zap size={20} strokeWidth={2.4} className="fill-xp" />} tone="text-xp-dark" value={progress.xp} label="XP total" />
          <Stat
            icon={<Heart size={20} strokeWidth={2.4} className="fill-danger" />}
            tone="text-danger"
            value={pro ? "∞" : progress.hearts.count}
            label="vidas"
          />
        </div>
        <p className="mt-4 text-sm font-black text-ink">
          Meta do dia{" "}
          <span className="font-bold text-muted">
            · {Math.min(today, goal)}/{goal} XP
          </span>
        </p>
        <ProgressBar value={today / goal} color="bg-xp" className="mt-2" height="h-3" />
      </section>

      {/* Novidade */}
      {article && (
        <Link
          href={`/novidades/${article.slug}`}
          className="block rounded-3xl border-2 border-b-4 border-line bg-white p-4 transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
        >
          <span className="flex items-center gap-2">
            <IconBadge icon={article.icon} tone={NEWS_TAG[article.tag].tone} size="sm" />
            <span className={cn("text-[11px] font-black uppercase tracking-wide", TONE[NEWS_TAG[article.tag].tone].text)}>Novidade</span>
            {fresh && <span className="rounded-md bg-danger px-1.5 py-px text-[10px] font-black uppercase text-white">Novo</span>}
          </span>
          <span className="mt-2 block font-black leading-snug text-ink">{article.title}</span>
          <span className="mt-1 flex items-center gap-0.5 text-xs font-extrabold text-primary">
            Ler em {article.readMinutes} min <ChevronRight size={14} strokeWidth={3} />
          </span>
        </Link>
      )}

      {/* Pro */}
      {!pro && (
        <button
          type="button"
          onClick={() => openPaywall()}
          className="block w-full rounded-3xl border-2 border-b-4 border-xp/30 bg-xp-soft p-4 text-left transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
        >
          <span className="flex items-center gap-2 font-black text-ink">
            <Crown size={20} strokeWidth={2.6} className="text-xp-dark" /> VendePlay Pro
          </span>
          <span className="mt-1 block text-sm font-semibold leading-snug text-slate-600">Trilha inteira, bônus de Live e vidas sem limite.</span>
          <span className="mt-1 block text-sm font-black text-xp-dark">A partir de R$ 9,90/mês</span>
        </button>
      )}

      <QrCard />
    </PanelShell>
  );
}

function PanelShell({ children }: { children: React.ReactNode }) {
  return (
    <aside
      aria-label="Resumo"
      className={cn("no-scrollbar fixed top-0 z-30 hidden h-dvh space-y-3 overflow-y-auto py-6 lg:block", SIDE)}
      style={{ left: `calc(50% + var(--vp-center) / 2 + ${GAP})` }}
    >
      {children}
    </aside>
  );
}

function Stat({ icon, tone, value, label }: { icon: React.ReactNode; tone: string; value: React.ReactNode; label: string }) {
  return (
    <div className="rounded-2xl bg-slate-50 py-2">
      <span className={cn("flex items-center justify-center gap-1 text-lg font-black", tone)}>
        {icon}
        {value}
      </span>
      <span className="block text-[11px] font-bold text-muted">{label}</span>
    </div>
  );
}

/** Leva o app para o celular: aponta a câmera e abre o VendePlay. */
function QrCard() {
  return (
    <section className="rounded-3xl border-2 border-line bg-white p-4">
      <h2 className="flex items-center gap-1.5 font-black text-ink">
        <Smartphone size={18} strokeWidth={2.6} className="text-primary" /> Leve no celular
      </h2>
      <p className="mt-1 text-xs font-semibold leading-snug text-muted">Aponte a câmera do celular para abrir o VendePlay e instalar na tela inicial.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/qr-vendeplay.svg" alt={`QR code para abrir ${appConfig.url}`} width={140} height={140} className="mx-auto mt-3 h-[140px] w-[140px]" />
    </section>
  );
}
