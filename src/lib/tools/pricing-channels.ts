/**
 * Calculadora de Preço por canal (ferramenta do app).
 *
 * Cada canal tem faixas de preço (comissão % + tarifa fixa por item), o frete
 * que o vendedor paga por faixa de preço, taxa de pagamento, uma taxa extra
 * (ex.: programa de frete) e o anúncio (ACOS). Tudo editável pela pessoa.
 *
 * Os valores padrão são REFERÊNCIAS conferidas em 22/12/2026 em guias e
 * calculadoras de vendedores (os canais não publicam tudo fora do painel):
 * mudam com frequência e variam por categoria, peso e reputação.
 * Fontes e decisões: docs/calculadora-pesquisa.md.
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

export interface ShipBand {
  /** Vale a partir deste preço (R$). */
  from: number;
  /** Quanto você paga de frete por envio nesta faixa (R$). */
  cost: number;
}

export interface ChannelFees {
  tiers: FeeTier[];
  /** Frete que você paga, por faixa de preço (null = o cliente paga o frete). */
  shipping: ShipBand[] | null;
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
  /** Em que condição o frete padrão foi calculado (ex.: peso do pacote). */
  shippingNote?: string;
  fees: ChannelFees;
}

/** Mercado Envios (Full, Coleta e Agência), pacote de 0,5 a 1 kg, reputação verde. */
const ML_SHIPPING: ShipBand[] = [
  { from: 0, cost: 6.05 },
  { from: 19, cost: 7.15 },
  { from: 49, cost: 8.45 },
  { from: 79, cost: 14.45 },
  { from: 100, cost: 16.85 },
  { from: 120, cost: 19.05 },
  { from: 150, cost: 21.35 },
  { from: 200, cost: 24.45 },
];
const ML_SHIPPING_NOTE = "Frete do Mercado Envios para pacote de 0,5 a 1 kg, com reputação verde. Outro peso? Ajuste em Taxas.";

export const CHANNELS: Channel[] = [
  {
    id: "ml-classico",
    name: "Mercado Livre · Clássico",
    short: "ML Clássico",
    color: "#FFE600",
    note: "Comissão de 10% a 14% conforme a categoria (aqui 13%). Desde março de 2026, quem envia por Full, Coleta ou Agência paga um custo de envio em TODA venda, pelo peso e pela faixa de preço: abaixo de R$ 79 fica perto de R$ 6 a R$ 8,50; a partir de R$ 79 o frete é grátis para o cliente e o seu custo salta para R$ 14 a R$ 25. No Flex e no envio próprio, abaixo de R$ 79 é um custo fixo por unidade (R$ 6,25 a R$ 7,75). Reputação amarela ou pior paga mais frete.",
    shippingNote: ML_SHIPPING_NOTE,
    fees: {
      tiers: [{ from: 0, pct: 13, fixed: 0 }],
      shipping: ML_SHIPPING,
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
    note: "Comissão de 15% a 19% conforme a categoria (aqui 17%), com parcelamento sem juros para o cliente. O custo de envio funciona igual ao Clássico: em toda venda, pelo peso e pela faixa de preço, com o salto em R$ 79.",
    shippingNote: ML_SHIPPING_NOTE,
    fees: {
      tiers: [{ from: 0, pct: 17, fixed: 0 }],
      shipping: ML_SHIPPING,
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
    note: "Vendedor CNPJ: até R$ 79,99 é 20% + R$ 4,50 por item (desde outubro de 2026). A partir de R$ 80 a comissão cai para 14%, mas a tarifa fixa sobe: R$ 16 (R$ 80 a R$ 99,99), R$ 20 (R$ 100 a R$ 199,99) e R$ 26 (R$ 200 ou mais). A tarifa é por item: 3 unidades pagam 3 vezes. O frete grátis já vem dentro da comissão. Vendedor CPF com muitos pedidos paga um adicional por item.",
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
    note: "Desde 15/07/2026: abaixo de R$ 50 é 10% + R$ 4 por item; a partir de R$ 50, 6% + R$ 6 por item. Quem entra no Programa de Taxas de Envio (frete grátis para o cliente) paga mais 6% do preço, com teto de R$ 50 por item. Vendedor novo pode ter 60 dias sem a comissão percentual (a tarifa por item continua).",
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
    id: "shein",
    name: "Shein",
    short: "Shein",
    color: "#222222",
    note: "Comissão de 16% sobre o preço final (depois de cupons e promoções); algumas categorias já pagam 18% a 20%. A Shein costuma bancar o frete do cliente e você despacha. Lojas novas podem ter um período sem comissão. Confira a comissão da sua categoria no painel.",
    fees: {
      tiers: [{ from: 0, pct: 16, fixed: 0 }],
      shipping: null,
      paymentPct: 0,
      extraPct: 0,
      adsPct: 0,
    },
  },
  {
    id: "amazon",
    name: "Amazon",
    short: "Amazon",
    color: "#FF9900",
    note: "Comissão de 10% a 15% conforme a categoria (aqui 13%). Plano Individual: sem mensalidade, mas R$ 2 por item vendido (ponha em Taxas). Plano Profissional: R$ 19 por mês (grátis no 1º ano para quem começa) e sem os R$ 2. Se usar a logística da Amazon (DBA ou FBA), some a tarifa de envio.",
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
    note: "Comissão de referência de 18% (lojas novas têm campanhas de 9,9% por um tempo). Tarifa fixa de R$ 5 por item, ou R$ 5,50 em moda, beleza e pet (desde 10/09/2026). O frete do Magalu Entregas é dividido com você conforme o peso: confira no painel e ligue o frete em Taxas.",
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
    note: "Sem comissão de marketplace, mas tem o meio de pagamento (cerca de 4% a 5% no cartão; Pix bem menos), a mensalidade da plataforma e o tráfego pago para trazer visitas. Se oferecer frete grátis, ligue o frete em Taxas.",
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
    note: "Venda direta: o Pix costuma ser grátis ou quase (até cerca de 0,5%), o débito fica perto de 1% e o crédito à vista de 2% a 5%, conforme a maquininha ou o link. Coloque aqui a média do que você paga.",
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
  /** Perdas e devoluções, em % do preço (frete de volta, produto avariado...). */
  lossPct?: number;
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
  /** Perdas e devoluções. */
  loss: number;
  profit: number;
  /** Lucro ÷ preço (0–1). */
  margin: number;
}

export function tierAt(fees: ChannelFees, price: number): FeeTier {
  const sorted = [...fees.tiers].sort((a, b) => a.from - b.from);
  let t = sorted[0] ?? { from: 0, pct: 0, fixed: 0 };
  for (const x of sorted) if (price >= x.from) t = x;
  return t;
}

/** Faixa de frete em que o preço cai (null = o cliente paga o frete). */
export function shipBandAt(fees: ChannelFees, price: number): ShipBand | null {
  if (!fees.shipping?.length) return null;
  let band: ShipBand | null = null;
  for (const x of [...fees.shipping].sort((a, b) => a.from - b.from)) if (price >= x.from) band = x;
  return band;
}

const shippingAt = (fees: ChannelFees, price: number) => shipBandAt(fees, price)?.cost ?? 0;

export function breakdown(price: number, fees: ChannelFees, costs: ProductCosts): Breakdown {
  const t = tierAt(fees, price);
  const commission = (price * t.pct) / 100;
  const payment = (price * fees.paymentPct) / 100;
  const extra = (price * fees.extraPct) / 100;
  const tax = (price * costs.taxPct) / 100;
  const ads = (price * fees.adsPct) / 100;
  const loss = (price * (costs.lossPct ?? 0)) / 100;
  const shipping = shippingAt(fees, price);
  const channel = commission + t.fixed + payment + extra;
  const profit = price - channel - shipping - tax - ads - loss - costs.unitCost;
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
    loss,
    profit,
    margin: price > 0 ? profit / price : 0,
  };
}

/** Preços em que alguma taxa muda (faixa nova ou começo do frete grátis). */
export function breakpoints(fees: ChannelFees): number[] {
  const pts = new Set<number>([0]);
  for (const t of fees.tiers) pts.add(Math.max(0, t.from));
  for (const x of fees.shipping ?? []) pts.add(Math.max(0, x.from));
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
    const pct = (t.pct + fees.paymentPct + fees.extraPct + fees.adsPct + costs.taxPct + (costs.lossPct ?? 0)) / 100;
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

/** Preço mínimo: o menor preço que não dá prejuízo (lucro zero). */
export const minPrice = (fees: ChannelFees, costs: ProductCosts) => idealPrice(fees, costs, 0);

/** Markup: quantas vezes o preço é o custo do produto (2,0x = o dobro). */
export const markupOf = (price: number, unitCost: number) => (unitCost > 0 ? price / unitCost : 0);

/**
 * Reputação no Mercado Livre: o frete grátis (a partir de R$ 79) fica mais caro.
 * Exemplo citado nos guias (até 0,3 kg, R$ 89,90): verde R$ 12,95, amarela R$ 15,54, laranja/vermelha R$ 25,90.
 */
export const ML_REPUTATION = [
  { id: "verde", label: "Verde ou nova", factor: 1 },
  { id: "amarela", label: "Amarela", factor: 1.2 },
  { id: "laranja", label: "Laranja ou vermelha", factor: 2 },
] as const;
export type MlReputation = (typeof ML_REPUTATION)[number]["id"];
export const ML_FREE_SHIPPING_FROM = 79;

/** Aplica a reputação ao frete grátis do Mercado Livre (só nas faixas a partir de R$ 79). */
export function withReputation(fees: ChannelFees, rep: MlReputation): ChannelFees {
  const factor = ML_REPUTATION.find((r) => r.id === rep)?.factor ?? 1;
  if (factor === 1 || !fees.shipping) return fees;
  return {
    ...fees,
    shipping: fees.shipping.map((x) => (x.from >= ML_FREE_SHIPPING_FROM ? { ...x, cost: Math.round(x.cost * factor * 100) / 100 } : x)),
  };
}

/** Troca os formatos antigos guardados no aparelho (frete com uma faixa só) pelo atual. */
export function normalizeFees(f: ChannelFees): ChannelFees {
  const ship = f.shipping as unknown;
  if (ship && !Array.isArray(ship)) {
    const old = ship as { from?: number; cost?: number };
    return { ...f, shipping: [{ from: old.from ?? 0, cost: old.cost ?? 0 }] };
  }
  return f;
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
