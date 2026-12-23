"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Music2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/tones";
import { useSound } from "@/components/providers/SoundProvider";

/**
 * Botão de música flutuante (só nas telas com o menu de baixo, nunca dentro das aulas).
 * Toque: liga/desliga. Arraste: muda de lugar; ao soltar, gruda na lateral mais próxima.
 * A posição fica salva no aparelho.
 */
const POS_KEY = "vp:music:pos";
const HINT_KEY = "vp:music:hint";
const SIZE = 48;
const EDGE = 12;
/** Espaço do menu de baixo e do topo, para o botão não ficar por cima deles. */
const NAV_H = 92;
const TOP_H = 84;
const APP_W = 430;

type Pos = { side: "left" | "right"; bottom: number };
const DEFAULT: Pos = { side: "right", bottom: NAV_H + 8 };

function loadPos(): Pos {
  try {
    const p = JSON.parse(localStorage.getItem(POS_KEY) || "null");
    if (p && (p.side === "left" || p.side === "right") && typeof p.bottom === "number") return p;
  } catch {}
  return DEFAULT;
}

/** Limites da coluna do app (no computador ela fica centralizada com 430px). */
function column() {
  const w = Math.min(window.innerWidth, APP_W);
  const left = (window.innerWidth - w) / 2;
  return { left, right: left + w };
}

const clampBottom = (b: number) => Math.min(Math.max(b, NAV_H), window.innerHeight - TOP_H - SIZE);

export function FloatingMusic() {
  const { music, toggleMusic } = useSound();
  const [pos, setPos] = useState<Pos | null>(null);
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const [hint, setHint] = useState(false);
  const start = useRef<{ px: number; py: number; moved: boolean } | null>(null);
  const [, setTick] = useState(0);

  // Girou o celular ou mudou o tamanho da janela: recalcula a lateral
  useEffect(() => {
    const onResize = () => setTick((n) => n + 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    setPos(loadPos());
    try {
      if (!localStorage.getItem(HINT_KEY)) {
        setHint(true);
        localStorage.setItem(HINT_KEY, "1");
        const t = setTimeout(() => setHint(false), 4500);
        return () => clearTimeout(t);
      }
    } catch {}
  }, []);

  if (!pos) return null;

  const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { px: e.clientX, py: e.clientY, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const s = start.current;
    if (!s) return;
    if (!s.moved && Math.hypot(e.clientX - s.px, e.clientY - s.py) < 8) return;
    s.moved = true;
    setHint(false);
    setDrag({ x: e.clientX - SIZE / 2, y: e.clientY - SIZE / 2 });
  };
  const onUp = (e: React.PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    if (!s.moved) return toggleMusic();
    const col = column();
    const next: Pos = {
      side: e.clientX < (col.left + col.right) / 2 ? "left" : "right",
      bottom: clampBottom(window.innerHeight - e.clientY - SIZE / 2),
    };
    setDrag(null);
    setPos(next);
    try {
      localStorage.setItem(POS_KEY, JSON.stringify(next));
    } catch {}
  };

  // Parado: preso na lateral da coluna do app
  const rest =
    typeof window === "undefined"
      ? {}
      : pos.side === "left"
        ? { left: column().left + EDGE, bottom: clampBottom(pos.bottom) }
        : { left: column().right - EDGE - SIZE, bottom: clampBottom(pos.bottom) };

  return (
    <div className="pointer-events-none fixed inset-0 z-40 lg:hidden">
      <motion.button
        type="button"
        aria-label={music ? "Desligar música de fundo" : "Ligar música de fundo"}
        aria-pressed={music}
        title="Música · arraste para mudar de lugar"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => {
          start.current = null;
          setDrag(null);
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: drag ? 1.12 : 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        style={drag ? { left: drag.x, top: drag.y } : rest}
        className={cn(
          "pointer-events-auto absolute flex touch-none select-none items-center justify-center rounded-full border-2 border-b-4 bg-white shadow-lg",
          music ? "border-primary/30 text-primary" : "border-line text-slate-400",
          drag ? "cursor-grabbing transition-none" : "cursor-pointer transition-[left,bottom] duration-200",
        )}
      >
        <span className="relative flex h-[44px] w-[44px] items-center justify-center">
          <Music2 size={22} strokeWidth={2.6} />
          {music ? (
            <span aria-hidden className="absolute bottom-2 right-1.5 flex h-2.5 items-end gap-[1.5px]">
              {[0, 0.25, 0.5].map((d) => (
                <motion.span
                  key={d}
                  className="w-[2px] rounded-full bg-primary"
                  animate={{ height: ["30%", "100%", "45%", "80%", "30%"] }}
                  transition={{ duration: 1.4, repeat: Infinity, delay: d, ease: "easeInOut" }}
                />
              ))}
            </span>
          ) : (
            <span aria-hidden className="absolute h-[2.5px] w-6 rotate-45 rounded-full bg-slate-400 ring-2 ring-white" />
          )}
        </span>
      </motion.button>

      <AnimatePresence>
        {hint && !drag && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={
              pos.side === "left"
                ? { left: (rest as { left: number }).left, bottom: clampBottom(pos.bottom) + SIZE + 8 }
                : { left: (rest as { left: number }).left + SIZE - 170, bottom: clampBottom(pos.bottom) + SIZE + 8 }
            }
            className="absolute w-[170px] rounded-2xl bg-ink px-3 py-2 text-center text-xs font-bold leading-snug text-white shadow-lg"
          >
            Toque para a música. Atrapalhou? Arraste! 🎵
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
