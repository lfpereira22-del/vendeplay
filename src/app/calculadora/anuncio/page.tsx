"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  ChevronRight,
  Clapperboard,
  FileText,
  Gauge,
  Images,
  MessagesSquare,
  PackagePlus,
  Pencil,
  Trash2,
  WandSparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { track as analytics } from "@/lib/analytics";
import { adBuilder, deleteProduct, emptyProduct, getChannel, loadProducts, saveProduct, scoreAd } from "@/lib/content/ad-builder";
import type { AdBuilder, AdChannel, AdProduct } from "@/lib/content/types";
import { playSfx } from "@/lib/sound";
import { cn } from "@/lib/tones";
import { BottomNav } from "@/components/layout/BottomNav";
import { RequireOnboarding } from "@/components/layout/RequireOnboarding";
import { TopBar } from "@/components/layout/TopBar";
import { PromptActions } from "@/components/tools/PromptActions";
import { Button } from "@/components/ui/Button";

export default function AdBuilderPage() {
  return (
    <RequireOnboarding>
      <TopBar title="Anúncio" />
      {adBuilder && <AdTool ab={adBuilder} />}
      <BottomNav />
    </RequireOnboarding>
  );
}

type Tab = "criar" | "nota";
type View = { kind: "list" } | { kind: "wizard"; step: number } | { kind: "kit" };

function AdTool({ ab }: { ab: AdBuilder }) {
  const [tab, setTab] = useState<Tab>("criar");
  const [products, setProducts] = useState<AdProduct[]>([]);
  const [draft, setDraft] = useState<AdProduct | null>(null);
  const [view, setView] = useState<View>({ kind: "list" });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const list = loadProducts();
    setProducts(list);
    const q = new URLSearchParams(window.location.search);
    if (q.get("tab") === "nota") setTab("nota");
    // Sem produto salvo, já começa perguntando
    if (!list.length) {
      setDraft(emptyProduct());
      setView({ kind: "wizard", step: 0 });
    }
    setReady(true);
  }, []);

  if (!ready) return null;

  const startNew = () => {
    playSfx("tap");
    setDraft(emptyProduct());
    setView({ kind: "wizard", step: 0 });
  };
  const open = (p: AdProduct) => {
    playSfx("tap");
    setDraft(p);
    setView({ kind: "kit" });
  };
  const save = (p: AdProduct) => setProducts(saveProduct(p));

  return (
    <main className="space-y-5 px-4 pb-36 pt-4">
      <Link href="/calculadora" className="inline-flex items-center gap-1 text-sm font-black text-primary">
        <ArrowLeft size={16} strokeWidth={3} /> Calculadora
      </Link>

      <div className="relative overflow-hidden rounded-3xl border-b-[6px] border-primary-dark bg-gradient-to-br from-primary to-[color-mix(in_srgb,var(--vp-primary)_55%,var(--vp-accent))] p-4 text-white">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20">
            <WandSparkles size={26} strokeWidth={2.4} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-black leading-tight">Gerador de Anúncio</h2>
            <p className="text-sm font-semibold text-white/85">Digite o produto uma vez: título, descrição, fotos e vídeo saem prontos para a IA</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1" role="tablist">
        {(
          [
            ["criar", "Criar anúncio", WandSparkles],
            ["nota", "Nota do anúncio", Gauge],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-sm font-black transition-colors",
              tab === id ? "bg-white text-primary shadow-sm" : "text-muted",
            )}
          >
            <Icon size={16} strokeWidth={2.6} /> {label}
          </button>
        ))}
      </div>

      {tab === "nota" ? (
        <ScoreTab ab={ab} products={products} />
      ) : view.kind === "wizard" && draft ? (
        <Wizard
          ab={ab}
          step={view.step}
          product={draft}
          canCancel={products.length > 0}
          onChange={setDraft}
          onStep={(step) => {
            save(draft);
            setView({ kind: "wizard", step });
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onCancel={() => setView({ kind: "list" })}
          onDone={() => {
            save(draft);
            playSfx("complete");
            analytics("tool_use", { props: { tool: "anuncio", part: "criado", channel: draft.channel } });
            setView({ kind: "kit" });
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      ) : view.kind === "kit" && draft ? (
        <Kit
          ab={ab}
          product={draft}
          onEdit={() => setView({ kind: "wizard", step: 0 })}
          onBack={() => setView({ kind: "list" })}
          onScore={() => setTab("nota")}
        />
      ) : (
        <ProductList
          ab={ab}
          products={products}
          onNew={startNew}
          onOpen={open}
          onDelete={(id) => {
            const next = deleteProduct(id);
            setProducts(next);
            if (!next.length) startNew();
          }}
        />
      )}
    </main>
  );
}

/* ------------------------------ Meus produtos ------------------------------ */

function ProductList({
  ab,
  products,
  onNew,
  onOpen,
  onDelete,
}: {
  ab: AdBuilder;
  products: AdProduct[];
  onNew: () => void;
  onOpen: (p: AdProduct) => void;
  onDelete: (id: string) => void;
}) {
  const [confirm, setConfirm] = useState<string | null>(null);
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-xs font-black uppercase tracking-wider text-muted">Meus produtos</h3>
        <span className="text-[11px] font-bold text-muted">Salvos neste aparelho</span>
      </div>
      <ul className="space-y-2">
        {products.map((p) => (
          <li key={p.id} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpen(p)}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border-2 border-b-4 border-line bg-white p-3.5 text-left transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <FileText size={22} strokeWidth={2.4} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-black text-ink">{p.name || "Produto sem nome"}</span>
                <span className="block truncate text-xs font-bold text-muted">
                  {[ab.channels.find((c) => c.id === p.channel)?.label, p.brand].filter(Boolean).join(" · ")}
                </span>
              </span>
              <ChevronRight size={20} strokeWidth={3} className="text-slate-300" />
            </button>
            {confirm === p.id ? (
              <button
                type="button"
                onClick={() => onDelete(p.id)}
                className="h-12 shrink-0 rounded-2xl bg-danger px-3 text-xs font-black text-white"
                aria-label={`Apagar ${p.name}`}
              >
                Apagar
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirm(p.id)}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-slate-400 hover:bg-slate-100"
                aria-label={`Remover ${p.name}`}
              >
                <Trash2 size={18} strokeWidth={2.4} />
              </button>
            )}
          </li>
        ))}
      </ul>
      <Button full variant="white" onClick={onNew}>
        <PackagePlus size={20} strokeWidth={2.6} /> Novo produto
      </Button>
    </section>
  );
}

/* ------------------------------ Assistente (3 passos) ------------------------------ */

function Wizard({
  ab,
  step,
  product,
  canCancel,
  onChange,
  onStep,
  onCancel,
  onDone,
}: {
  ab: AdBuilder;
  step: number;
  product: AdProduct;
  canCancel: boolean;
  onChange: (p: AdProduct) => void;
  onStep: (step: number) => void;
  onCancel: () => void;
  onDone: () => void;
}) {
  const s = ab.steps[step];
  const last = step === ab.steps.length - 1;
  const missing = s.fields.some((f) => f.required && !product[f.id].trim());
  const set = (id: keyof AdProduct, v: string) => onChange({ ...product, [id]: v });

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex flex-1 gap-1.5" aria-label={`Passo ${step + 1} de ${ab.steps.length}`}>
          {ab.steps.map((_, i) => (
            <span key={i} className={cn("h-2 flex-1 rounded-full", i <= step ? "bg-primary" : "bg-slate-200")} />
          ))}
        </div>
        {canCancel && (
          <button type="button" onClick={onCancel} aria-label="Fechar" className="text-slate-400">
            <X size={20} strokeWidth={3} />
          </button>
        )}
      </div>
      <div>
        <p className="text-xs font-black uppercase tracking-wider text-primary">
          Passo {step + 1} de {ab.steps.length}
        </p>
        <h3 className="text-xl font-black leading-tight text-ink">{s.title}</h3>
        <p className="text-sm font-semibold text-muted">{s.subtitle}</p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="space-y-3.5">
          {s.fields.map((f) => (
            <label key={f.id} className="block">
              <span className="mb-1 block text-xs font-black uppercase tracking-wider text-muted">{f.label}</span>
              {f.multiline ? (
                <textarea
                  value={product[f.id]}
                  onChange={(e) => set(f.id, e.target.value)}
                  placeholder={f.placeholder}
                  rows={3}
                  className="w-full resize-none rounded-2xl border-2 border-line bg-white px-3.5 py-3 text-[15px] font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
                />
              ) : (
                <input
                  value={product[f.id]}
                  onChange={(e) => set(f.id, e.target.value)}
                  placeholder={f.placeholder}
                  className="h-12 w-full rounded-2xl border-2 border-line bg-white px-3.5 text-[15px] font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
                />
              )}
            </label>
          ))}

          {step === 0 && (
            <div>
              <span className="mb-1.5 block text-xs font-black uppercase tracking-wider text-muted">Onde vai vender</span>
              <ChannelChips channels={ab.channels} value={product.channel} onChange={(id) => set("channel", id)} />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-2 pt-1">
        {step > 0 && (
          <Button variant="white" onClick={() => onStep(step - 1)} className="shrink-0 px-4" aria-label="Voltar">
            <ArrowLeft size={20} strokeWidth={3} />
          </Button>
        )}
        <Button full disabled={missing} onClick={() => (last ? onDone() : onStep(step + 1))}>
          {last ? (
            <>
              <WandSparkles size={20} strokeWidth={2.6} /> Montar meu anúncio
            </>
          ) : (
            <>
              Continuar <ArrowRight size={20} strokeWidth={3} />
            </>
          )}
        </Button>
      </div>
      {step > 0 && !last && <p className="text-center text-xs font-bold text-muted">Não sabe algum dado? Pode deixar em branco: a IA não vai inventar.</p>}
    </section>
  );
}

function ChannelChips({ channels, value, onChange }: { channels: AdChannel[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {channels.map((c) => (
        <button
          key={c.id}
          type="button"
          aria-pressed={value === c.id}
          onClick={() => onChange(c.id)}
          className={cn(
            "rounded-full border-2 px-3.5 py-1.5 text-sm font-black transition-colors",
            value === c.id ? "border-primary bg-primary text-white" : "border-line bg-white text-muted",
          )}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------ O kit pronto ------------------------------ */

function Kit({ ab, product, onEdit, onBack, onScore }: { ab: AdBuilder; product: AdProduct; onEdit: () => void; onBack: () => void; onScore: () => void }) {
  const channel = getChannel(product.channel) ?? ab.channels[0];
  const [lang, setLang] = useState<"pt" | "en">("pt");
  const photos = useMemo(() => ab.photos(product, channel, lang), [ab, product, channel, lang]);
  const use = (part: string) => (how: "chatgpt" | "copy") => analytics("tool_use", { props: { tool: "anuncio", part, how, channel: channel.id } });

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3 rounded-3xl border-2 border-success/30 bg-success-soft p-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-success text-white">
          <Check size={22} strokeWidth={3} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-black uppercase tracking-wider text-success-dark">Kit pronto · {channel.label}</p>
          <p className="truncate font-black text-ink">{product.name}</p>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-sm font-black text-success-dark ring-1 ring-success/30"
        >
          <Pencil size={14} strokeWidth={3} /> Editar
        </button>
      </div>

      <KitPart icon={FileText} n={1} title="Texto do anúncio" text="5 títulos, descrição, ficha técnica, perguntas frequentes e palavras-chave.">
        <p className="mb-2.5 rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold text-muted">📏 {channel.titleNote}</p>
        <PromptActions text={ab.textPrompt(product, channel)} onUse={use("texto")} />
      </KitPart>

      <KitPart icon={Images} n={2} title="Fotos com IA" text={`${photos.length} fotos para a galeria, feitas a partir da foto real do seu produto.`}>
        <div className="space-y-2 rounded-2xl bg-accent-soft px-3.5 py-3 text-[13px] font-bold leading-snug text-ink">
          <p className="flex items-center gap-1.5 font-black">
            <Camera size={16} strokeWidth={2.6} /> Como usar
          </p>
          <ol className="list-decimal space-y-1 pl-5">
            <li>Tire uma foto do produto com o celular, de frente e com boa luz.</li>
            <li>Abra o ChatGPT ou o Gemini e anexe a foto (📎).</li>
            <li>Cole o prompt da foto que você quer e envie. Uma foto por vez.</li>
          </ol>
          <p className="text-xs font-bold text-slate-600">
            Nunca use foto que mostre algo diferente do que o cliente vai receber: isso vira devolução e reclamação.
          </p>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-muted">Idioma do prompt</span>
          <div className="flex gap-1 rounded-xl bg-slate-100 p-0.5">
            {(
              [
                ["pt", "Português"],
                ["en", "Inglês"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={lang === id}
                onClick={() => setLang(id)}
                className={cn("rounded-lg px-2.5 py-1 text-xs font-black", lang === id ? "bg-white text-primary shadow-sm" : "text-muted")}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-1 text-[11px] font-semibold text-muted">Em inglês, alguns geradores de imagem seguem as instruções com mais precisão.</p>
        <ul className="mt-3 space-y-3">
          {photos.map((ph) => (
            <li key={ph.id} className="rounded-2xl border-2 border-line p-3">
              <p className="font-black text-ink">{ph.title}</p>
              <p className="mb-2 text-xs font-bold leading-snug text-muted">{ph.why}</p>
              <PromptActions compact text={ph.prompt} onUse={use(`foto-${ph.id}`)} previewLabel="Ver o prompt" />
            </li>
          ))}
        </ul>
      </KitPart>

      <KitPart icon={Clapperboard} n={3} title="Vídeo curto" text="3 roteiros de 30 segundos para Reels, TikTok e Shopee Vídeo.">
        <PromptActions text={ab.videoPrompt(product, channel)} onUse={use("video")} />
      </KitPart>

      <KitPart icon={MessagesSquare} n={4} title="Respostas prontas" text="As 8 perguntas que este produto vai receber, já respondidas.">
        <PromptActions text={ab.faqPrompt(product, channel)} onUse={use("respostas")} />
      </KitPart>

      <button
        type="button"
        onClick={onScore}
        className="flex w-full items-center gap-3 rounded-2xl border-2 border-b-4 border-xp/30 bg-xp-soft p-3.5 text-left transition-[transform,border-width] duration-75 active:translate-y-0.5 active:border-b-2"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-xp text-white">
          <Gauge size={20} strokeWidth={2.6} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-black text-ink">Escolheu o título?</span>
          <span className="block text-xs font-bold text-muted">Cole na Nota do anúncio e veja se está no ponto</span>
        </span>
        <ChevronRight size={20} strokeWidth={3} className="text-xp-dark" />
      </button>

      <p className="px-2 text-center text-xs font-semibold leading-relaxed text-muted">
        A IA ajuda, mas pode errar. Revise tudo antes de publicar: o anúncio é responsabilidade de quem vende.
      </p>
      <Button full variant="ghost" onClick={onBack}>
        Meus produtos
      </Button>
    </section>
  );
}

function KitPart({ icon: Icon, n, title, text, children }: { icon: typeof FileText; n: number; title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border-2 border-line bg-white p-4">
      <div className="mb-3 flex items-start gap-3">
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_3px_0_var(--vp-primary-dark)]">
          <Icon size={22} strokeWidth={2.4} />
          <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-black text-white ring-2 ring-white">
            {n}
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[17px] font-black leading-tight text-ink">{title}</p>
          <p className="text-xs font-bold leading-snug text-muted">{text}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

/* ------------------------------ Nota do anúncio ------------------------------ */

function ScoreTab({ ab, products }: { ab: AdBuilder; products: AdProduct[] }) {
  const [channelId, setChannelId] = useState(products[0]?.channel ?? ab.channels[0].id);
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const channel = getChannel(channelId) ?? ab.channels[0];
  const product = products.find((p) => p.id === productId);
  const result = useMemo(
    () => (title.trim() ? scoreAd({ title, description: desc, channel, productName: product?.name }) : null),
    [title, desc, channel, product],
  );

  // Uma métrica por nota calculada (quando a pessoa para de digitar)
  useEffect(() => {
    if (!result) return;
    const t = setTimeout(() => analytics("tool_use", { props: { tool: "nota_anuncio", score: result.score, channel: channel.id } }), 2500);
    return () => clearTimeout(t);
  }, [result, channel.id]);

  const tone = !result ? "text-slate-300" : result.score >= 85 ? "text-success" : result.score >= 60 ? "text-xp" : "text-danger";
  const len = title.trim().replace(/\s+/g, " ").length;

  return (
    <section className="space-y-4">
      <p className="text-sm font-semibold leading-snug text-muted">
        Cole o título (e a descrição, se quiser) do seu anúncio. O app confere na hora as regras que mais derrubam anúncio.
      </p>
      <div>
        <span className="mb-1.5 block text-xs font-black uppercase tracking-wider text-muted">Canal</span>
        <ChannelChips channels={ab.channels} value={channelId} onChange={setChannelId} />
      </div>
      {products.length > 0 && (
        <label className="block">
          <span className="mb-1 block text-xs font-black uppercase tracking-wider text-muted">Produto (opcional)</span>
          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="h-12 w-full rounded-2xl border-2 border-line bg-white px-3 text-[15px] font-semibold text-ink outline-none focus:border-primary"
          >
            <option value="">Nenhum</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="block">
        <span className="mb-1 flex justify-between text-xs font-black uppercase tracking-wider text-muted">
          <span>Título</span>
          <span className={len > channel.titleMax ? "text-danger" : undefined}>
            {len}/{channel.titleMax}
          </span>
        </span>
        <textarea
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Cole aqui o título do anúncio"
          rows={2}
          className="w-full resize-none rounded-2xl border-2 border-line bg-white px-3.5 py-3 text-[15px] font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-black uppercase tracking-wider text-muted">Descrição (opcional)</span>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Cole aqui a descrição"
          rows={4}
          className="w-full resize-none rounded-2xl border-2 border-line bg-white px-3.5 py-3 text-[15px] font-semibold text-ink outline-none placeholder:text-slate-400 focus:border-primary"
        />
      </label>

      {result && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border-2 border-line bg-white p-4">
          <div className="flex items-center gap-4">
            <ScoreRing score={result.score} className={tone} />
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-muted">Nota do anúncio</p>
              <p className="text-lg font-black leading-tight text-ink">
                {result.score >= 85 ? "Está no ponto! 🎯" : result.score >= 60 ? "Quase lá: ajuste os itens abaixo" : "Dá pra melhorar bastante"}
              </p>
            </div>
          </div>
          <ul className="mt-4 space-y-2">
            {result.checks.map((c) => (
              <li key={c.label} className={cn("rounded-2xl px-3 py-2.5", c.ok ? "bg-success-soft" : "bg-danger-soft")}>
                <p className={cn("flex items-center gap-1.5 text-sm font-black", c.ok ? "text-success-dark" : "text-danger-dark")}>
                  {c.ok ? <Check size={16} strokeWidth={3.5} /> : <X size={16} strokeWidth={3.5} />} {c.label}
                </p>
                {!c.ok && c.fix && <p className="mt-0.5 pl-[22px] text-[13px] font-semibold leading-snug text-ink">{c.fix}</p>}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] font-semibold leading-snug text-muted">
            A nota olha só as regras básicas de título e descrição. Fotos, preço e reputação também pesam na busca.
          </p>
        </motion.div>
      )}
    </section>
  );
}

function ScoreRing({ score, className }: { score: number; className: string }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative flex h-20 w-20 shrink-0 items-center justify-center">
      <svg viewBox="0 0 72 72" className="absolute inset-0 -rotate-90">
        <circle cx="36" cy="36" r={r} fill="none" stroke="currentColor" strokeWidth="7" className="text-slate-100" />
        <motion.circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          className={className}
          strokeDasharray={c}
          initial={false}
          animate={{ strokeDashoffset: c - (score / 100) * c }}
        />
      </svg>
      <span className={cn("text-2xl font-black tabular-nums", className)}>{score}</span>
    </span>
  );
}
