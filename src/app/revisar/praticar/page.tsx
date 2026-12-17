"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { getCard } from "@/lib/content/track";
import { Splash } from "@/components/layout/Splash";
import { LessonPlayer, type PlayItem } from "@/components/player/LessonPlayer";
import { useProgress } from "@/components/providers/ProgressProvider";

function Practice() {
  const router = useRouter();
  const params = useSearchParams();
  const only = params.get("card");
  const { progress, ready } = useProgress();
  const [items, setItems] = useState<PlayItem[] | null>(null);

  // "Foto" da fila no início da sessão (a fila muda enquanto o usuário acerta)
  useEffect(() => {
    if (!ready || !progress || items) return;
    const list = progress.mistakes
      .filter((m) => !only || m.cardId === only)
      .map((m) => {
        const found = getCard(m.cardId);
        return found ? { card: found.card, lessonId: m.lessonId } : null;
      })
      .filter((x): x is PlayItem => x !== null);
    setItems(list);
  }, [ready, progress, items, only]);

  useEffect(() => {
    if (items && items.length === 0) router.replace("/revisar");
  }, [items, router]);

  if (!items || items.length === 0) return <Splash />;
  return <LessonPlayer mode="review" items={items} onExit={() => router.push("/revisar")} />;
}

export default function PracticePage() {
  return (
    <Suspense fallback={<Splash />}>
      <Practice />
    </Suspense>
  );
}
