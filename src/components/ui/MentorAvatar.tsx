"use client";

import { useState } from "react";
import { appConfig } from "@/config/app.config";
import type { MentorMood } from "@/lib/content/types";
import { cn } from "@/lib/tones";

/** Rostos de humor que ainda não existem (não tenta baixar de novo nesta visita). */
const MISSING = new Set<string>();

/**
 * Avatar do mentor: rosto do humor pedido (track.mentor.moods), senão a foto
 * padrão (track.mentor.avatar), senão o SVG.
 */
export function MentorAvatar({ size = 48, className, mood }: { size?: number; className?: string; mood?: MentorMood }) {
  const { avatar, moods } = appConfig.track.mentor;
  const moodSrc = mood ? moods?.[mood] : undefined;
  const [, rerender] = useState(0);
  const [failed, setFailed] = useState(false);
  const src = moodSrc && !MISSING.has(moodSrc) ? moodSrc : avatar;
  if (src && !failed) {
    return (
      <span
        className={cn("relative inline-flex shrink-0 overflow-hidden rounded-full bg-primary-soft ring-4 ring-white", className)}
        style={{ width: size, height: size }}
        aria-hidden
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={src}
          src={src}
          alt=""
          width={size}
          height={size}
          decoding="async"
          className="h-full w-full object-cover"
          onError={() => {
            if (src === moodSrc) {
              MISSING.add(moodSrc);
              rerender((n) => n + 1);
            } else setFailed(true);
          }}
        />
      </span>
    );
  }
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-soft ring-4 ring-white", className)}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 64 64" width={size} height={size}>
        <defs>
          <linearGradient id="mentor-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#818CF8" />
            <stop offset="1" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" fill="url(#mentor-bg)" />
        {/* camiseta */}
        <path d="M12 64c2-12 10-17 20-17s18 5 20 17z" fill="#F97316" />
        <path d="M26 47l6 7 6-7" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* pescoço + rosto */}
        <rect x="27" y="38" width="10" height="10" rx="4" fill="#E9A47A" />
        <ellipse cx="32" cy="29" rx="13" ry="14" fill="#F4B98F" />
        {/* cabelo */}
        <path d="M19 27c-1-10 6-15 13-15 9 0 14 5 13 14-3-4-8-6-13-6-5 0-10 2-13 7z" fill="#1E1B4B" />
        {/* olhos */}
        <circle cx="27" cy="30" r="1.9" fill="#1E1B4B" />
        <circle cx="37" cy="30" r="1.9" fill="#1E1B4B" />
        {/* sorriso */}
        <path d="M27 35.5c2.6 2.8 7.4 2.8 10 0" fill="none" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        {/* bochechas */}
        <circle cx="23.5" cy="34" r="2" fill="#F59E8B" opacity=".6" />
        <circle cx="40.5" cy="34" r="2" fill="#F59E8B" opacity=".6" />
      </svg>
    </span>
  );
}
