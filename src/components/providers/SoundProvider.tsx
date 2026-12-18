"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getServerSoundSettings, getSoundSettings, playSfx, setSoundSettings, subscribeSound, unlockAudio, wireVisibility } from "@/lib/sound";

/** Preferências de som + ações para ligar/desligar. */
export function useSound() {
  const s = useSyncExternalStore(subscribeSound, getSoundSettings, getServerSoundSettings);
  return {
    ...s,
    toggleMusic: () => setSoundSettings({ music: !s.music }),
    toggleSfx: () => {
      setSoundSettings({ sfx: !s.sfx });
      if (!s.sfx) playSfx("correct");
    },
  };
}

/**
 * Libera o áudio no primeiro toque e dá um "tic" suave em botões.
 * Para silenciar um botão específico: data-sfx="off".
 */
export function SoundProvider() {
  useEffect(() => {
    wireVisibility();
    const onDown = (e: PointerEvent) => {
      unlockAudio();
      const el = (e.target as Element | null)?.closest?.("button, a, [role=button]");
      if (!el || el.closest("[data-sfx=off]") || (el as HTMLButtonElement).disabled) return;
      playSfx("tap");
    };
    // Teclado também conta como gesto para liberar o áudio
    const onKey = () => unlockAudio();
    window.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    window.addEventListener("keydown", onKey, { capture: true });
    return () => {
      window.removeEventListener("pointerdown", onDown, { capture: true });
      window.removeEventListener("keydown", onKey, { capture: true });
    };
  }, []);
  return null;
}
