"use client";

import { BookOpen, CheckCircle2, ChevronRight, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { glossaryCategories, glossaryTerms, isTermSeen, searchTerms } from "@/lib/content/glossary";
import { cn } from "@/lib/tones";
import { CategoryChip, useGlossary } from "@/components/glossary/GlossaryProvider";
import { AppFooter } from "@/components/layout/AppFooter";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { useWideLayout } from "@/lib/useWideLayout";
import { useProgress } from "@/components/providers/ProgressProvider";

export default function DictionaryPage() {
  useWideLayout();
  return (
    <RequireOnboarding>
      <TopBar title="Dicionário" />
      <Dictionary />
      <BottomNav />
    </RequireOnboarding>
  );
}

function Dictionary() {
  const { progress } = useProgress();
  const { openTerm } = useGlossary();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todos");

  const results = useMemo(() => searchTerms(query, category), [query, category]);
  const seenCount = glossaryTerms.filter((t) => isTermSeen(progress, t.id)).length;
  const total = glossaryTerms.length;

  return (
    <main className="space-y-4 px-4 pb-36 pt-4 xl:px-6 xl:pb-12">
      <div className="rounded-3xl bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] p-4 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <BookOpen size={26} strokeWidth={2.4} />
          </span>
          <div className="min-w-0">
            <h2 className="text-lg font-black leading-tight">Dicionário do Vendedor</h2>
            <p className="text-sm font-semibold text-white/85">O &quot;e-commercês&quot; traduzido, com exemplo em reais.</p>
          </div>
        </div>
        <div className="mt-3">
          <div className="flex items-baseline justify-between text-xs font-black">
            <span>
              {seenCount} de {total} termos já vistos na trilha
            </span>
            <span className="text-white/75">{Math.round((seenCount / Math.max(total, 1)) * 100)}%</span>
          </div>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-white/25">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${(seenCount / Math.max(total, 1)) * 100}%` }} />
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2 rounded-2xl border-2 border-line bg-white px-3 focus-within:border-primary">
        <Search size={20} className="shrink-0 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar termo (ex.: lucro, frete, ACOS)"
          aria-label="Buscar termo"
          className="h-12 min-w-0 flex-1 bg-transparent text-[16px] font-semibold text-ink outline-none placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            aria-label="Limpar busca"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100"
          >
            <X size={18} strokeWidth={3} />
          </button>
        )}
      </label>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]" role="tablist" aria-label="Categorias">
        {glossaryCategories.map((c) => {
          const on = category === c.id;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={on}
              onClick={() => setCategory(c.id)}
              className={cn(
                "shrink-0 rounded-full border-2 px-3.5 py-1.5 text-sm font-extrabold transition",
                on ? "border-primary bg-primary text-white" : "border-line bg-white text-slate-500 hover:border-primary/40",
              )}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      {results.length ? (
        <ul className="space-y-2.5 xl:grid xl:grid-cols-2 xl:gap-3 xl:space-y-0" aria-live="polite">
          {results.map((t) => {
            const seen = isTermSeen(progress, t.id);
            return (
              <li key={t.id}>
                <button
                  onClick={() => openTerm(t.id)}
                  className="flex h-full w-full items-start gap-3 rounded-2xl border-2 border-line bg-white p-3.5 text-left shadow-[0_3px_0_var(--vp-line,#e2e8f0)] transition hover:border-primary/40 active:translate-y-[2px] active:shadow-none"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-black text-ink">{t.term}</span>
                      {seen ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-black text-success-dark">
                          <CheckCircle2 size={12} strokeWidth={3} /> Já visto
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-black text-slate-500">Fase {t.phaseOrder}</span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-slate-600">{t.oneLineDef.replace(/\*\*/g, "")}</p>
                    <CategoryChip category={t.category} className="mt-2" />
                  </div>
                  <ChevronRight size={20} className="mt-1 shrink-0 text-slate-300" />
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="rounded-3xl border-2 border-dashed border-line px-6 py-10 text-center">
          <Search size={32} className="mx-auto text-slate-300" />
          <p className="mt-3 font-black text-ink">Nenhum termo encontrado</p>
          <p className="mt-1 text-sm font-semibold text-muted">Tente outra palavra ou volte para &quot;Todos&quot;.</p>
          {(query || category !== "todos") && (
            <button
              onClick={() => {
                setQuery("");
                setCategory("todos");
              }}
              className="mt-4 rounded-full bg-primary-soft px-4 py-2 text-sm font-black text-primary"
            >
              Limpar filtros
            </button>
          )}
        </div>
      )}

      <p className="px-2 text-center text-xs font-semibold leading-relaxed text-muted">
        Valores e taxas são exemplos de referência: comissões, frete e o teto do MEI mudam conforme o canal e o ano. Confira sempre na sua conta.
      </p>
      <AppFooter />
    </main>
  );
}
