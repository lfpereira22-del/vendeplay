import type { PricingParams } from "@/lib/content/types";

export interface PricingResult {
  price: number;
  commission: number;
  fixedFee: number;
  tax: number;
  /** Custo do anúncio (ACOS × preço). */
  ads: number;
  shipping: number;
  productCost: number;
  packaging: number;
  totalCosts: number;
  profit: number;
  /** Margem real: lucro ÷ preço de venda (0–1). */
  margin: number;
  /** Markup: lucro ÷ custo do produto (0–n). */
  markup: number;
}

/** `units` > 1 = kit: o custo do produto multiplica, as taxas fixas por pedido não. */
export function simulatePrice(price: number, p: PricingParams, units = 1): PricingResult {
  const productCost = p.productCost * units;
  const commission = (price * p.commissionPct) / 100;
  const tax = (price * p.taxPct) / 100;
  const packaging = p.packaging ?? 0;
  const ads = (price * (p.adsPct ?? 0)) / 100;
  const totalCosts = commission + tax + ads + p.fixedFee + p.shipping + productCost + packaging;
  const profit = price - totalCosts;
  return {
    price,
    commission,
    fixedFee: p.fixedFee,
    tax,
    ads,
    shipping: p.shipping,
    productCost,
    packaging,
    totalCosts,
    profit,
    margin: price > 0 ? profit / price : 0,
    markup: productCost > 0 ? (price - productCost) / productCost : 0,
  };
}

export type PriceVerdict = "loss" | "low" | "ok" | "expensive";

export function judgePrice(
  r: PricingResult,
  targetMarginPct: number,
  competitorPrice?: number,
): PriceVerdict {
  if (competitorPrice && r.price > competitorPrice) return "expensive";
  if (r.profit < 0) return "loss";
  if (r.margin * 100 + 0.05 < targetMarginPct) return "low";
  return "ok";
}

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const pct = (v: number, digits = 0) =>
  `${(v * 100).toLocaleString("pt-BR", { maximumFractionDigits: digits, minimumFractionDigits: digits })}%`;
