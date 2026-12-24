"use client";

import { Check, Pencil } from "lucide-react";
import { useState } from "react";
import { appConfig } from "@/config/app.config";
import { cn } from "@/lib/tones";
import { useProgress } from "@/components/providers/ProgressProvider";
import { useImageState } from "@/components/ui/ArtImage";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";

const AVATARS = appConfig.avatars;

/** Os avatares que já têm arquivo publicado (a lista é fixa, então os hooks são estáveis). */
function useAvailableAvatars() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const states = AVATARS.map((a) => useImageState(a.src));
  return AVATARS.filter((_, i) => states[i] === "ok");
}

/** Círculo com a letra V: o visual de antes, quando não há avatar. */
function Initial({ size }: { size: number }) {
  return (
    <span
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      className="flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent font-black text-white"
    >
      V
    </span>
  );
}

/** Avatar escolhido no Perfil (ou a letra V). */
export function UserAvatar({ size = 64, className }: { size?: number; className?: string }) {
  const { progress } = useProgress();
  const chosen = AVATARS.find((a) => a.id === progress?.avatar);
  const ok = useImageState(chosen?.src) === "ok";
  return (
    <span className={cn("inline-flex shrink-0", className)}>
      {chosen && ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={chosen.src} alt="" width={size} height={size} style={{ width: size, height: size }} className="rounded-full bg-slate-100 object-cover" />
      ) : (
        <Initial size={size} />
      )}
    </span>
  );
}

/**
 * Avatar do Perfil com a troca. Sem nenhuma imagem de avatar publicada,
 * fica só a letra V, sem botão (exatamente como antes).
 */
export function AvatarPicker() {
  const { progress, update } = useProgress();
  const available = useAvailableAvatars();
  const [open, setOpen] = useState(false);
  if (available.length === 0) return <UserAvatar />;

  const choose = (id?: string) => {
    update((p) => ({ ...p, avatar: id }));
    setOpen(false);
  };

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Escolher avatar" className="relative shrink-0 rounded-full transition active:scale-95">
        <UserAvatar />
        <span className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-primary text-white">
          <Pencil size={12} strokeWidth={3} />
        </span>
      </button>

      <BottomSheet open={open} onClose={() => setOpen(false)}>
        <div className="px-5 pb-[max(env(safe-area-inset-bottom),20px)] pt-6">
          <p className="text-center text-lg font-black text-ink">Escolha o seu vendedor</p>
          <p className="mt-1 text-center text-sm font-semibold text-muted">Aparece no seu Perfil. Dá pra trocar quando quiser.</p>
          <div className="mt-5 grid grid-cols-4 gap-3">
            {available.map((a) => {
              const sel = progress?.avatar === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => choose(a.id)}
                  aria-label={`Avatar ${a.id.replace("avatar-", "")}`}
                  aria-pressed={sel}
                  className={cn(
                    "relative aspect-square rounded-full border-4 transition active:scale-95",
                    sel ? "border-primary" : "border-transparent hover:border-line",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.src} alt="" width={96} height={96} className="h-full w-full rounded-full bg-slate-100 object-cover" />
                  {sel && (
                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-primary text-white">
                      <Check size={13} strokeWidth={3.5} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <Button full variant="ghost" className="mt-5" onClick={() => choose(undefined)}>
            Usar só a letra
          </Button>
        </div>
      </BottomSheet>
    </>
  );
}
