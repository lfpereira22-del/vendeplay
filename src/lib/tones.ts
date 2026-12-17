import type { Tone } from "@/lib/content/types";

/** Classes literais (o Tailwind precisa enxergá-las no código). */
export const TONE: Record<Tone, { solid: string; soft: string; text: string; border: string; ring: string }> = {
  primary: { solid: "bg-primary text-white", soft: "bg-primary-soft", text: "text-primary", border: "border-primary", ring: "ring-primary/30" },
  accent: { solid: "bg-accent text-white", soft: "bg-accent-soft", text: "text-accent", border: "border-accent", ring: "ring-accent/30" },
  success: { solid: "bg-success text-white", soft: "bg-success-soft", text: "text-success", border: "border-success", ring: "ring-success/30" },
  danger: { solid: "bg-danger text-white", soft: "bg-danger-soft", text: "text-danger", border: "border-danger", ring: "ring-danger/30" },
  xp: { solid: "bg-xp text-white", soft: "bg-xp-soft", text: "text-xp-dark", border: "border-xp", ring: "ring-xp/30" },
  neutral: { solid: "bg-slate-700 text-white", soft: "bg-slate-100", text: "text-slate-600", border: "border-slate-300", ring: "ring-slate-300" },
};

export function cn(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}
