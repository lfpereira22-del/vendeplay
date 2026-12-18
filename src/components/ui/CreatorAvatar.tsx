"use client";

import { appConfig } from "@/config/app.config";
import { cn } from "@/lib/tones";
import { useImageState } from "./ArtImage";

/** Foto do criador do app (appConfig.creator.avatar), com as iniciais como reserva. */
export function CreatorAvatar({ size = 48, className }: { size?: number; className?: string }) {
  const { avatar, initials } = appConfig.creator;
  const ok = useImageState(avatar) === "ok";
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-accent to-accent-dark ring-4 ring-white", className)}
      style={{ width: size, height: size }}
      aria-hidden
    >
      {ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatar} alt="" width={size} height={size} decoding="async" className="h-full w-full object-cover" />
      ) : (
        <span className="font-black text-white" style={{ fontSize: Math.round(size * 0.36) }}>
          {initials}
        </span>
      )}
    </span>
  );
}
