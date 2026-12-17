"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/tones";

/** Barra com mola "elástica" + brilho, estilo app de jogo. */
export function ProgressBar({
  value,
  className,
  color = "bg-success",
  height = "h-4",
}: {
  value: number; // 0..1
  className?: string;
  color?: string;
  height?: string;
}) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className={cn("relative w-full overflow-hidden rounded-full bg-line", height, className)}>
      <motion.div
        className={cn("relative h-full rounded-full", color)}
        initial={false}
        animate={{ width: `${Math.max(pct, pct > 0 ? 6 : 0)}%` }}
        transition={{ type: "spring", stiffness: 140, damping: 14, mass: 0.8 }}
      >
        <span className="absolute inset-x-2 top-[3px] h-[30%] rounded-full bg-white/35" />
      </motion.div>
    </div>
  );
}
