"use client";

import { HeartCrack } from "lucide-react";
import { appConfig } from "@/config/app.config";
import { CARD_IMAGE_SIZES, HERO_WIDTHS } from "@/lib/images";
import { cn } from "@/lib/tones";
import { ArtImage } from "./ArtImage";

/** Ilustração de "sem vidas". Sem o arquivo, fica o coração partido em ícone. */
export function OutOfHeartsArt({ className }: { className?: string }) {
  return (
    <ArtImage
      src={appConfig.art.outOfHearts}
      widths={HERO_WIDTHS}
      sizes={CARD_IMAGE_SIZES}
      width={1200}
      height={675}
      className={cn("mx-auto aspect-[2/1] w-full rounded-3xl border border-line bg-[#F4F6FA] object-cover", className)}
      fallback={
        <span className={cn("mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-danger-soft text-danger", className)}>
          <HeartCrack size={34} />
        </span>
      }
    />
  );
}
