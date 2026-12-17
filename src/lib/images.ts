/**
 * Padrão de imagens do app: o arquivo base é a maior versão e as menores
 * levam o sufixo da largura. Ex.: widths [800, 1200] →
 *   "x-800.webp" (800px) + "x.webp" (1200px).
 * Ilustrações quadradas usam [400, 800]; avatares e medalhas, um arquivo só.
 */
export const HERO_WIDTHS = [800, 1200];
export const SQUARE_WIDTHS = [400, 800];

export function webpSrcSet(src: string, widths: readonly number[] = HERO_WIDTHS) {
  if (!src.endsWith(".webp") || widths.length < 2) return undefined;
  const max = Math.max(...widths);
  return widths
    .map((w) => (w === max ? `${src} ${w}w` : `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`))
    .join(", ");
}

/** O card ocupa no máximo ~400px (container mobile de 430px). */
export const CARD_IMAGE_SIZES = "(max-width: 430px) 100vw, 400px";
