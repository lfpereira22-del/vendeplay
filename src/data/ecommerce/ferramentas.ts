import type { TrackTools } from "@/lib/content/types";

/**
 * FERRAMENTAS DESBLOQUEÁVEIS (Beta 2.0 · Sprint 4)
 * ---------------------------------------------------------------
 * - Checklist Anti-Erro de Expedição: prêmio do Chefão do Módulo 5.
 * - Simulador de DRE & Escala: prêmio do Desafio de Escala 3 (Desafio Final).
 * Dados da especificação (phase3_2.ts e phase4.ts). Os números dos modelos
 * são EXEMPLOS didáticos, não médias de mercado.
 */
export const ferramentasEcommerce: TrackTools = {
  checklist: {
    title: "Checklist Anti-Erro",
    subtitle: "Confira cada pacote antes de fechar a caixa",
    categories: [
      { id: "preparo", label: "Preparo" },
      { id: "embalagem", label: "Embalagem" },
      { id: "etiqueta", label: "Etiqueta" },
      { id: "coleta", label: "Coleta" },
    ],
    items: [
      {
        id: "chk-1",
        category: "preparo",
        title: "Conferir SKU, cor, tamanho e quantidade antes de embalar",
        detail: "Um único pedido aberto por vez na bancada zera trocas acidentais de etiquetas.",
      },
      {
        id: "chk-2",
        category: "preparo",
        title: "Checar acessórios, manual e integridade da peça",
        detail: "Confirme cabos, tampas e ausência de trincas antes de fechar a caixa.",
      },
      {
        id: "chk-3",
        category: "embalagem",
        title: "Escolher a caixa no tamanho exato (sem sobra de ar)",
        detail: "Evita cobrança surpresa de peso cubado e impede o produto de chacoalhar.",
      },
      {
        id: "chk-4",
        category: "embalagem",
        title: "Proteger itens frágeis com plástico-bolha ou papel kraft",
        detail: "Faça o teste da sacudida: se mexer lá dentro, precisa de mais preenchimento.",
      },
      {
        id: "chk-5",
        category: "embalagem",
        title: "Incluir cartão de agradecimento e cupom dentro das regras do canal",
        detail: "Fortaleça sua marca e convide o cliente a falar no chat antes de abrir reclamação.",
      },
      {
        id: "chk-6",
        category: "etiqueta",
        title: "Colar a etiqueta de envio plana no topo da caixa",
        detail: "Nunca dobre o código de barras na quina e nunca passe fita adesiva por cima dele.",
      },
      {
        id: "chk-7",
        category: "etiqueta",
        title: "Fixar a DANFE simplificada ou a Declaração de Conteúdo, conforme a exigência",
        detail: "Garante passagem limpa pela triagem e pela fiscalização, sem retenção do pacote.",
      },
      {
        id: "chk-8",
        category: "coleta",
        title: "Fechar o lote 30 minutos antes da coleta ou do horário limite de postagem",
        detail: "Confira a contagem de volumes com o comprovante ou romaneio assinado.",
      },
    ],
  },
  dre: {
    title: "Simulador de DRE & Escala",
    subtitle: "Projete faturamento, custos, pró-labore e lucro real",
    presets: [
      {
        presetId: "loja-100",
        label: "100 pedidos/mês",
        monthlyOrders: 100,
        averageTicket: 90,
        taxPct: 4,
        channelFeesPct: 18,
        cmvPct: 42,
        logisticsAndReturnsPct: 8,
        adsPct: 4,
        fixedCosts: 500,
        proLabore: 1000,
      },
      {
        presetId: "loja-300",
        label: "300 pedidos/mês",
        monthlyOrders: 300,
        averageTicket: 95,
        taxPct: 6,
        channelFeesPct: 18,
        cmvPct: 41,
        logisticsAndReturnsPct: 7,
        adsPct: 5,
        fixedCosts: 1500,
        proLabore: 2500,
      },
      {
        presetId: "loja-1000",
        label: "1.000 pedidos/mês",
        monthlyOrders: 1000,
        averageTicket: 105,
        taxPct: 7.5,
        channelFeesPct: 17,
        cmvPct: 40,
        logisticsAndReturnsPct: 6.5,
        adsPct: 6,
        fixedCosts: 7800,
        proLabore: 7000,
      },
    ],
  },
};
