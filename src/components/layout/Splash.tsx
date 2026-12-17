"use client";

import { motion } from "framer-motion";
import { LogoMark } from "@/components/ui/Logo";

export function Splash() {
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <motion.div animate={{ scale: [1, 1.08, 1], rotate: [0, -4, 4, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
        <LogoMark size={72} />
      </motion.div>
    </div>
  );
}
