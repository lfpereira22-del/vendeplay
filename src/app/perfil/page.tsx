"use client";

import {
  BookOpenCheck,
  ChevronRight,
  CloudCheck,
  CloudOff,
  Crown,
  Download,
  Flame,
  Lock,
  MessageCircle,
  MessageCircleHeart,
  RefreshCw,
  RotateCcw,
  Smartphone,
  Target,
  Trophy,
  Volume2,
  Music2,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { appConfig } from "@/config/app.config";
import { allLessons, track } from "@/lib/content/track";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/tones";
import { useFeedback } from "@/components/feedback/FeedbackProvider";
import { useInstall } from "@/components/install/InstallProvider";
import { AppFooter } from "@/components/layout/AppFooter";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { ToolsStrip } from "@/components/tools/ToolsStrip";
import { useMentor } from "@/components/mentor/MentorProvider";
import { RichText } from "@/components/ui/RichText";
import { useProgress } from "@/components/providers/ProgressProvider";
import { useSound } from "@/components/providers/SoundProvider";
import { ArtImage } from "@/components/ui/ArtImage";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { CreatorAvatar } from "@/components/ui/CreatorAvatar";
import { MentorAvatar } from "@/components/ui/MentorAvatar";

export default function ProfilePage() {
  return (
    <RequireOnboarding>
      <TopBar title="Perfil" />
      <Profile />
      <BottomNav />
    </RequireOnboarding>
  );
}

function Profile() {
  const { progress, syncStatus, update, actions } = useProgress();
  const { openPaywall } = usePaywall();
  const { openFeedback } = useFeedback();
  const install = useInstall();
  const [confirm, setConfirm] = useState(false);
  if (!progress) return null;

  const available = allLessons.filter((r) => r.lesson.cards.length > 0).length;
  const completed = Object.keys(progress.completedLessons).length;
  const accuracy = progress.stats.answered ? Math.round((progress.stats.correct / progress.stats.answered) * 100) : 0;
  const level = track.onboarding.levels.find((l) => l.id === progress.onboarding.level);
  const goal = track.onboarding.goals.find((g) => g.id === progress.onboarding.goal);
  const medals = allLessons.flatMap((r) =>
    r.lesson.reward ? [{ ...r.lesson.reward.medal, lesson: r.lesson, earned: !!progress.completedLessons[r.lesson.id] }] : [],
  );

  const stats = [
    { icon: Zap, label: "XP total", value: progress.xp, cls: "text-xp bg-xp-soft" },
    { icon: Flame, label: "Ofensiva", value: `${progress.streak.count} d`, cls: "text-accent bg-accent-soft" },
    { icon: Trophy, label: "Melhor ofensiva", value: `${progress.streak.best} d`, cls: "text-primary bg-primary-soft" },
    { icon: Target, label: "Precisão", value: `${accuracy}%`, cls: "text-success bg-success-soft" },
  ];

  return (
    <main className="px-4 pb-32 pt-4">
      <div className="flex items-center gap-4 rounded-3xl border border-line bg-white p-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-2xl font-black text-white">
          V
        </span>
        <div className="min-w-0">
          <p className="text-lg font-black text-ink">Vendedor(a) em ascensão</p>
          <p className="text-sm font-semibold text-muted">
            {level?.label ?? "—"} · {goal?.label ?? "—"}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border border-line bg-white p-4">
            <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", s.cls)}>
              <s.icon size={20} strokeWidth={2.6} />
            </span>
            <p className="mt-2 text-2xl font-black text-ink">{s.value}</p>
            <p className="text-xs font-bold text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-3xl border border-line bg-white p-4">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-soft text-success">
          <BookOpenCheck size={20} strokeWidth={2.6} />
        </span>
        <div className="flex-1">
          <p className="font-extrabold text-ink">Lições concluídas</p>
          <p className="text-sm font-semibold text-muted">
            {completed} de {available} disponíveis
          </p>
        </div>
      </div>

      {medals.length > 0 && (
        <>
          <h3 className="mb-3 mt-7 px-1 text-xs font-black uppercase tracking-wider text-muted">Medalhas</h3>
          <div className="space-y-2.5">
            {medals.map((m) => {
              const Icon = getIcon(m.icon);
              return (
                <div
                  key={m.id}
                  className={cn("flex items-center gap-3 rounded-3xl border p-3.5", m.earned ? "border-xp/40 bg-xp-soft" : "border-line bg-white")}
                >
                  {m.earned ? (
                    <ArtImage
                      src={m.image}
                      alt=""
                      width={256}
                      height={256}
                      className="h-12 w-12 shrink-0 rounded-full bg-white object-cover shadow-md ring-2 ring-white"
                      fallback={
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-xp to-accent text-white shadow-md">
                          <Icon size={24} strokeWidth={2.4} />
                        </span>
                      }
                    />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-slate-100 bg-slate-100 text-slate-400">
                      <Lock size={20} strokeWidth={2.6} />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className={cn("font-black leading-tight", m.earned ? "text-ink" : "text-slate-500")}>{m.name}</p>
                    <p className="text-xs font-semibold text-muted">
                      {m.earned
                        ? m.description
                        : `${m.lesson.kind === "boss" ? "Vença o Chefão" : m.lesson.kind === "challenge" ? "Vença o Desafio de Escala" : `Conclua a lição ${m.lesson.code}`}: ${m.lesson.title}`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      <SyncCard status={syncStatus} />

      <h3 className="mb-3 mt-7 px-1 text-xs font-black uppercase tracking-wider text-muted">Meta diária</h3>
      <div className="grid grid-cols-3 gap-2">
        {appConfig.game.dailyGoals.map((g) => {
          const sel = progress.onboarding.dailyMinutes === g.minutes;
          return (
            <button
              key={g.minutes}
              onClick={() => update((p) => ({ ...p, onboarding: { ...p.onboarding, dailyMinutes: g.minutes } }))}
              className={cn(
                "rounded-2xl border-2 border-b-4 py-3 text-center transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-2",
                sel ? "border-primary bg-primary-soft text-primary-dark" : "border-line bg-white text-ink",
              )}
            >
              <span className="block text-lg font-black">{g.minutes} min</span>
              <span className="block text-[11px] font-bold text-muted">{g.xp} XP/dia</span>
            </button>
          );
        })}
      </div>

      <ToolsStrip className="mt-7" />

      <h3 className="mb-3 mt-7 px-1 text-xs font-black uppercase tracking-wider text-muted">Som</h3>
      <SoundCard />

      <MeetMentor />

      <Link
        href="/revisar"
        className="mt-3 flex w-full items-center gap-3 rounded-3xl border-2 border-b-[6px] border-line bg-white p-4 text-left transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-2"
      >
        <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-danger-soft text-danger">
          <RotateCcw size={24} strokeWidth={2.6} />
          {progress.mistakes.length > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-danger px-1 text-[10px] font-black text-white">
              {progress.mistakes.length}
            </span>
          )}
        </span>
        <span className="flex-1">
          <span className="block font-black text-ink">Revisar e treinar</span>
          <span className="block text-sm font-semibold text-muted">
            {progress.mistakes.length > 0 ? "Seus erros e a Revisão Inteligente" : "Nenhum erro na fila. Treine seus pontos fracos!"}
          </span>
        </span>
        <ChevronRight size={20} strokeWidth={3} className="text-muted" />
      </Link>

      {install.available && (
        <button
          onClick={() => install.openInstall("perfil")}
          className="mt-3 flex w-full items-center gap-3 rounded-3xl border-2 border-b-[6px] border-primary/30 bg-primary-soft p-4 text-left transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-2"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white">
            <Download size={24} strokeWidth={2.6} />
          </span>
          <span className="flex-1">
            <span className="block font-black text-ink">Instalar o app no celular</span>
            <span className="block text-sm font-semibold text-muted">Abre com 1 toque, em tela cheia</span>
          </span>
          <ChevronRight size={20} strokeWidth={3} className="text-primary" />
        </button>
      )}

      <button
        onClick={() => openPaywall()}
        className={cn(
          "mt-3",
          "flex w-full items-center gap-3 rounded-3xl border-b-[6px] border-[#4C1D95] bg-gradient-to-br from-primary to-[#9333EA] p-4 text-left text-white transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-2",
        )}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-xp">
          <Crown size={26} />
        </span>
        <span className="flex-1">
          <span className="block font-black">{progress.pro.waitlist ? "Você está na lista VIP do Pro" : `Conheça o ${appConfig.name} Pro`}</span>
          <span className="block text-sm font-semibold text-white/80">Fases 3 e 4, vidas ilimitadas e ferramentas</span>
        </span>
      </button>

      <button
        onClick={() => openFeedback({ context: "perfil" })}
        className="mt-3 flex w-full items-center gap-3 rounded-3xl border-2 border-b-[6px] border-line bg-white p-4 text-left transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-2"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <MessageCircleHeart size={26} strokeWidth={2.4} />
        </span>
        <span className="flex-1">
          <span className="block font-black text-ink">Ajude a melhorar o {appConfig.name}</span>
          <span className="block text-sm font-semibold text-muted">Você tá no beta! Conta o que achou</span>
        </span>
      </button>

      {appConfig.creator.visible && (
        <Link
          href="/sobre"
          className="mt-3 flex w-full items-center gap-3 rounded-3xl border-2 border-b-[6px] border-line bg-white p-4 text-left transition-[transform,border-width] duration-75 active:translate-y-1 active:border-b-2"
        >
          <CreatorAvatar size={48} className="!ring-2" />
          <span className="flex-1">
            <span className="block font-black text-ink">Quem criou o {appConfig.name}</span>
            <span className="block text-sm font-semibold text-muted">{appConfig.creator.headline}</span>
          </span>
          <ChevronRight size={20} strokeWidth={3} className="text-slate-400" />
        </Link>
      )}

      <Button variant="ghost" full className="mt-6 !text-danger" onClick={() => setConfirm(true)}>
        <RotateCcw size={18} /> Recomeçar do zero
      </Button>

      <BottomSheet open={confirm} onClose={() => setConfirm(false)}>
        <div className="px-6 pt-6 text-center">
          <MentorAvatar size={56} className="mx-auto" />
          <h3 className="mt-3 text-xl font-black text-ink">Apagar todo o progresso?</h3>
          <p className="mt-1 font-semibold text-muted">XP, ofensiva, lições e erros salvos neste aparelho vão sumir. Não dá pra desfazer.</p>
          <div className="mt-5 space-y-2">
            <Button full onClick={() => setConfirm(false)}>
              Manter meu progresso
            </Button>
            <Button full variant="ghost" className="!text-danger" onClick={() => void actions.reset().then(() => setConfirm(false))}>
              Apagar e recomeçar
            </Button>
          </div>
        </div>
      </BottomSheet>
      <AppFooter className="mt-10" feedback={false} />
    </main>
  );
}

function SoundCard() {
  const { music, sfx, toggleMusic, toggleSfx } = useSound();
  const rows = [
    { icon: Music2, title: "Música de fundo", text: "Lo-fi tranquilo pra estudar", on: music, toggle: toggleMusic },
    { icon: Volume2, title: "Efeitos sonoros", text: "Acertos, erros e conquistas", on: sfx, toggle: toggleSfx },
  ];
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
      {rows.map((r) => (
        <button
          key={r.title}
          type="button"
          role="switch"
          aria-checked={r.on}
          onClick={r.toggle}
          className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-slate-50"
        >
          <span
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl transition",
              r.on ? "bg-primary-soft text-primary" : "bg-slate-100 text-slate-400",
            )}
          >
            <r.icon size={20} strokeWidth={2.6} />
          </span>
          <span className="flex-1">
            <span className="block font-extrabold text-ink">{r.title}</span>
            <span className="block text-sm font-semibold text-muted">{r.text}</span>
          </span>
          <span className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors", r.on ? "bg-success" : "bg-slate-300")}>
            <span className={cn("absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-[left]", r.on ? "left-6" : "left-1")} />
          </span>
        </button>
      ))}
    </div>
  );
}

const SYNC = {
  synced: { icon: CloudCheck, title: "Progresso salvo na nuvem", text: "Tudo guardado com segurança", cls: "bg-success-soft text-success" },
  syncing: { icon: RefreshCw, title: "Sincronizando…", text: "Enviando suas últimas conquistas", cls: "bg-primary-soft text-primary" },
  error: { icon: CloudOff, title: "Sem conexão com a nuvem", text: "Salvo neste aparelho — envio assim que der", cls: "bg-xp-soft text-xp-dark" },
  local: { icon: Smartphone, title: "Salvo neste aparelho", text: "Sincronização na nuvem desligada", cls: "bg-slate-100 text-slate-500" },
} as const;

function SyncCard({ status }: { status: keyof typeof SYNC }) {
  const s = SYNC[status];
  return (
    <div className="mt-4 flex items-center gap-3 rounded-3xl border border-line bg-white p-4">
      <span className={cn("flex h-10 w-10 items-center justify-center rounded-xl", s.cls)}>
        <s.icon size={20} strokeWidth={2.6} className={status === "syncing" ? "animate-spin" : ""} />
      </span>
      <div className="flex-1">
        <p className="font-extrabold text-ink">{s.title}</p>
        <p className="text-sm font-semibold text-muted">{s.text}</p>
      </div>
    </div>
  );
}

/** Cartão "Conheça o mentor": quem ele é e o botão para conversar. */
function MeetMentor() {
  const { openMentor } = useMentor();
  const { name, role, voice } = track.mentor;
  return (
    <section className="mt-7 rounded-3xl border-2 border-b-[6px] border-line bg-white p-4">
      <div className="flex items-center gap-3">
        <MentorAvatar size={60} mood="feliz" />
        <div className="min-w-0">
          <p className="text-[11px] font-black uppercase tracking-wider text-primary">Conheça seu mentor</p>
          <p className="text-lg font-black leading-tight text-ink">{name}</p>
          <p className="text-sm font-semibold text-muted">{role}</p>
        </div>
      </div>
      {voice?.bio[0] && (
        <p className="mt-3 text-[15px] font-semibold leading-snug text-slate-600">
          <RichText text={voice.bio[0]} />
        </p>
      )}
      <Button full variant="white" size="md" className="mt-3" onClick={openMentor}>
        <MessageCircle size={18} /> Conversar com o {name}
      </Button>
    </section>
  );
}
