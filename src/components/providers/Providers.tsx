"use client";

import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { FeedbackProvider } from "@/components/feedback/FeedbackProvider";
import { GlossaryProvider } from "@/components/glossary/GlossaryProvider";
import { MentorProvider } from "@/components/mentor/MentorProvider";
import { InstallProvider } from "@/components/install/InstallProvider";
import { PaywallProvider } from "@/components/paywall/PaywallProvider";
import { appConfig } from "@/config/app.config";
import { flush, track } from "@/lib/analytics";
import { ProgressProvider } from "./ProgressProvider";
import { SoundProvider } from "./SoundProvider";
import { UpdateChecker } from "./UpdateChecker";

function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .then((reg) => {
        // Procura um service worker novo sempre que a pessoa volta para o app
        const onVisible = () => document.visibilityState === "visible" && reg.update().catch(() => undefined);
        document.addEventListener("visibilitychange", onVisible);
      })
      .catch(() => undefined);
  }, []);
  return null;
}

/** Uma vez por aba: conta a visita e manda o que ficou na fila da última vez. */
function AppOpen() {
  useEffect(() => {
    // A cada carregamento: manda o que ficou na fila (ex.: página fechou no meio do envio)
    const t = setTimeout(() => void flush(), 1500);
    if (window.location.pathname.startsWith("/painel")) return () => clearTimeout(t);
    try {
      if (sessionStorage.getItem("vp:opened")) return () => clearTimeout(t);
      sessionStorage.setItem("vp:opened", "1");
    } catch {}
    track("app_open", {
      props: {
        path: window.location.pathname,
        version: appConfig.release.version,
        standalone: window.matchMedia?.("(display-mode: standalone)").matches ?? false,
        width: window.innerWidth,
      },
    });
    return () => clearTimeout(t);
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // reducedMotion="user": respeita quem pediu menos animação no sistema
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
        <PaywallProvider>
          <FeedbackProvider>
            <InstallProvider>
              <ServiceWorker />
              <UpdateChecker />
              <AppOpen />
              <SoundProvider />
              <GlossaryProvider>
                <MentorProvider>{children}</MentorProvider>
              </GlossaryProvider>
            </InstallProvider>
          </FeedbackProvider>
        </PaywallProvider>
      </ProgressProvider>
    </MotionConfig>
  );
}
