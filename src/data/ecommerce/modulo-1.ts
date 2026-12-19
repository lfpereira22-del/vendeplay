import type { Module } from "@/lib/content/types";

/**
 * MÓDULO 1 — Produto, Demanda e Fornecedores
 * ---------------------------------------------------------------
 * Comprar bem é o primeiro lucro: produto, demanda e fornecedor.
 * As aulas mantêm o id antigo (progresso e revisão dependem dele); só o código mudou.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo1: Module = {
  id: "m1",
  number: 1,
  title: "Produto, Demanda e Fornecedores",
  subtitle: "Escolher o que vender, onde comprar e como negociar",
  icon: "briefcase",
  // Liberado de graça até a cobrança do Pro existir (Sprint 4).
  premium: false,
  comingSoon: "Mais 3 aulas e o Chefão Primeira Compra chegam em breve",
  lessons: [
    /* ---------------------------- 1.1 (aula 2-5) ---------------------------- */
    {
      id: "2-5",
      code: "1.1",
      title: "Negociando com Fornecedor",
      subtitle: "Comprar melhor é lucrar sem vender mais",
      icon: "briefcase",
      art: "/images/trilha-2-5.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "Cada real economizado na compra vira lucro direto, e prazo de pagamento vale tanto quanto desconto.",
      cards: [
        {
          id: "c-2-5-1",
          type: "chat_pill",
          icon: "briefcase",
          badge: "Compra Inteligente",
          title: "O lucro começa na compra",
          message:
            "Cada **R$ 1 de desconto** no fornecedor é **R$ 1 a mais de lucro**, sem precisar de mais nenhuma venda. E pagar em 30 dias pode valer tanto quanto um desconto: você vende antes de pagar.",
          highlight: "Negocie com dados: **volume, frequência de compra e prazo** de pagamento.",
          image: "/images/pill-fornecedor.webp",
          visual: {
            kind: "compare",
            items: [
              { label: "Antes", formula: "custo R$ 30", value: "22,5%", tone: "neutral", icon: "tag" },
              { label: "Depois", formula: "custo R$ 27 (−10%)", value: "26,8%", tone: "success", icon: "piggy" },
            ],
            footer: "Margem de uma garrafa vendida a R$ 69,90",
          },
        },
        {
          id: "c-2-5-2",
          type: "multiple_choice",
          icon: "handshake",
          question: "Qual argumento dá mais força na hora de pedir desconto ao fornecedor?",
          options: [
            { id: "b", text: "Dizer que o concorrente dele é mais barato, sem provar" },
            { id: "c", text: "Pedir desconto sem explicar nada" },
            { id: "d", text: "Ameaçar parar de comprar se ele não baixar o preço" },
            { id: "a", text: "Mostrar que você compra todo mês e quer aumentar o volume" },
          ],
          correctId: "a",
          explanation: {
            correct: "Isso! Fornecedor dá desconto para quem traz previsibilidade. Histórico de compra é o seu melhor argumento.",
            wrong: "Blefe e pedido seco não convencem. Mostre que você é um cliente frequente e que vai comprar mais.",
          },
        },
        {
          id: "c-2-5-3",
          type: "margin_challenge",
          icon: "sliders",
          question: "Com o desconto, a garrafa passou a custar R$ 27. Ache um preço com pelo menos 20% de margem sem passar o rival.",
          product: { name: "Garrafa Térmica", art: "bottle" },
          params: { productCost: 27, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
          targetMarginPct: 20,
          competitorPrice: 69.9,
          mode: { kind: "slider", min: 50, max: 80, step: 0.5, start: 55 },
          explanation: {
            correct: "Mandou bem! Com o custo menor, dá para ficar abaixo do rival e ainda ter 20% de margem.",
            wrong: "Com custo de R$ 27, a margem de 20% começa por volta de R$ 61,50. Fique entre isso e os R$ 69,90 do rival.",
          },
        },
        {
          id: "c-2-5-4",
          type: "visual_battle",
          icon: "scale",
          question: "Duas propostas para a sua loja, que vende 100 garrafas por mês. Qual é melhor?",
          a: {
            label: "Fornecedor A",
            reveal: "R$ 25 mil parados em estoque de uma vez",
            visual: {
              kind: "chat",
              header: "Proposta",
              messages: [{ from: "customer", text: "R$ 25 a unidade. Pedido mínimo de 1.000 peças, pagamento à vista." }],
            },
          },
          b: {
            label: "Fornecedor B",
            reveal: "Caixa respira: você vende antes de pagar",
            visual: {
              kind: "chat",
              header: "Proposta",
              messages: [{ from: "customer", text: "R$ 27 a unidade. Pedido mínimo de 100 peças, pagamento em 30 dias." }],
            },
          },
          correct: "b",
          explanation: {
            correct: "Visão de dono! R$ 2 a mais por peça, mas sem travar R$ 25 mil num estoque de 10 meses. Caixa é oxigênio.",
            wrong: "O preço menor exige R$ 25 mil à vista em 10 meses de estoque. Com prazo de 30 dias, você vende antes de pagar.",
          },
        },
        {
          id: "c-2-5-5",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "Monte a ordem de uma boa negociação com fornecedor:",
          steps: [
            { id: "f1", text: "Pesquisar o preço de pelo menos 3 fornecedores", icon: "search" },
            { id: "f2", text: "Calcular o custo máximo que cabe na sua margem", icon: "calculator" },
            { id: "f3", text: "Propor volume ou frequência em troca de desconto", icon: "handshake" },
            { id: "f4", text: "Registrar o acordo por escrito: preço, prazo e frete", icon: "fileCheck" },
          ],
          explanation: {
            correct: "Perfeito! Pesquisa, conta, proposta e tudo por escrito. Assim ninguém esquece o combinado.",
            wrong: "Primeiro pesquise e faça a conta; só depois proponha. E nunca feche sem registrar preço, prazo e frete.",
          },
        },
      ],
    },
  ],
};
