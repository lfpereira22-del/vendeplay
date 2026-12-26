"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/tones";

type Variant = "primary" | "accent" | "success" | "danger" | "xp" | "white" | "ghost";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-white border-primary-dark hover:brightness-110",
  accent: "bg-accent text-white border-accent-dark hover:brightness-110",
  success: "bg-success text-white border-success-dark hover:brightness-110",
  danger: "bg-danger text-white border-danger-dark hover:brightness-110",
  xp: "bg-xp text-white border-xp-dark hover:brightness-110",
  white: "bg-white text-ink border-line border-2 border-b-4 hover:bg-slate-50",
  ghost: "bg-transparent text-muted border-transparent hover:bg-slate-100 !border-b-0 active:!translate-y-0",
};

const SIZES: Record<Size, string> = {
  md: "h-12 px-5 text-[15px]",
  lg: "h-14 px-6 text-base",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
}

/** As mesmas classes do Button, para links que devem parecer botão (um <a> não pode ter <button> dentro). */
export function buttonClass({ variant = "primary", size = "lg", full }: { variant?: Variant; size?: Size; full?: boolean } = {}) {
  return cn(
    "relative inline-flex select-none items-center justify-center gap-2 rounded-2xl border-b-4 font-extrabold uppercase tracking-wide",
    "transition-[transform,filter,background-color,border-width] duration-75",
    "active:translate-y-1 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
    SIZES[size],
    VARIANTS[variant],
    full && "w-full",
  );
}

/** Botão tátil 3D: borda inferior escura + "afunda" ao clicar. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "lg", full, className, disabled, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={cn(
        "relative inline-flex select-none items-center justify-center gap-2 rounded-2xl border-b-4 font-extrabold uppercase tracking-wide",
        "transition-[transform,filter,background-color,border-width] duration-75",
        "active:translate-y-1 active:border-b-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30",
        SIZES[size],
        disabled
          ? "cursor-not-allowed !border-b-4 border-slate-300 bg-slate-200 text-slate-400 active:!translate-y-0 active:!border-b-4"
          : VARIANTS[variant],
        full && "w-full",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
});
