"use client";

import { useEffect, useState } from "react";
import { webpSrcSet } from "@/lib/images";
import { cn } from "@/lib/tones";

type State = "loading" | "ok" | "fail";

/** Lembra o resultado de cada arquivo, pra não piscar ao reabrir uma tela. */
const known = new Map<string, State>();

function probe(src: string, widths?: readonly number[], sizes?: string) {
  const img = new Image();
  const srcSet = widths ? webpSrcSet(src, widths) : undefined;
  if (srcSet) {
    img.sizes = sizes ?? "100vw";
    img.srcset = srcSet;
  }
  img.src = src;
  return img;
}

/** Baixa a ilustração antes da hora (ex.: a tela de vitória, enquanto a lição roda). */
export function preloadArt(src: string | undefined, widths?: readonly number[], sizes?: string) {
  if (!src || typeof window === "undefined" || known.has(src)) return;
  known.set(src, "loading");
  const img = probe(src, widths, sizes);
  img.onload = () => known.set(src, "ok");
  img.onerror = () => known.set(src, "fail");
}

/** Diz se a imagem existe e já carregou. Sem `src`, responde "fail". */
export function useImageState(src: string | undefined, widths?: readonly number[], sizes?: string): State {
  const [state, setState] = useState<State>(() => (!src ? "fail" : known.get(src) === "ok" ? "ok" : "loading"));
  useEffect(() => {
    if (!src) return setState("fail");
    const prev = known.get(src);
    if (prev === "ok" || prev === "fail") return setState(prev);
    let alive = true;
    const img = probe(src, widths, sizes);
    const done = (s: State) => {
      known.set(src, s);
      if (alive) setState(s);
    };
    img.onload = () => done("ok");
    img.onerror = () => done("fail");
    if (img.complete && img.naturalWidth > 0) done("ok");
    return () => {
      alive = false;
    };
    // widths/sizes são constantes por uso
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);
  return state;
}

interface ArtImageProps {
  src?: string;
  /** Larguras disponíveis (ver lib/images). Sem isso, usa um arquivo só. */
  widths?: readonly number[];
  sizes?: string;
  alt?: string;
  width: number;
  height: number;
  className?: string;
  /** O visual de hoje: aparece enquanto a imagem não existe ou não carregou. */
  fallback: React.ReactNode;
}

/**
 * Ilustração com plano B: só troca o fallback pela imagem quando ela
 * realmente carregou. Arquivo faltando = app igual ao de antes.
 */
export function ArtImage({ src, widths, sizes, alt = "", width, height, className, fallback }: ArtImageProps) {
  const state = useImageState(src, widths, sizes);
  if (state !== "ok" || !src) return <>{fallback}</>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      srcSet={widths ? webpSrcSet(src, widths) : undefined}
      sizes={widths ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      decoding="async"
      className={cn("select-none", className)}
      draggable={false}
    />
  );
}
