import type { PricingParams } from "@/lib/content/types";

export interface PricingResult {
  price: number;
  commission: number;
  fixedFee: number;
  tax: number;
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

export function simulatePrice(price: number, p: PricingParams): PricingResult {
  const commission = (price * p.commissionPct) / 100;
  const tax = (price * p.taxPct) / 100;
  const packaging = p.packaging ?? 0;
  const totalCosts = commission + tax + p.fixedFee + p.shipping + p.productCost + packaging;
  const profit = price - totalCosts;
  return {
    price,
    commission,
    fixedFee: p.fixedFee,
    tax,
    shipping: p.shipping,
    productCost: p.productCost,
    packaging,
    totalCosts,
    profit,
    margin: price > 0 ? profit / price : 0,
    markup: p.productCost > 0 ? (price - p.productCost) / p.productCost : 0,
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
