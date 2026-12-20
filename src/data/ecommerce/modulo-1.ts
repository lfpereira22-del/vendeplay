import type { Lesson, Module } from "@/lib/content/types";
import { fromV2Module } from "@/lib/content/v2";
import { MODULE_1 } from "./v2/modulo-1";

/**
 * MÓDULO 1 — Produto, Demanda e Fornecedores (Beta 2.0 · Sprint 3B)
 * ---------------------------------------------------------------
 * Aulas 1.1, 1.2, 1.3, 1.5 e o Chefão "Primeira Compra sem Enrosco" estão em
 * ./v2/modulo-1.ts (formato 2.0). A aula 1.4 é a antiga 2.5 "Negociando com
 * Fornecedor": continua com o id "2-5" para o progresso de quem já jogou valer.
 * Valores de taxas são EXEMPLOS didáticos.
 */
const aulaNegociandoComFornecedor: Lesson = {
  id: "2-5",
  code: "1.4",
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
      skill: "gestao",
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
      skill: "precificacao",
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
      skill: "precificacao",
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
      skill: "gestao",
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
};

const base = fromV2Module(MODULE_1, {
  number: 1,
  icon: "briefcase",
  cover: "/images/capa-m1.webp",
  lessons: {
    "lesson-1-1": { id: "m1-1", subtitle: "Os 4 testes e a procura de verdade", icon: "box", art: "/images/trilha-m1-1.webp" },
    "lesson-1-2": { id: "m1-2", subtitle: "As brechas nas avaliações do líder", icon: "search", art: "/images/trilha-m1-2.webp" },
    "lesson-1-3": { id: "m1-3", subtitle: "Onde comprar e como fugir de golpe", icon: "handshake", art: "/images/trilha-m1-3.webp" },
    "lesson-1-5": { id: "m1-5", subtitle: "Teste com pouco e guarde reserva", icon: "boxes", art: "/images/trilha-m1-5.webp" },
    "boss-1": {
      id: "m1-boss",
      subtitle: "Monte o primeiro estoque sem arriscar o caixa",
      icon: "bag",
      art: "/images/trilha-m1-boss.webp",
      medal: {
        id: "m1-compra-certeira",
        name: "Compra Certeira",
        image: "/images/medalha-compra-certeira.webp",
        description: "Venceu o Chefão do Módulo 1: produto certo, concorrente estudado, fornecedor confiável e margem validada",
        icon: "bag",
      },
    },
  },
});

/** Ordem: 1.1, 1.2, 1.3, 1.4 (antiga 2.5), 1.5 e o Chefão. */
export const modulo1: Module = {
  ...base,
  lessons: [...base.lessons.slice(0, 3), aulaNegociandoComFornecedor, ...base.lessons.slice(3)],
};
