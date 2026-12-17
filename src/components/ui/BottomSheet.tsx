"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { cn } from "@/lib/tones";

export function BottomSheet({
  open,
  onClose,
  children,
  className,
  backdrop = true,
  dismissible = true,
}: {
  open: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
  backdrop?: boolean;
  dismissible?: boolean;
}) {
  useEffect(() => {
    if (!open || !dismissible) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, dismissible, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none">
          {backdrop && (
            <motion.div
              className="absolute inset-0 bg-slate-900/40 pointer-events-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => dismissible && onClose?.()}
            />
          )}
          <motion.div
            role="dialog"
            aria-modal="true"
            className={cn(
              "relative w-full max-w-[430px] rounded-t-[28px] bg-white pointer-events-auto shadow-[0_-12px_40px_rgb(15_23_42/0.18)]",
              "pb-[max(env(safe-area-inset-bottom),20px)]",
              className,
            )}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
