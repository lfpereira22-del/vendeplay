"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const COLORS = ["#4F46E5", "#F97316", "#10B981", "#F59E0B", "#EF4444", "#06B6D4", "#A855F7"];

/** Confete leve, 100% Framer Motion (sem dependência extra). */
export function Confetti({ pieces = 70, seed = 1 }: { pieces?: number; seed?: number }) {
  const parts = useMemo(() => {
    let s = seed * 9301 + 49297;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: pieces }, (_, i) => {
      const angle = rnd() * Math.PI * 2;
      const power = 140 + rnd() * 220;
      return {
        id: i,
        color: COLORS[i % COLORS.length],
        x: Math.cos(angle) * power,
        y: Math.sin(angle) * power * 0.7 - 160,
        fall: 380 + rnd() * 320,
        rotate: (rnd() - 0.5) * 900,
        w: 6 + rnd() * 7,
        h: 9 + rnd() * 9,
        round: rnd() > 0.65,
        delay: rnd() * 0.15,
        duration: 1.9 + rnd() * 1.1,
      };
    });
  }, [pieces, seed]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex items-start justify-center overflow-hidden">
      <div className="relative mt-[30vh] h-0 w-0">
        {parts.map((p) => (
          <motion.span
            key={p.id}
            className="absolute block"
            style={{
              width: p.w,
              height: p.round ? p.w : p.h,
              background: p.color,
              borderRadius: p.round ? 999 : 3,
            }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
            animate={{
              x: [0, p.x, p.x * 1.15],
              y: [0, p.y, p.y + p.fall],
              rotate: p.rotate,
              opacity: [1, 1, 0],
              scale: [0.4, 1, 1],
            }}
            transition={{ duration: p.duration, delay: p.delay, ease: [0.15, 0.7, 0.4, 1], times: [0, 0.35, 1] }}
          />
        ))}
      </div>
    </div>
  );
}
