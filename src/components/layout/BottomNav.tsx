"use client";

import { BookOpen, Calculator, Map, UserRound, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/tones";
import { useProgress } from "@/components/providers/ProgressProvider";
import { FloatingMusic } from "./FloatingMusic";

interface Tab {
  href: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  badge?: number;
}

/**
 * Menu fixo (Beta 2.0): Trilha · Dicionário · Calculadora · Perfil.
 * A Revisão fica na Trilha (cartão com os erros) e no Perfil; o Pro, na coroa do topo, no cartão da Trilha e no Perfil.
 * A música flutua acima deste menu (FloatingMusic), só nas telas que têm o menu.
 */
export function BottomNav() {
  const path = usePathname();
  const { progress } = useProgress();
  const mistakes = progress?.mistakes.length ?? 0;

  const tabs: Tab[] = [
    { href: "/", label: "Trilha", icon: Map, active: path === "/" || path.startsWith("/fase"), badge: mistakes },
    { href: "/dicionario", label: "Dicionário", icon: BookOpen, active: path.startsWith("/dicionario") },
    { href: "/calculadora", label: "Calculadora", icon: Calculator, active: path.startsWith("/calculadora") },
    { href: "/perfil", label: "Perfil", icon: UserRound, active: path.startsWith("/perfil") || path.startsWith("/revisar") },
  ];

  return (
    <>
      <FloatingMusic />
      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-center">
        <div className="w-full max-w-[430px] border-t-2 border-line bg-white/95 px-3 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur">
          <ul className="grid gap-1" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
            {tabs.map((t) => (
              <li key={t.href}>
                <Link href={t.href} aria-current={t.active ? "page" : undefined}>
                  <span
                    className={cn(
                      "relative flex flex-col items-center gap-0.5 rounded-2xl border-2 py-1.5 text-[11px] font-extrabold transition",
                      t.active ? "border-primary/30 bg-primary-soft text-primary" : "border-transparent text-slate-400 hover:bg-slate-50",
                    )}
                  >
                    <t.icon size={24} strokeWidth={2.4} />
                    {t.label}
                    {!!t.badge && (
                      <span className="absolute right-[22%] top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-danger px-1 text-[10px] font-black text-white">
                        {t.badge}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
