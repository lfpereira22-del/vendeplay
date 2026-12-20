/**
 * Simulador de DRE & Escala (prêmio do Desafio Final).
 * Conta da especificação (phase4.ts · calculateDRE): percentuais sobre o faturamento bruto.
 */
export interface DREInput {
  presetId?: string;
  label: string;
  monthlyOrders: number;
  averageTicket: number;
  /** Imposto sobre a venda (Simples / MEI equivalente), %. */
  taxPct: number;
  /** Comissões + taxas fixas médias dos canais, % do faturamento. */
  channelFeesPct: number;
  /** Custo dos produtos vendidos, %. */
  cmvPct: number;
  /** Embalagem, frete que você paga e devoluções, %. */
  logisticsAndReturnsPct: number;
  /** Anúncios e tráfego pago, %. */
  adsPct: number;
  /** ERP, internet, contador, aluguel, equipe (R$/mês). */
  fixedCosts: number;
  /** Retirada fixa do dono (R$/mês). */
  proLabore: number;
}

export interface DREResult {
  grossRevenue: number;
  taxes: number;
  netRevenue: number;
  channelFees: number;
  cmv: number;
  logisticsAndReturns: number;
  adsSpend: number;
  contributionMargin: number;
  contributionMarginPct: number;
  fixedCosts: number;
  operatingProfit: number;
  operatingMarginPct: number;
  proLabore: number;
  reinvestmentAndReserve: number;
  /** Faturamento mínimo para pagar os custos fixos (lucro operacional zero). */
  breakEvenRevenue: number;
  /** Faturamento mínimo para pagar custos fixos e pró-labore. */
  breakEvenWithProLabore: number;
  healthStatus: "danger" | "warning" | "healthy";
}

export function calculateDRE(input: DREInput): DREResult {
  const grossRevenue = Math.max(0, input.monthlyOrders * input.averageTicket);
  const of = (pct: number) => grossRevenue * (pct / 100);
  const taxes = of(input.taxPct);
  const channelFees = of(input.channelFeesPct);
  const cmv = of(input.cmvPct);
  const logisticsAndReturns = of(input.logisticsAndReturnsPct);
  const adsSpend = of(input.adsPct);

  const contributionMargin = grossRevenue - taxes - channelFees - cmv - logisticsAndReturns - adsSpend;
  const contributionMarginPct = grossRevenue > 0 ? (contributionMargin / grossRevenue) * 100 : 0;
  const operatingProfit = contributionMargin - input.fixedCosts;
  const operatingMarginPct = grossRevenue > 0 ? (operatingProfit / grossRevenue) * 100 : 0;
  const mc = contributionMarginPct / 100;

  return {
    grossRevenue,
    taxes,
    netRevenue: grossRevenue - taxes,
    channelFees,
    cmv,
    logisticsAndReturns,
    adsSpend,
    contributionMargin,
    contributionMarginPct,
    fixedCosts: input.fixedCosts,
    operatingProfit,
    operatingMarginPct,
    proLabore: input.proLabore,
    reinvestmentAndReserve: operatingProfit - input.proLabore,
    breakEvenRevenue: mc > 0 ? input.fixedCosts / mc : 0,
    breakEvenWithProLabore: mc > 0 ? (input.fixedCosts + input.proLabore) / mc : 0,
    healthStatus: operatingMarginPct < 5 ? "danger" : operatingMarginPct < 15 ? "warning" : "healthy",
  };
}
