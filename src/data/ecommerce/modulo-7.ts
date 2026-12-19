import type { Module } from "@/lib/content/types";
import { desafioEscala2 } from "./desafios";

/**
 * MÓDULO 7 — Devoluções, CDC e Fidelização
 * ---------------------------------------------------------------
 * Recompra, devolução e direitos do consumidor. Desafio Escala 2.
 * As aulas mantêm o id antigo (progresso e revisão dependem dele); só o código mudou.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo7: Module = {
  id: "m7",
  number: 7,
  title: "Devoluções, CDC e Fidelização",
  subtitle: "Pós-venda que traz o cliente de volta",
  icon: "heart",
  // Liberado de graça até a cobrança do Pro existir (Sprint 4).
  premium: false,
  comingSoon: "Mais 3 aulas e o Chefão Cliente Fiel chegam em breve",
  lessons: [
    /* ---------------------------- 7.1 (aula 3-2) ---------------------------- */
    {
      id: "3-2",
      code: "7.1",
      title: "Cliente que Volta",
      subtitle: "Recompra: o lucro que não paga anúncio",
      icon: "heart",
      art: "/images/trilha-3-2.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "Cliente novo custa anúncio; cliente que volta dá lucro. Experiência caprichada + cupom certo = recompra.",
      cards: [
        {
          id: "c-3-2-1",
          type: "chat_pill",
          icon: "heart",
          badge: "Visão de Dono",
          title: "Cliente novo custa caro. Cliente que volta dá lucro.",
          message:
            "Pra conquistar um cliente novo você paga **anúncio, desconto e comissão**. Quem já comprou e gostou volta **sem custo de anúncio**. Lojas que duram vivem de recompra.",
          highlight: "**LTV** é quanto um cliente deixa de lucro com você ao longo do tempo, não só na primeira compra.",
          image: "/images/pill-recompra.webp",
          visual: { kind: "stat", icon: "megaphone", tone: "success", value: "R$ 0", label: "de anúncio pra vender de novo a quem já é seu cliente" },
        },
        {
          id: "c-3-2-2",
          type: "multiple_choice",
          icon: "calculator",
          question: "A Ana compra uma garrafa a cada 4 meses e cada compra te dá R$ 15 de lucro. Em 2 anos, quanto ela deixa de lucro?",
          options: [
            { id: "a", text: "R$ 15" },
            { id: "b", text: "R$ 60" },
            { id: "c", text: "R$ 90" },
            { id: "d", text: "R$ 360" },
          ],
          correctId: "c",
          explanation: {
            correct: "Na mosca! 24 meses ÷ 4 = 6 compras × R$ 15 = R$ 90. É por isso que vale cuidar da Ana muito além da primeira venda.",
            wrong: "Em 24 meses ela compra 6 vezes (uma a cada 4 meses). 6 × R$ 15 = R$ 90 de lucro: esse é o LTV dela.",
          },
        },
        {
          id: "c-3-2-3",
          type: "visual_battle",
          icon: "gift",
          question: "Qual caixa tem mais chance de trazer o cliente de volta?",
          a: {
            label: "Caixa A",
            reveal: "Produto solto, sem um “obrigado”",
            visual: { kind: "box", fit: "oversized", dims: "30 × 20 × 15 cm", label: "Produto solto, sem nada", protectedItem: false },
          },
          b: {
            label: "Caixa B",
            reveal: "Protegido + cartão de obrigado + cupom da próxima compra",
            visual: { kind: "box", fit: "tight", dims: "20 × 12 × 12 cm", label: "Protegido, com cartão e cupom", protectedItem: true },
          },
          correct: "b",
          explanation: {
            correct: "Isso! Chegar inteiro é o mínimo. O cartãozinho e o cupom transformam a entrega numa lembrança, e lembrança vira recompra.",
            wrong: "Produto solto chega batido e sem nenhum motivo pra voltar. Proteção + cartão de obrigado + cupom é a receita da recompra.",
          },
        },
        {
          id: "c-3-2-4",
          type: "margin_challenge",
          icon: "badgePercent",
          question:
            "A Ana voltou! A garrafa sai a R$ 89,90: custo R$ 28 + R$ 2 de embalagem, comissão 16%, imposto 6% e R$ 18 de frete grátis. Na recompra ela veio pelo cupom, sem anúncio. Arraste até o preço com cupom que ainda mantém 15% de margem:",
          product: { name: "Garrafa Térmica Inox", art: "bottle", image: "/images/produto-garrafa.webp" },
          params: { productCost: 28, commissionPct: 16, fixedFee: 0, taxPct: 6, shipping: 18, packaging: 2 },
          targetMarginPct: 15,
          competitorPrice: 89.9,
          competitorLabel: "Preço cheio",
          mode: { kind: "slider", min: 60, max: 95, step: 0.5, start: 67.5 },
          explanation: {
            correct:
              "Visão de dono! Até uns R$ 76,50 (cupom de cerca de 15%) você mantém 15% de margem, porque na recompra não paga anúncio. Na primeira venda, com 10% de anúncio, a margem a preço cheio era só 14,6%.",
            wrong:
              "Desconto demais: abaixo de uns R$ 76,50 a margem cai para menos de 15%. Como na recompra não tem anúncio, dá para dar cupom de até uns 15% com folga.",
          },
        },
        {
          id: "c-3-2-5",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "Monte o pós-venda que faz o cliente voltar:",
          steps: [
            { id: "p1", text: "Avisar que o pedido foi enviado, com o rastreio", icon: "truck" },
            { id: "p2", text: "Entregar bem embalado, com cartão de obrigado e cupom", icon: "gift" },
            { id: "p3", text: "Perguntar se chegou tudo certo", icon: "message" },
            { id: "p4", text: "Convidar pra avaliar o produto", icon: "star" },
          ],
          explanation: {
            correct: "Perfeito! Cada mensagem tem um motivo e chega na hora certa. Só use as mensagens que o marketplace permite.",
            wrong: "Primeiro o rastreio, depois a entrega caprichada, a conferência e só então o convite pra avaliar, quando o cliente já está feliz.",
          },
        },
      ],
    },

    desafioEscala2,
  ],
};
