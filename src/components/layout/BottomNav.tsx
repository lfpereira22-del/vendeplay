"use client";

import { Calculator, Crown, Map, RotateCcw, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/tones";
import { usePaywall } from "@/components/paywall/PaywallProvider";
import { useProgress } from "@/components/providers/ProgressProvider";

export function BottomNav() {
  const path = usePathname();
  const { progress } = useProgress();
  const { openPaywall } = usePaywall();
  const mistakes = progress?.mistakes.length ?? 0;

  const tabs = [
    { href: "/", label: "Trilha", icon: Map, active: path === "/" },
    { href: "/revisar", label: "Revisar", icon: RotateCcw, active: path.startsWith("/revisar"), badge: mistakes },
    { href: "/calculadora", label: "Calcular", icon: Calculator, active: path.startsWith("/calculadora") },
    { href: null, label: "Pro", icon: Crown, active: false },
    { href: "/perfil", label: "Perfil", icon: UserRound, active: path.startsWith("/perfil") },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-center">
      <div className="w-full max-w-[430px] border-t-2 border-line bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur">
        <ul className="grid grid-cols-5 gap-1">
          {tabs.map((t) => {
            const inner = (
              <span
                className={cn(
                  "relative flex flex-col items-center gap-0.5 rounded-2xl border-2 py-1.5 text-[11px] font-extrabold transition",
                  t.active ? "border-primary/30 bg-primary-soft text-primary" : "border-transparent text-slate-400 hover:bg-slate-50",
                  t.label === "Pro" && "text-xp-dark",
                )}
              >
                <t.icon size={24} strokeWidth={2.4} className={t.label === "Pro" ? "fill-xp/30 text-xp" : ""} />
                {t.label}
                {!!t.badge && (
                  <span className="absolute right-[12%] top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-danger px-1 text-[10px] font-black text-white">
                    {t.badge}
                  </span>
                )}
              </span>
            );
            return (
              <li key={t.label}>
                {t.href ? (
                  <Link href={t.href} aria-current={t.active ? "page" : undefined}>
                    {inner}
                  </Link>
                ) : (
                  <button type="button" className="w-full" onClick={() => openPaywall()}>
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
