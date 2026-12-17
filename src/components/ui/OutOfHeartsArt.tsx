"use client";

import { HeartCrack } from "lucide-react";
import { useState } from "react";
import { appConfig } from "@/config/app.config";
import { CARD_IMAGE_SIZES, webpSrcSet } from "@/lib/images";
import { cn } from "@/lib/tones";

/**
 * Ilustração de "sem vidas". Se o arquivo faltar ou falhar,
 * volta para o coração partido em ícone (o visual antigo).
 */
export function OutOfHeartsArt({ className }: { className?: string }) {
  const src = appConfig.art.outOfHearts;
  const [ok, setOk] = useState(Boolean(src));
  if (!src || !ok) {
    return (
      <span className={cn("mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-danger-soft text-danger", className)}>
        <HeartCrack size={34} />
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={webpSrcSet(src)}
      sizes={CARD_IMAGE_SIZES}
      alt=""
      width={1200}
      height={675}
      decoding="async"
      onError={() => setOk(false)}
      className={cn("mx-auto aspect-[2/1] w-full rounded-3xl border border-line bg-[#F4F6FA] object-cover", className)}
    />
  );
}
