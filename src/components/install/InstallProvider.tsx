"use client";

import { motion } from "framer-motion";
import { Check, Copy, EllipsisVertical, Flame, Maximize2, MousePointerClick, PartyPopper, Share, SquarePlus, X, Zap } from "lucide-react";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { appConfig } from "@/config/app.config";
import { track } from "@/lib/analytics";
import {
  canAutoPrompt,
  clearProgressTransfer,
  detectPlatform,
  isInAppBrowser,
  isStandalone,
  markDismissed,
  markInstalled,
  prepareProgressTransfer,
  type BeforeInstallPromptEvent,
  type Platform,
} from "@/lib/install";
import { useProgress } from "@/components/providers/ProgressProvider";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";

interface InstallCtx {
  /** Dá pra oferecer instalação neste aparelho (e ainda não está instalado). */
  available: boolean;
  openInstall: (context: string) => void;
}
const Ctx = createContext<InstallCtx | null>(null);

export function useInstall() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useInstall precisa do <InstallProvider>");
  return c;
}

/** native: Chrome instala com 1 toque · ios / manual: passo a passo · inapp: abrir no navegador */
type View = "native" | "ios" | "manual" | "inapp" | "done";

const AUTO_DELAY_MS = 1600;
const PROGRESS_KEY = `${appConfig.track.id}:progress:v1`;

export function InstallProvider({ children }: { children: React.ReactNode }) {
  const { progress } = useProgress();
  const pathname = usePathname();
  const [platform, setPlatform] = useState<Platform>("desktop");
  const [standalone, setStandalone] = useState(true);
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [view, setView] = useState<View | null>(null);
  const [context, setContext] = useState("perfil");

  // Lê o aparelho só no navegador (a página é gerada estática)
  useEffect(() => {
    setPlatform(detectPlatform());
    setStandalone(isStandalone());
    setDeferred(window.__vpInstallPrompt ?? null);
    const onInstallable = () => setDeferred(window.__vpInstallPrompt ?? null);
    const onInstalled = () => {
      markInstalled();
      setDeferred(null);
      track("app_installed", { props: { platform: detectPlatform() } });
    };
    if (window.__vpInstalled) onInstalled();
    // App recém-instalado no iPhone que trouxe o progresso do Safari
    if (window.__vpTransferred) track("install_prompt", { props: { action: "transferred", platform: detectPlatform() } });
    window.addEventListener("vp:installable", onInstallable);
    window.addEventListener("vp:installed", onInstalled);
    return () => {
      window.removeEventListener("vp:installable", onInstallable);
      window.removeEventListener("vp:installed", onInstalled);
    };
  }, []);

  const available = !standalone && (platform !== "desktop" || !!deferred);

  const pickView = useCallback((): View => {
    if (isInAppBrowser()) return "inapp";
    if (deferred) return "native";
    return platform === "ios" ? "ios" : "manual";
  }, [deferred, platform]);

  const openInstall = useCallback(
    (ctx: string) => {
      const v = pickView();
      if (v === "ios") prepareProgressTransfer(PROGRESS_KEY);
      setContext(ctx);
      setView(v);
      track("install_prompt", { props: { action: "shown", view: v, platform, context: ctx } });
    },
    [pickView, platform],
  );

  // Convite automático: na trilha, depois da 1ª lição concluída, só no celular
  const lessonsDone = progress ? Object.keys(progress.completedLessons).length : 0;
  useEffect(() => {
    if (pathname !== "/" || view || standalone || platform === "desktop" || lessonsDone < 1) return;
    try {
      if (sessionStorage.getItem("vp:install-asked")) return;
    } catch {}
    if (!canAutoPrompt()) return;
    const t = setTimeout(() => {
      try {
        sessionStorage.setItem("vp:install-asked", "1");
      } catch {}
      openInstall("auto");
    }, AUTO_DELAY_MS);
    return () => clearTimeout(t);
  }, [pathname, view, standalone, platform, lessonsDone, openInstall]);

  const close = useCallback(
    (action: "closed" | "ios_steps_done" = "closed") => {
      if (view && view !== "done") {
        track("install_prompt", { props: { action, view, platform, context } });
        if (action === "closed") {
          clearProgressTransfer();
          if (context === "auto") markDismissed();
        }
      }
      setView(null);
    },
    [view, platform, context],
  );

  const installNow = async () => {
    const ev = deferred ?? window.__vpInstallPrompt;
    if (!ev) return setView(platform === "ios" ? "ios" : "manual");
    try {
      await ev.prompt();
      const { outcome } = await ev.userChoice;
      window.__vpInstallPrompt = null;
      setDeferred(null);
      track("install_prompt", { props: { action: outcome === "accepted" ? "accepted" : "dismissed", view: "native", platform, context } });
      if (outcome === "accepted") {
        markInstalled();
        setView("done");
      } else {
        if (context === "auto") markDismissed();
        setView(null);
      }
    } catch {
      setView(platform === "ios" ? "ios" : "manual");
    }
  };

  const value = useMemo(() => ({ available, openInstall }), [available, openInstall]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <BottomSheet open={!!view} onClose={() => close()} className="max-h-[92dvh] overflow-y-auto">
        <div className="relative px-6 pt-6">
          <button
            onClick={() => close()}
            aria-label="Fechar"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
          >
            <X size={20} strokeWidth={3} />
          </button>
          {view === "done" ? (
            <Done onClose={() => close()} />
          ) : view === "inapp" ? (
            <InApp platform={platform} onClose={() => close()} />
          ) : (
            <>
              <Hero compact={view !== "native"} />
              {view === "native" && <Benefits />}
              {view === "ios" && <IosSteps />}
              {view === "manual" && <ManualSteps />}
              <div className="mt-6 space-y-2">
                {view === "native" ? (
                  <Button full onClick={() => void installNow()}>
                    Instalar agora
                  </Button>
                ) : (
                  <Button full onClick={() => close(view === "ios" ? "ios_steps_done" : "closed")}>
                    Entendi
                  </Button>
                )}
                <Button full variant="ghost" onClick={() => close()}>
                  Agora não
                </Button>
              </div>
            </>
          )}
        </div>
      </BottomSheet>
    </Ctx.Provider>
  );
}

/* ---------- Partes da janela ---------- */

function AppIcon({ size = 72 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icons/icon-192.png"
      alt=""
      width={size}
      height={size}
      className="rounded-[22%] shadow-[0_10px_24px_rgb(79_70_229/0.35)] ring-1 ring-black/5"
      style={{ width: size, height: size }}
    />
  );
}

function Hero({ compact }: { compact?: boolean }) {
  return (
    <div className={compact ? "flex items-center gap-4 pr-8" : "pt-2 text-center"}>
      <motion.div
        initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 16 }}
        className={compact ? "shrink-0" : "mx-auto w-fit"}
      >
        <AppIcon size={compact ? 56 : 76} />
      </motion.div>
      <div className={compact ? "" : "mt-4"}>
        <h3 className="text-xl font-black leading-tight text-ink">Leve o {appConfig.name} pro seu celular</h3>
        <p className="mt-1 font-semibold text-muted">Grátis, em segundos e quase não ocupa espaço.</p>
      </div>
    </div>
  );
}

const BENEFITS = [
  { icon: Zap, text: "Abre com 1 toque, direto da tela inicial", cls: "bg-primary-soft text-primary" },
  { icon: Maximize2, text: "Tela cheia, sem a barra do navegador", cls: "bg-success-soft text-success" },
  { icon: Flame, text: "Fica bem mais fácil manter a ofensiva", cls: "bg-accent-soft text-accent" },
];

function Benefits() {
  return (
    <ul className="mt-5 space-y-2.5">
      {BENEFITS.map((b) => (
        <li key={b.text} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-3">
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${b.cls}`}>
            <b.icon size={18} strokeWidth={2.6} />
          </span>
          <span className="text-[15px] font-bold text-ink">{b.text}</span>
        </li>
      ))}
    </ul>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <motion.li
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 + n * 0.12 }}
      className="flex items-start gap-3 rounded-2xl border border-line bg-white p-3"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-white">{n}</span>
      <span className="pt-0.5 text-[15px] font-semibold leading-snug text-ink">{children}</span>
    </motion.li>
  );
}

/** Ícone do botão do sistema, no meio do texto. */
function Chip({ icon: Icon, label }: { icon: typeof Share; label?: string }) {
  return (
    <span className="mx-0.5 inline-flex translate-y-[3px] items-center gap-1 rounded-lg bg-slate-100 px-1.5 py-0.5 align-baseline text-[13px] font-extrabold text-primary">
      <Icon size={15} strokeWidth={2.6} />
      {label}
    </span>
  );
}

function IosSteps() {
  return (
    <>
      <p className="mt-5 text-sm font-extrabold uppercase tracking-wider text-muted">No iPhone é assim, 3 toques:</p>
      <ol className="mt-2 space-y-2">
        <Step n={1}>
          Toque em <Chip icon={Share} label="Compartilhar" /> no Safari.{" "}
          <span className="text-muted">No iPhone mais novo, ele fica dentro do menu ••• (embaixo, à direita).</span>
        </Step>
        <Step n={2}>
          Role a lista e toque em <Chip icon={SquarePlus} label="Adicionar à Tela de Início" />
        </Step>
        <Step n={3}>
          Toque em <b className="text-primary">Adicionar</b>. Pronto: o ícone do {appConfig.name} aparece na sua tela! 🎉
        </Step>
      </ol>
    </>
  );
}

function ManualSteps() {
  return (
    <>
      <p className="mt-5 text-sm font-extrabold uppercase tracking-wider text-muted">É rapidinho:</p>
      <ol className="mt-2 space-y-2">
        <Step n={1}>
          Toque no menu <Chip icon={EllipsisVertical} /> do navegador (no canto de cima).
        </Step>
        <Step n={2}>
          Escolha <Chip icon={SquarePlus} label="Instalar app" /> ou <b>Adicionar à tela inicial</b>.
        </Step>
        <Step n={3}>Confirme. O ícone do {appConfig.name} aparece junto dos seus apps! 🎉</Step>
      </ol>
    </>
  );
}

function InApp({ platform, onClose }: { platform: Platform; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const browser = platform === "ios" ? "Safari" : "Chrome";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(appConfig.url);
      setCopied(true);
      track("install_prompt", { props: { action: "copy_link", view: "inapp", platform } });
    } catch {}
  };
  return (
    <>
      <Hero compact />
      <p className="mt-5 font-semibold text-ink">
        Você abriu o link dentro de outro app (Instagram, Facebook…). Para instalar, abra no <b>{browser}</b>:
      </p>
      <ol className="mt-3 space-y-2">
        <Step n={1}>
          Toque no menu <Chip icon={platform === "ios" ? Share : EllipsisVertical} /> deste app.
        </Step>
        <Step n={2}>
          Escolha <Chip icon={MousePointerClick} label={`Abrir no ${browser}`} /> ou <b>Abrir no navegador</b>.
        </Step>
      </ol>
      <div className="mt-6 space-y-2">
        <Button full variant="white" onClick={() => void copy()}>
          {copied ? <Check size={18} strokeWidth={3} className="text-success" /> : <Copy size={18} />}
          {copied ? "Link copiado!" : "Copiar link"}
        </Button>
        <Button full variant="ghost" onClick={onClose}>
          Agora não
        </Button>
      </div>
    </>
  );
}

function Done({ onClose }: { onClose: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="pb-2 pt-4 text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
        <PartyPopper size={30} />
      </span>
      <h3 className="mt-4 text-xl font-black text-ink">App instalado! 🙌</h3>
      <p className="mt-1 font-semibold text-muted">Procure o ícone do {appConfig.name} na sua tela inicial. Seu progresso continua lá.</p>
      <Button full className="mt-6" onClick={onClose}>
        Bora estudar!
      </Button>
    </motion.div>
  );
}
