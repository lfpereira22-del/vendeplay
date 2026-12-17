/**
 * Padrão de imagens do app: "x.webp" (1200px) + "x-800.webp" (800px).
 * Gera o srcset para o navegador baixar só o tamanho que a tela precisa.
 */
export function webpSrcSet(src: string) {
  return src.endsWith(".webp") ? `${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} 1200w` : undefined;
}

/** O card ocupa no máximo ~400px (container mobile de 430px). */
export const CARD_IMAGE_SIZES = "(max-width: 430px) 100vw, 400px";
