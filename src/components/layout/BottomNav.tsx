"use client";

import { BookOpen, Calculator, Map, Newspaper, UserRound, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUnseenNews } from "@/lib/content/news-seen";
import { cn } from "@/lib/tones";
import { useProgress } from "@/components/providers/ProgressProvider";
import { DesktopChrome } from "./DesktopChrome";
import { FloatingMusic } from "./FloatingMusic";

export interface Tab {
  href: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  badge?: number;
  /** Bolinha de "tem coisa nova" (sem número). */
  dot?: boolean;
}

/**
 * Menu fixo: Trilha · Novidades · Dicionário · Calculadora · Perfil.
 * A Revisão fica na Trilha (cartão com os erros) e no Perfil; o Pro, na coroa do topo, no cartão da Trilha e no Perfil.
 * A música flutua acima deste menu (FloatingMusic), só nas telas que têm o menu. No computador ela fica na barra lateral.
 */
/** Abas do menu: as mesmas no celular (embaixo) e no computador (lateral). */
export function useNavTabs(): Tab[] {
  const path = usePathname();
  const { progress } = useProgress();
  const mistakes = progress?.mistakes.length ?? 0;
  const unseenNews = useUnseenNews(progress).length > 0;

  return [
    { href: "/", label: "Trilha", icon: Map, active: path === "/" || path.startsWith("/fase"), badge: mistakes },
    { href: "/novidades", label: "Novidades", icon: Newspaper, active: path.startsWith("/novidades"), dot: unseenNews },
    { href: "/dicionario", label: "Dicionário", icon: BookOpen, active: path.startsWith("/dicionario") },
    { href: "/calculadora", label: "Calculadora", icon: Calculator, active: path.startsWith("/calculadora") || path.startsWith("/missoes") },
    { href: "/perfil", label: "Perfil", icon: UserRound, active: path.startsWith("/perfil") || path.startsWith("/revisar") },
  ];
}

/** No computador (1024px ou mais) o menu vira a barra lateral do DesktopChrome. */
export function BottomNav() {
  const tabs = useNavTabs();

  return (
    <>
      <FloatingMusic />
      <DesktopChrome />
      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-center lg:hidden">
        <div className="w-full max-w-[430px] border-t-2 border-line bg-white/95 px-3 max-[379px]:px-1.5 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur">
          <ul className="grid gap-1 max-[379px]:gap-0" style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
            {tabs.map((t) => (
              <li key={t.href}>
                <Link href={t.href} aria-current={t.active ? "page" : undefined}>
                  <span
                    className={cn(
                      "relative flex flex-col items-center gap-0.5 rounded-2xl border-2 py-1.5 text-[11px] font-extrabold tracking-tight transition max-[379px]:text-[10px]",
                      t.active ? "border-primary/30 bg-primary-soft text-primary" : "border-transparent text-slate-400 hover:bg-slate-50",
                    )}
                  >
                    <t.icon size={24} strokeWidth={2.4} />
                    {t.label}
                    {t.dot && !t.badge && (
                      <span className="absolute right-[24%] top-1 h-3 w-3 rounded-full border-2 border-white bg-danger">
                        <span className="sr-only">Tem novidade</span>
                      </span>
                    )}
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
