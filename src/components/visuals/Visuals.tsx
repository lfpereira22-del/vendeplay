"use client";

import { Check, CornerDownRight, Search, Star, Truck, X } from "lucide-react";
import { useState } from "react";
import type {
  AdVisual,
  BoxVisual,
  BreakdownVisual,
  ChatVisual,
  ChecklistVisual,
  CompareVisual,
  ImageVisual,
  LabelVisual,
  ReviewVisual,
  SearchVisual,
  StatVisual,
  Visual,
} from "@/lib/content/types";
import { brl } from "@/lib/game/pricing";
import { getIcon } from "@/lib/icons";
import { CARD_IMAGE_SIZES, SQUARE_WIDTHS, webpSrcSet } from "@/lib/images";
import { TONE, cn } from "@/lib/tones";
import { IconBadge } from "@/components/ui/IconBadge";
import { RichText } from "@/components/ui/RichText";
import { useImageState } from "@/components/ui/ArtImage";
import { InfoCard, OptionCard } from "./InfoVisuals";
import { ProductPhoto } from "./ProductArt";

interface VisualProps {
  compact?: boolean;
  /** Batalhas: false até os DOIS lados terem foto, pra uma foto real não entregar a resposta. */
  allowImage?: boolean;
}

/** Tamanho na tela da foto do anúncio (cheia no card ou meia largura na batalha). */
const adSizes = (compact?: boolean) => (compact ? "180px" : CARD_IMAGE_SIZES);

/* --------------------------- Anúncio --------------------------- */

export function AdMockup({ v, compact, allowImage = true }: { v: AdVisual } & VisualProps) {
  const photo = useImageState(allowImage ? v.imageSrc : undefined, SQUARE_WIDTHS, adSizes(compact));
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white text-left">
      <div className="relative aspect-square w-full border-b border-line bg-white">
        {v.imageSrc && photo === "ok" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={v.imageSrc}
            srcSet={webpSrcSet(v.imageSrc, SQUARE_WIDTHS)}
            sizes={adSizes(compact)}
            alt={v.title}
            width={800}
            height={800}
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <ProductPhoto kind={v.product} photo={v.photo} quantity={v.quantity} />
        )}
        {v.badge && (
          <span className="absolute left-2 top-2 rounded-lg bg-accent-dark px-2 py-0.5 text-[10px] font-black tracking-wider text-white shadow">
            {v.badge}
          </span>
        )}
      </div>
      <div className={cn("space-y-1", compact ? "p-2.5" : "p-3.5")}>
        <p className={cn("line-clamp-2 font-semibold leading-snug text-slate-700", compact ? "text-[11px]" : "text-sm")}>{v.title}</p>
        {v.oldPrice && <p className="text-[10px] text-slate-400 line-through">{brl(v.oldPrice)}</p>}
        <p className={cn("font-black text-ink", compact ? "text-base" : "text-xl")}>{brl(v.price)}</p>
        {v.note && (
          <p className={cn("inline-block rounded-md bg-accent-soft font-extrabold text-accent-dark", compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-xs")}>
            {v.note}
          </p>
        )}
        {v.freeShipping && (
          <p className={cn("flex items-center gap-1 font-bold text-success", compact ? "text-[10px]" : "text-xs")}>
            <Truck size={compact ? 11 : 13} strokeWidth={2.6} /> Frete grátis
          </p>
        )}
        {(v.rating || v.sold) && (
          <p className={cn("flex items-center gap-1 text-slate-500", compact ? "text-[10px]" : "text-xs")}>
            {v.rating && (
              <>
                <Star size={compact ? 10 : 12} className="fill-xp text-xp" /> {v.rating.toLocaleString("pt-BR")}
              </>
            )}
            {v.sold && <span className="truncate">· {v.sold}</span>}
          </p>
        )}
      </div>
    </div>
  );
}

/* --------------------------- Extrato --------------------------- */

export function BreakdownCard({ v, compact }: { v: BreakdownVisual } & VisualProps) {
  const spent = v.rows.reduce((s, r) => s + r.value, 0);
  const result = Math.round((v.total - spent) * 100) / 100;
  const positive = result >= 0;
  const segColors = ["bg-primary", "bg-accent", "bg-xp", "bg-slate-400", "bg-sky-500"];
  return (
    <div className={cn("rounded-2xl border border-line bg-white text-left", compact ? "p-2.5" : "p-4")}>
      <div className={cn("flex justify-between gap-2", compact ? "flex-col gap-0" : "items-baseline")}>
        <span className={cn("font-bold text-muted", compact ? "text-[10px]" : "text-xs")}>{v.title}</span>
        <span className={cn("font-black text-ink", compact ? "text-base" : "text-xl")}>{brl(v.total)}</span>
      </div>

      {!compact && (
        <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-line">
          {v.rows.map((r, i) => (
            <div key={r.label} className={segColors[i % segColors.length]} style={{ width: `${(r.value / v.total) * 100}%` }} />
          ))}
          {positive && <div className="bg-success" style={{ width: `${(result / v.total) * 100}%` }} />}
        </div>
      )}

      <ul className={cn(compact ? "mt-1.5 space-y-1" : "mt-3 space-y-2")}>
        {v.rows.map((r, i) => {
          const Icon = getIcon(r.icon);
          return (
            <li key={r.label} className={cn("flex items-center justify-between gap-1", compact ? "text-[10px]" : "text-sm")}>
              <span className="flex min-w-0 items-center gap-1.5 text-slate-600">
                {compact ? (
                  <Icon size={11} className="shrink-0 text-slate-400" />
                ) : (
                  <span className={cn("h-2.5 w-2.5 shrink-0 rounded-full", segColors[i % segColors.length])} />
                )}
                <span className="truncate">{r.label}</span>
              </span>
              <span className="shrink-0 font-bold text-danger">−{brl(r.value).replace("R$", "").trim()}</span>
            </li>
          );
        })}
      </ul>
      <div
        className={cn(
          "flex items-center justify-between rounded-xl font-black",
          compact ? "mt-2 px-2 py-1.5 text-[11px]" : "mt-3 px-3 py-2.5 text-base",
          positive ? "bg-success-soft text-success-dark" : "bg-danger-soft text-danger-dark",
        )}
      >
        <span>{v.resultLabel}</span>
        <span>{brl(result)}</span>
      </div>
      {v.note && !compact && <p className="mt-2 text-[11px] leading-snug text-muted">{v.note}</p>}
    </div>
  );
}

/* --------------------------- Comparação --------------------------- */

export function CompareCard({ v }: { v: CompareVisual }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-3">
      <div className="grid grid-cols-2 gap-2.5">
        {v.items.map((it) => {
          const t = TONE[it.tone];
          return (
            <div key={it.label} className={cn("rounded-xl p-3 text-left", t.soft)}>
              <div className="flex items-center gap-2">
                {it.icon && <IconBadge icon={it.icon} tone={it.tone} size="sm" solid />}
                <span className="font-extrabold text-ink">{it.label}</span>
              </div>
              <p className="mt-2 text-xs font-semibold text-muted">{it.formula}</p>
              <p className={cn("text-3xl font-black", t.text)}>{it.value}</p>
            </div>
          );
        })}
      </div>
      {v.footer && <p className="mt-2.5 text-center text-xs font-semibold text-muted">{v.footer}</p>}
    </div>
  );
}

/* --------------------------- Busca --------------------------- */

export function SearchMockup({ v }: { v: SearchVisual }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-3 text-left">
      <div className="flex items-center gap-2 rounded-xl bg-xp px-3 py-2.5 shadow-[inset_0_-3px_0_rgb(0_0_0/0.08)]">
        <Search size={16} className="text-ink/70" strokeWidth={2.6} />
        <span className="truncate text-sm font-semibold text-ink">{v.query}</span>
        <span className="ml-0.5 h-4 w-0.5 animate-pulse bg-ink" />
      </div>
      <ul className="mt-2.5 space-y-1.5">
        {v.results.map((r) => (
          <li
            key={r.title}
            className={cn(
              "flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[13px]",
              r.match ? "border-success/30 bg-success-soft text-ink" : "border-line bg-slate-50 text-slate-400",
            )}
          >
            <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full", r.match ? "bg-success text-white" : "bg-slate-200 text-slate-400")}>
              {r.match ? <Check size={12} strokeWidth={3.5} /> : <X size={12} strokeWidth={3.5} />}
            </span>
            <span className={cn("truncate font-semibold", !r.match && "line-through decoration-slate-300")}>{r.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------- Caixa --------------------------- */

export function BoxMockup({ v, compact }: { v: BoxVisual } & VisualProps) {
  const [imgOk, setImgOk] = useState(true);
  if (v.imageSrc && imgOk) {
    // A ilustração já traz medidas e peso; aqui fica só a fórmula, que é o aprendizado.
    return (
      <div className="overflow-hidden rounded-2xl border border-line bg-white text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={v.imageSrc}
          srcSet={webpSrcSet(v.imageSrc)}
          sizes={CARD_IMAGE_SIZES}
          alt={`Caixa de ${v.dims}. ${v.label}.`}
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full bg-[#F1F5F9] object-contain"
          onError={() => setImgOk(false)}
        />
        {v.weightNote && (
          <p className={cn("border-t border-line", compact ? "p-2" : "p-3")}>
            <span className="inline-block rounded-lg bg-accent-soft px-2.5 py-1 text-xs font-extrabold text-accent-dark">{v.weightNote}</span>
          </p>
        )}
      </div>
    );
  }
  return <BoxSvg v={v} compact={compact} />;
}

function BoxSvg({ v, compact }: { v: BoxVisual } & VisualProps) {
  const tight = v.fit === "tight";
  return (
    <div className={cn("rounded-2xl border border-line bg-white text-center", compact ? "p-2.5" : "p-4")}>
      <svg viewBox="0 0 120 100" className={cn("mx-auto w-full", compact ? "max-w-[150px]" : "max-w-[220px]")}>
        {/* caixa (frente + tampa em perspectiva) */}
        {tight ? (
          <g>
            <path d="M30 38l14-10h46l-14 10z" fill="#E7BE85" />
            <path d="M76 38l14-10v40l-14 10z" fill="#B98546" />
            <rect x="30" y="38" width="46" height="40" fill="#D6A26A" />
            {/* plástico bolha */}
            {Array.from({ length: 12 }).map((_, i) => (
              <circle key={i} cx={36 + (i % 4) * 11.5} cy={46 + Math.floor(i / 4) * 11} r="4.2" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="1" />
            ))}
            <rect x="44" y="50" width="18" height="18" rx="3" fill="#4F46E5" />
            <rect x="30" y="56" width="46" height="5" fill="#F97316" opacity=".9" />
          </g>
        ) : (
          <g>
            <path d="M8 30l20-14h84l-20 14z" fill="#E7BE85" />
            <path d="M92 30l20-14v62l-20 14z" fill="#B98546" />
            <rect x="8" y="30" width="84" height="62" fill="#D6A26A" />
            <rect x="14" y="36" width="72" height="50" fill="#C08D55" opacity=".35" />
            <path d="M22 48h10M60 44h14M30 62h12M66 60h10" stroke="#fff" strokeWidth="2" strokeDasharray="3 3" opacity=".7" />
            <rect x="42" y="72" width="16" height="14" rx="3" fill="#4F46E5" />
            <text x="50" y="58" textAnchor="middle" fontSize="9" fontWeight="800" fill="#7C4A23" opacity=".75" fontFamily="system-ui">muito ar</text>
          </g>
        )}
      </svg>
      <p className={cn("font-black text-ink", compact ? "mt-1 text-xs" : "mt-2 text-sm")}>{v.dims}</p>
      <p className={cn("font-semibold", compact ? "text-[10px]" : "text-xs", v.protectedItem ? "text-success" : "text-muted")}>{v.label}</p>
      {v.weightNote && (
        <p className="mt-2 inline-block rounded-lg bg-accent-soft px-2.5 py-1 text-xs font-extrabold text-accent-dark">{v.weightNote}</p>
      )}
    </div>
  );
}

/* --------------------------- Etiqueta --------------------------- */

const BARS = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1];

function Barcode({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const total = BARS.reduce((a, b) => a + b, 0) * 2;
  const unit = w / total;
  let cx = x;
  return (
    <g>
      {BARS.map((b, i) => {
        const rect = <rect key={i} x={cx} y={y} width={b * unit} height={h} fill="#0F172A" />;
        cx += b * unit * 2;
        return rect;
      })}
    </g>
  );
}

export function LabelMockup({ v, compact }: { v: LabelVisual } & VisualProps) {
  const flat = v.state === "flat";
  return (
    <div className={cn("rounded-2xl border border-line bg-white text-center", compact ? "p-2.5" : "p-4")}>
      <svg viewBox="0 0 120 100" className={cn("mx-auto w-full", compact ? "max-w-[150px]" : "max-w-[220px]")}>
        {/* caixa */}
        <path d="M14 38l18-14h76l-18 14z" fill="#E7BE85" />
        <path d="M90 38l18-14v48l-18 14z" fill="#B98546" />
        <rect x="14" y="38" width="76" height="48" fill="#D6A26A" />
        {flat ? (
          <g>
            <rect x="26" y="45" width="52" height="34" rx="2" fill="#fff" stroke="#CBD5E1" />
            <rect x="30" y="49" width="22" height="3" rx="1.5" fill="#94A3B8" />
            <rect x="30" y="54" width="14" height="3" rx="1.5" fill="#CBD5E1" />
            <Barcode x={30} y={60} w={44} h={14} />
            {/* laser do leitor (vermelho nos dois lados: não entrega a resposta) */}
            <rect x="22" y="66" width="60" height="1.6" fill="#EF4444" opacity=".85" />
          </g>
        ) : (
          <g>
            {/* metade na frente */}
            <rect x="58" y="45" width="32" height="34" fill="#fff" stroke="#CBD5E1" />
            <Barcode x={62} y={60} w={30} h={14} />
            {/* metade dobrada na lateral */}
            <path d="M90 45l12-9.3v34L90 79z" fill="#F1F5F9" stroke="#CBD5E1" />
            <path d="M92 60l2-1.6v14L92 74zM95.5 57.3l1.5-1.2v14l-1.5 1.2zM98.5 55l1.5-1.2v14l-1.5 1.2z" fill="#334155" opacity=".7" />
            {/* vinco */}
            <path d="M90 44v36" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="2 2" />
            <rect x="54" y="66" width="52" height="1.6" fill="#EF4444" opacity=".85" />
          </g>
        )}
      </svg>
      {v.caption && <p className={cn("font-semibold text-muted", compact ? "mt-1 text-[10px] leading-snug" : "mt-2 text-xs")}>{v.caption}</p>}
    </div>
  );
}

/* --------------------------- Chat --------------------------- */

export function ChatMockup({ v, compact }: { v: ChatVisual } & VisualProps) {
  return (
    <div className={cn("rounded-2xl border border-line bg-slate-50 text-left", compact ? "p-2" : "p-3")}>
      {v.header && <p className="mb-2 text-center text-[11px] font-bold uppercase tracking-wider text-muted">{v.header}</p>}
      <div className={cn("flex flex-col", compact ? "gap-1.5" : "gap-2")}>
        {v.messages.map((m, i) => (
          <div
            key={i}
            className={cn(
              "max-w-[88%] rounded-2xl leading-snug",
              compact ? "px-2.5 py-1.5 text-[11px]" : "px-3 py-2 text-[13px]",
              m.from === "customer"
                ? "self-start rounded-bl-md border border-line bg-white text-ink"
                : "self-end rounded-br-md bg-primary text-white",
            )}
          >
            {m.text}
            {m.time && <span className={cn("ml-1.5 text-[10px]", m.from === "customer" ? "text-slate-400" : "text-white/70")}>{m.time}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------- Avaliação --------------------------- */

export function ReviewMockup({ v, compact }: { v: ReviewVisual } & VisualProps) {
  const size = compact ? 12 : 15;
  return (
    <div className={cn("rounded-2xl border border-line bg-white text-left", compact ? "p-2.5" : "p-3.5")}>
      <div className="flex items-center justify-between gap-2">
        <span className="flex gap-0.5" role="img" aria-label={`${v.stars} de 5 estrelas`}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Star key={i} size={size} strokeWidth={2.2} className={i <= v.stars ? "fill-xp text-xp" : "fill-slate-200 text-slate-200"} />
          ))}
        </span>
        {v.date && <span className={cn("font-semibold text-slate-400", compact ? "text-[9px]" : "text-[11px]")}>{v.date}</span>}
      </div>
      <p className={cn("mt-1 font-extrabold text-ink", compact ? "text-[11px]" : "text-[13px]")}>{v.author}</p>
      {v.product && <p className={cn("font-semibold text-muted", compact ? "text-[9px]" : "text-[11px]")}>{v.product}</p>}
      <p className={cn("mt-1 leading-snug text-slate-700", compact ? "text-[11px]" : "text-[13px]")}>“{v.text}”</p>
      {v.reply && (
        <div className={cn("mt-2 flex gap-1.5 rounded-xl bg-primary-soft", compact ? "p-2" : "p-2.5")}>
          <CornerDownRight size={compact ? 12 : 14} strokeWidth={2.6} className="mt-0.5 shrink-0 text-primary" />
          <div>
            <p className={cn("font-black uppercase tracking-wider text-primary", compact ? "text-[8px]" : "text-[10px]")}>Resposta do vendedor</p>
            <p className={cn("leading-snug text-slate-700", compact ? "text-[11px]" : "text-[13px]")}>{v.reply}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* --------------------------- Outros --------------------------- */

export function ChecklistCard({ v }: { v: ChecklistVisual }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 text-left">
      <p className="font-extrabold text-ink">{v.title}</p>
      <ul className="mt-2 space-y-2">
        {v.items.map((it) => (
          <li key={it} className="flex items-start gap-2 text-sm text-slate-700">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-white">
              <Check size={12} strokeWidth={3.5} />
            </span>
            <RichText text={it} strongClass="font-extrabold text-ink" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function StatCard({ v }: { v: StatVisual }) {
  const t = TONE[v.tone];
  return (
    <div className={cn("flex items-center gap-3 rounded-2xl p-4 text-left", t.soft)}>
      <IconBadge icon={v.icon} tone={v.tone} size="lg" solid />
      <div>
        <p className={cn("text-2xl font-black", t.text)}>{v.value}</p>
        <p className="text-sm font-semibold text-slate-600">{v.label}</p>
      </div>
    </div>
  );
}

/** Slot de imagem pronto para /public/images/... com placeholder elegante. */
export function ImageSlot({ v }: { v: ImageVisual }) {
  const [ok, setOk] = useState(true);
  const Icon = getIcon(v.placeholderIcon ?? "camera");
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-primary-soft to-accent-soft">
      {ok ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={v.src} alt={v.alt} className="h-full w-full object-cover" onError={() => setOk(false)} />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-primary/60">
          <Icon size={36} />
          <span className="text-[11px] font-bold">{v.src}</span>
        </div>
      )}
    </div>
  );
}

export function VisualRenderer({ visual, compact, allowImage }: { visual: Visual } & VisualProps) {
  switch (visual.kind) {
    case "info":
      return <InfoCard v={visual} />;
    case "option":
      return <OptionCard v={visual} />;
    case "ad":
      return <AdMockup v={visual} compact={compact} allowImage={allowImage} />;
    case "breakdown":
      return <BreakdownCard v={visual} compact={compact} />;
    case "compare":
      return <CompareCard v={visual} />;
    case "search":
      return <SearchMockup v={visual} />;
    case "box":
      return <BoxMockup v={visual} compact={compact} />;
    case "chat":
      return <ChatMockup v={visual} compact={compact} />;
    case "checklist":
      return <ChecklistCard v={visual} />;
    case "stat":
      return <StatCard v={visual} />;
    case "label":
      return <LabelMockup v={visual} compact={compact} />;
    case "review":
      return <ReviewMockup v={visual} compact={compact} />;
    case "image":
      return <ImageSlot v={visual} />;
  }
}
