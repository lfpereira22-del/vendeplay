/**
 * Calculadora de Preço por canal (ferramenta do app).
 *
 * Cada canal tem faixas de preço (comissão % + tarifa fixa por item), um frete
 * grátis que o vendedor paga a partir de um valor, taxa de pagamento, uma taxa
 * extra (ex.: programa de frete) e o anúncio (ACOS). Tudo editável pela pessoa.
 *
 * Os valores padrão são REFERÊNCIAS de dezembro de 2026, levantadas em guias de
 * vendedores: mudam com frequência e variam por categoria, peso e reputação.
 */

export const FEES_AS_OF = "dezembro de 2026";

export interface FeeTier {
  /** Vale a partir deste preço (R$). A primeira faixa começa em 0. */
  from: number;
  /** Comissão sobre o preço (%). */
  pct: number;
  /** Tarifa fixa por item (R$). */
  fixed: number;
}

export interface ChannelFees {
  tiers: FeeTier[];
  /** Frete grátis pago por você a partir de um preço (null = cliente paga o frete). */
  shipping: { from: number; cost: number } | null;
  /** Meio de pagamento / maquininha (%). */
  paymentPct: number;
  /** Outra taxa sobre o preço, ex.: programa de frete (%). */
  extraPct: number;
  /** Anúncio ou tráfego pago (ACOS, %). */
  adsPct: number;
}

export interface Channel {
  id: string;
  name: string;
  /** Nome curto para os botões. */
  short: string;
  /** Cor do marcador (só um pontinho, sem logo). */
  color: string;
  /** Rótulo da taxa extra, quando o canal usa. */
  extraLabel?: string;
  /** O que a pessoa precisa saber para conferir as taxas. */
  note: string;
  fees: ChannelFees;
}

export const CHANNELS: Channel[] = [
  {
    id: "ml-classico",
    name: "Mercado Livre · Clássico",
    short: "ML Clássico",
    color: "#FFE600",
    note: "Comissão de 10% a 14% conforme a categoria. Abaixo de R$ 79 entra o custo fixo por unidade (cerca de R$ 5,65 a R$ 8,75, pelo peso, no Flex e envio próprio). A partir de R$ 79 o frete grátis é obrigatório e você paga boa parte dele.",
    fees: {
      tiers: [
        { from: 0, pct: 13, fixed: 6.5 },
        { from: 79, pct: 13, fixed: 0 },
      ],
      shipping: { from: 79, cost: 22 },
      paymentPct: 0,
      extraPct: 0,
      adsPct: 0,
    },
  },
  {
    id: "ml-premium",
    name: "Mercado Livre · Premium",
    short: "ML Premium",
    color: "#FFE600",
    note: "Comissão de 15% a 19% conforme a categoria, com parcelamento sem juros para o cliente. Custo fixo abaixo de R$ 79 e frete grátis acima de R$ 79, como no Clássico.",
    fees: {
      tiers: [
        { from: 0, pct: 17, fixed: 6.5 },
        { from: 79, pct: 17, fixed: 0 },
      ],
      shipping: { from: 79, cost: 22 },
      paymentPct: 0,
      extraPct: 0,
      adsPct: 0,
    },
  },
  {
    id: "shopee",
    name: "Shopee",
    short: "Shopee",
    color: "#EE4D2D",
    note: "Até R$ 79,99: 20% + R$ 4,50 por item (desde outubro de 2026). Acima disso, 14% + tarifa fixa que cresce por faixa. Vendedor CPF com muitos pedidos pode pagar um adicional por item.",
    fees: {
      tiers: [
        { from: 0, pct: 20, fixed: 4.5 },
        { from: 80, pct: 14, fixed: 16 },
        { from: 100, pct: 14, fixed: 20 },
        { from: 200, pct: 14, fixed: 26 },
      ],
      shipping: null,
      paymentPct: 0,
      extraPct: 0,
      adsPct: 0,
    },
  },
  {
    id: "tiktok",
    name: "TikTok Shop",
    short: "TikTok Shop",
    color: "#111827",
    extraLabel: "Programa de envio",
    note: "Abaixo de R$ 50: 10% + R$ 4 por item. A partir de R$ 50: 6% + R$ 6 por item (desde julho de 2026). O programa de taxas de envio cobra mais 6% do preço.",
    fees: {
      tiers: [
        { from: 0, pct: 10, fixed: 4 },
        { from: 50, pct: 6, fixed: 6 },
      ],
      shipping: null,
      paymentPct: 0,
      extraPct: 6,
      adsPct: 0,
    },
  },
  {
    id: "amazon",
    name: "Amazon",
    short: "Amazon",
    color: "#FF9900",
    note: "Comissão de 10% a 15% conforme a categoria. No plano individual há R$ 2 por item vendido; no profissional, uma mensalidade (cerca de R$ 19).",
    fees: {
      tiers: [{ from: 0, pct: 13, fixed: 0 }],
      shipping: null,
      paymentPct: 0,
      extraPct: 0,
      adsPct: 0,
    },
  },
  {
    id: "magalu",
    name: "Magalu",
    short: "Magalu",
    color: "#0086FF",
    note: "Comissão padrão perto de 18% (campanhas para novos vendedores chegam a reduzir). Parte das categorias cobra uma tarifa fixa de cerca de R$ 5 por item.",
    fees: {
      tiers: [{ from: 0, pct: 18, fixed: 5 }],
      shipping: null,
      paymentPct: 0,
      extraPct: 0,
      adsPct: 0,
    },
  },
  {
    id: "loja",
    name: "Loja virtual própria",
    short: "Loja própria",
    color: "#4F46E5",
    note: "Sem comissão de marketplace, mas tem o meio de pagamento (cerca de 4% a 6%), a mensalidade da plataforma e o tráfego pago para trazer visitas. Se oferecer frete grátis, ligue o frete abaixo.",
    fees: {
      tiers: [{ from: 0, pct: 0, fixed: 0 }],
      shipping: null,
      paymentPct: 5,
      extraPct: 0,
      adsPct: 10,
    },
  },
  {
    id: "direta",
    name: "WhatsApp e Instagram",
    short: "Venda direta",
    color: "#10B981",
    note: "Venda direta: Pix costuma ser grátis e o cartão na maquininha ou no link cobra de 3% a 5%. Coloque aqui a média do que você paga.",
    fees: {
      tiers: [{ from: 0, pct: 0, fixed: 0 }],
      shipping: null,
      paymentPct: 2,
      extraPct: 0,
      adsPct: 0,
    },
  },
];

export const channelById = (id: string) => CHANNELS.find((c) => c.id === id);

/* ------------------------------ Cálculo ------------------------------ */

export interface ProductCosts {
  /** Custo do produto + embalagem + outros, por unidade (R$). */
  unitCost: number;
  /** Imposto sobre a venda (%). */
  taxPct: number;
}

export interface Breakdown {
  price: number;
  product: number;
  /** Comissão + tarifa fixa + pagamento + taxa extra. */
  channel: number;
  commission: number;
  fixed: number;
  payment: number;
  extra: number;
  shipping: number;
  tax: number;
  ads: number;
  profit: number;
  /** Lucro ÷ preço (0–1). */
  margin: number;
}

function tierAt(fees: ChannelFees, price: number): FeeTier {
  const sorted = [...fees.tiers].sort((a, b) => a.from - b.from);
  let t = sorted[0] ?? { from: 0, pct: 0, fixed: 0 };
  for (const x of sorted) if (price >= x.from) t = x;
  return t;
}

const shippingAt = (fees: ChannelFees, price: number) => (fees.shipping && price >= fees.shipping.from ? fees.shipping.cost : 0);

export function breakdown(price: number, fees: ChannelFees, costs: ProductCosts): Breakdown {
  const t = tierAt(fees, price);
  const commission = (price * t.pct) / 100;
  const payment = (price * fees.paymentPct) / 100;
  const extra = (price * fees.extraPct) / 100;
  const tax = (price * costs.taxPct) / 100;
  const ads = (price * fees.adsPct) / 100;
  const shipping = shippingAt(fees, price);
  const channel = commission + t.fixed + payment + extra;
  const profit = price - channel - shipping - tax - ads - costs.unitCost;
  return {
    price,
    product: costs.unitCost,
    channel,
    commission,
    fixed: t.fixed,
    payment,
    extra,
    shipping,
    tax,
    ads,
    profit,
    margin: price > 0 ? profit / price : 0,
  };
}

/** Preços em que alguma taxa muda (faixa nova ou começo do frete grátis). */
export function breakpoints(fees: ChannelFees): number[] {
  const pts = new Set<number>([0]);
  for (const t of fees.tiers) pts.add(Math.max(0, t.from));
  if (fees.shipping) pts.add(Math.max(0, fees.shipping.from));
  return [...pts].sort((a, b) => a - b);
}

const ceilCents = (v: number) => Math.ceil(v * 100 - 1e-6) / 100;

/**
 * Menor preço que entrega a margem pedida (0–1). Testa cada trecho entre
 * duas mudanças de taxa; `null` quando nenhum preço chega lá.
 */
export function idealPrice(fees: ChannelFees, costs: ProductCosts, margin: number): number | null {
  const pts = breakpoints(fees);
  let best: number | null = null;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[i + 1] ?? Infinity;
    const t = tierAt(fees, a);
    const pct = (t.pct + fees.paymentPct + fees.extraPct + fees.adsPct + costs.taxPct) / 100;
    const den = 1 - pct - margin;
    if (den <= 0) continue;
    const fixedCosts = t.fixed + shippingAt(fees, a) + costs.unitCost;
    const p = fixedCosts / den;
    let cand: number | null = null;
    if (p >= a && p < b) cand = p;
    else if (p < a && breakdown(a, fees, costs).margin >= margin - 1e-9) cand = a;
    if (cand != null && cand > 0 && (best == null || cand < best)) best = cand;
  }
  return best == null ? null : ceilCents(best);
}

/**
 * "Degrau": um preço logo abaixo de uma mudança de taxa que dá MAIS lucro que o
 * preço testado (ex.: R$ 78,99 no Mercado Livre, antes do frete grátis).
 */
export function stepTip(fees: ChannelFees, costs: ProductCosts, price: number): { price: number; profit: number; limit: number } | null {
  const current = breakdown(price, fees, costs).profit;
  let tip: { price: number; profit: number; limit: number } | null = null;
  for (const bp of breakpoints(fees)) {
    if (bp <= 0 || bp > price) continue;
    const below = Math.round((bp - 0.01) * 100) / 100;
    const r = breakdown(below, fees, costs);
    if (r.profit > current + 0.005 && (!tip || r.profit > tip.profit)) tip = { price: below, profit: r.profit, limit: bp };
  }
  return tip;
}

/* ------------------------------ Números ------------------------------ */

/** Lê "12,5", "12.5" ou "1.234,56" como número; vazio ou inválido = 0. */
export function parseNum(s: string): number {
  const t = s.trim().replace(/\s|R\$|%/g, "");
  if (!t) return 0;
  const norm = t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t;
  const n = Number(norm);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

/** Número para o campo de texto: 6.5 → "6,5". */
export const numToField = (n: number) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100).replace(".", ","));
