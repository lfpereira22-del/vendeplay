"use client";

import { Crown, Lock, RotateCcw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import { appConfig } from "@/config/app.config";
import { getLesson } from "@/lib/content/track";
import { lessonStatus } from "@/lib/progress/engine";
import { Splash } from "@/components/layout/Splash";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { LessonPlayer } from "@/components/player/LessonPlayer";
import { useProgress } from "@/components/providers/ProgressProvider";
import { Button } from "@/components/ui/Button";
import { OutOfHeartsArt } from "@/components/ui/OutOfHeartsArt";

interface GateProps {
  /** Ícone pequeno num quadradinho… */
  icon?: React.ReactNode;
  /** …ou uma ilustração que ocupa a largura. */
  art?: React.ReactNode;
  title: string;
  text: string;
  children: React.ReactNode;
}

function Gate({ icon, art, title, text, children }: GateProps) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      {art ?? <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-sm ring-1 ring-line">{icon}</span>}
      <h1 className="mt-5 text-2xl font-black text-ink">{title}</h1>
      <p className="mt-2 font-semibold text-muted">{text}</p>
      <div className="mt-8 w-full space-y-2">{children}</div>
    </div>
  );
}

export function LessonScreen({ id }: { id: string }) {
  const router = useRouter();
  const { progress, ready } = useProgress();
  const { openPaywall } = usePaywall();
  const home = () => router.push("/");
  /** Depois que o player abriu, as travas de entrada (vidas/bloqueio) não se aplicam mais. */
  const started = useRef(false);

  if (!ready || !progress) return <Splash />;
  const ref = getLesson(id);

  if (!ref || ref.lesson.cards.length === 0) {
    const premium = !!ref && ref.module.access !== "free";
    return (
      <Gate
        icon={premium ? <Crown size={36} className="text-xp" /> : <Lock size={36} className="text-slate-400" />}
        title={premium ? "Conteúdo Pro" : "Lição não encontrada"}
        text={premium ? "Esse módulo faz parte do VendePlay Pro e chega em breve." : "Essa lição não existe (ainda!)."}
      >
        {premium && (
          <Button full variant="accent" onClick={() => openPaywall()}>
            <Crown size={18} /> Conhecer o Pro
          </Button>
        )}
        <Button full variant="ghost" onClick={home}>
          Voltar pra trilha
        </Button>
      </Gate>
    );
  }

  const status = lessonStatus(progress, id);
  if (!started.current && status === "premium") {
    return (
      <Gate
        icon={<Crown size={36} className="text-xp" />}
        title="Conteúdo Pro"
        text={`${ref.lesson.kind === "boss" ? ref.lesson.title : `${ref.lesson.code} ${ref.lesson.title}`} faz parte do ${appConfig.name} Pro.`}
      >
        <Button
          full
          variant="accent"
          onClick={() => openPaywall(`Libere ${ref.lesson.code === "Chefão" ? "este Chefão" : `a Aula ${ref.lesson.code}`} e o resto da trilha.`)}
        >
          <Crown size={18} /> Conhecer o Pro
        </Button>
        <Button full variant="ghost" onClick={home}>
          Voltar pra trilha
        </Button>
      </Gate>
    );
  }
  if (!started.current && status === "locked") {
    return (
      <Gate icon={<Lock size={36} className="text-slate-400" />} title="Calma, apressadinho! 😄" text="Complete as lições anteriores pra desbloquear essa.">
        <Button full onClick={home}>
          Ver minha trilha
        </Button>
      </Gate>
    );
  }

  if (!started.current && !progress.pro.active && progress.hearts.count <= 0) {
    return (
      <Gate art={<OutOfHeartsArt />} title="Sem vidas por hoje" text="Elas recarregam amanhã. Revisar seus erros devolve vidas!">
        <Button full variant="white" onClick={() => router.push("/revisar")}>
          <RotateCcw size={18} /> Revisar erros (+ vidas)
        </Button>
        <Button full variant="accent" onClick={() => openPaywall("Vidas ilimitadas pra você nunca parar.")}>
          <Crown size={18} /> Vidas ilimitadas com o Pro
        </Button>
        <Button full variant="ghost" onClick={home}>
          Voltar
        </Button>
      </Gate>
    );
  }

  started.current = true;
  return <LessonPlayer key={id} mode="lesson" lesson={ref.lesson} items={ref.lesson.cards.map((card) => ({ card, lessonId: ref.lesson.id }))} onExit={home} />;
}
