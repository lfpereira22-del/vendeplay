"use client";

import { BookOpen, CheckCircle2, Coins, MapPin, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { track as trackEvent } from "@/lib/analytics";
import { getTerm, glossaryCategories, isTermSeen, termWhere } from "@/lib/content/glossary";
import type { GlossaryTerm } from "@/lib/content/types";
import { cn } from "@/lib/tones";
import { useProgress } from "@/components/providers/ProgressProvider";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { CalloutBox, GlossaryOpenerContext } from "@/components/ui/CalloutBox";
import { RichText } from "@/components/ui/RichText";

interface GlossaryContextValue {
  openTerm: (id: string) => void;
}

const GlossaryContext = createContext<GlossaryContextValue | null>(null);

export function useGlossary() {
  const ctx = useContext(GlossaryContext);
  if (!ctx) throw new Error("useGlossary precisa do GlossaryProvider");
  return ctx;
}

/**
 * Abre um termo do Dicionário em bottom sheet, de qualquer tela.
 * Dentro da aula (selo "Traduzindo"), a lição continua por baixo: nada se perde.
 */
export function GlossaryProvider({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [termId, setTermId] = useState<string | null>(null);
  const inLesson = path.startsWith("/licao") || path.startsWith("/revisar");

  const openTerm = useCallback(
    (id: string) => {
      if (!getTerm(id)) return;
      setTermId(id);
      trackEvent("glossary_open", { props: { term: id, source: inLesson ? "aula" : path.startsWith("/dicionario") ? "dicionario" : "outro" } });
    },
    [inLesson, path],
  );
  const value = useMemo(() => ({ openTerm }), [openTerm]);
  const term = termId ? getTerm(termId) : undefined;

  return (
    <GlossaryContext.Provider value={value}>
      <GlossaryOpenerContext.Provider value={openTerm}>
        {children}
        <BottomSheet open={!!term} onClose={() => setTermId(null)} className="max-h-[88dvh] overflow-y-auto">
          {term && <TermDetail term={term} onClose={() => setTermId(null)} closeLabel={inLesson ? "Voltar para a aula" : "Fechar"} />}
        </BottomSheet>
      </GlossaryOpenerContext.Provider>
    </GlossaryContext.Provider>
  );
}

const CATEGORY_STYLE: Record<string, string> = {
  basico: "bg-primary-soft text-primary",
  financas: "bg-success-soft text-success-dark",
  anuncios: "bg-accent-soft text-accent-dark",
  logistica: "bg-xp-soft text-xp-dark",
  escala: "bg-slate-100 text-slate-600",
};

export function CategoryChip({ category, className }: { category: string; className?: string }) {
  const label = glossaryCategories.find((c) => c.id === category)?.label ?? category;
  return (
    <span className={cn("inline-flex rounded-full px-2 py-0.5 text-[11px] font-black uppercase tracking-wider", CATEGORY_STYLE[category], className)}>
      {label}
    </span>
  );
}

function TermDetail({ term, onClose, closeLabel }: { term: GlossaryTerm; onClose: () => void; closeLabel: string }) {
  const { progress } = useProgress();
  const seen = isTermSeen(progress, term.id);

  return (
    <div className="relative px-5 pt-5">
      <button
        onClick={onClose}
        aria-label="Fechar"
        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
      >
        <X size={20} strokeWidth={3} />
      </button>

      <div className="flex items-center gap-2 pr-10">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4F46E5] text-white">
          <BookOpen size={18} strokeWidth={2.6} />
        </span>
        <CategoryChip category={term.category} />
      </div>
      <h3 className="mt-3 text-2xl font-black leading-tight text-ink">{term.term}</h3>
      {term.shortName && <p className="mt-0.5 font-bold text-muted">{term.shortName}</p>}

      <p className="mt-4 text-[16px] font-semibold leading-relaxed text-slate-700">
        <RichText text={term.oneLineDef} strongClass="font-black text-ink" />
      </p>

      <div className="mt-4 rounded-2xl border-2 border-primary/15 bg-primary-soft p-3.5">
        <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-primary">
          <Coins size={14} strokeWidth={2.8} /> Na prática, em reais
        </p>
        <p className="mt-1 text-[15px] font-semibold leading-snug text-ink">
          <RichText text={term.realExample} strongClass="font-black text-primary-dark" />
        </p>
      </div>

      <CalloutBox callout={{ type: "warning", body: term.commonMistake }} className="mt-3" />

      <p
        className={cn(
          "mt-4 flex items-start gap-2 rounded-2xl px-3 py-2.5 text-sm font-bold",
          seen ? "bg-success-soft text-success-dark" : "bg-slate-50 text-slate-600",
        )}
      >
        {seen ? <CheckCircle2 size={18} className="mt-px shrink-0" /> : <MapPin size={18} className="mt-px shrink-0" />}
        <span>{seen ? `Já visto na trilha · ${termWhere(term)}` : `Você pratica isso em: ${termWhere(term)}`}</span>
      </p>

      {term.synonyms.length > 0 && (
        <p className="mt-3 text-xs font-semibold text-muted">
          <span className="font-black">Também procuram por:</span> {term.synonyms.join(", ")}
        </p>
      )}

      <Button full variant="white" className="mt-5" onClick={onClose}>
        {closeLabel}
      </Button>
    </div>
  );
}
