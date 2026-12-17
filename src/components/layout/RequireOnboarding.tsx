"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useProgress } from "@/components/providers/ProgressProvider";
import { Splash } from "./Splash";

/** Mostra splash enquanto carrega e manda pro onboarding quem ainda não fez. */
export function RequireOnboarding({ children }: { children: React.ReactNode }) {
  const { progress, ready } = useProgress();
  const router = useRouter();
  const needs = ready && !progress?.onboarding.completed;

  useEffect(() => {
    if (needs) router.replace("/onboarding");
  }, [needs, router]);

  if (!ready || needs) return <Splash />;
  return <>{children}</>;
}
