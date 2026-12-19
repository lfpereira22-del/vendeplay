import type { Module } from "@/lib/content/types";
import { desafioEscala1 } from "./desafios";

/**
 * MÓDULO 4 — Dominando os Canais
 * ---------------------------------------------------------------
 * Vender em vários canais sem bagunçar estoque nem margem. Desafio Escala 1.
 * As aulas mantêm o id antigo (progresso e revisão dependem dele); só o código mudou.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo4: Module = {
  id: "m4",
  number: 4,
  title: "Dominando os Canais",
  subtitle: "Mercado Livre, Shopee, TikTok Shop e loja própria",
  icon: "globe",
  // Liberado de graça até a cobrança do Pro existir (Sprint 4).
  premium: false,
  comingSoon: "Mais 3 aulas e o Chefão Lançamento Multicanal chegam em breve",
  lessons: [
    /* ---------------------------- 4.1 (aula 3-4) ---------------------------- */
    {
      id: "3-4",
      code: "4.1",
      title: "Vários Canais, Um Estoque",
      subtitle: "ERP, SKU padrão e preço por canal",
      icon: "layers",
      art: "/images/trilha-3-4.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "Mais canais são mais vitrines para o mesmo estoque: integre tudo num ERP, use o mesmo SKU e dê a cada canal o preço que cabe nas taxas dele.",
      cards: [
        {
          id: "c-3-4-1",
          type: "chat_pill",
          icon: "layers",
          badge: "Papo Reto",
          title: "Vários balcões, um estoque só",
          message:
            "Vender no **Mercado Livre, na Shopee e na loja própria** multiplica as vitrines, mas o estoque continua sendo um só. Sem integração, você vende a **mesma unidade duas vezes**.",
          highlight: "Um **ERP** (ou hub de integração) liga os canais: vendeu num, o estoque baixa em todos.",
          image: "/images/pill-multicanal.webp",
          visual: { kind: "stat", icon: "layers", tone: "primary", value: "1 estoque", label: "para 3 canais: vendeu num, baixa em todos na hora" },
        },
        {
          id: "c-3-4-2",
          type: "multiple_choice",
          icon: "alert",
          question: "Sobrou 1 unidade e ela vendeu no Mercado Livre e na Shopee no mesmo minuto. Sem ERP, o que acontece?",
          options: [
            { id: "b", text: "O marketplace resolve sozinho" },
            { id: "d", text: "O segundo pedido fica esperando até você repor o estoque" },
            { id: "c", text: "Os dois clientes recebem normalmente" },
            { id: "a", text: "Um dos pedidos vira cancelamento e derruba a sua reputação" },
          ],
          correctId: "a",
          explanation: {
            correct: "Exato. Um cliente fica sem produto e a sua nota leva um cancelamento. O ERP baixa o estoque em todos os canais na hora.",
            wrong: "Ninguém resolve por você: um dos pedidos vai ser cancelado e a culpa cai na sua reputação. Integrar o estoque evita isso.",
          },
        },
        {
          id: "c-3-4-3",
          type: "multiple_choice",
          icon: "barcode",
          question: "Por que usar o mesmo SKU para o mesmo produto em todos os canais?",
          options: [
            { id: "c", text: "Não importa, cada canal pode ter um código diferente" },
            { id: "a", text: "Pro ERP saber que é o mesmo item e baixar o estoque certo" },
            { id: "b", text: "Porque o marketplace exige SKU igual ao do concorrente" },
            { id: "d", text: "Pra aparecer mais alto na busca dos marketplaces" },
          ],
          correctId: "a",
          explanation: {
            correct: "Isso! O SKU é o “RG” do produto. Com o mesmo código em todo lugar, o ERP soma vendas e baixa o estoque certinho.",
            wrong: "O SKU é seu, não do concorrente. Usar o mesmo código em todos os canais é o que deixa o ERP juntar o estoque.",
          },
        },
        {
          id: "c-3-4-4",
          type: "margin_challenge",
          icon: "sliders",
          question:
            "Na loja própria não tem comissão de marketplace, mas tem: pagamento 5%, tráfego pago 12%, imposto 6% e R$ 20 de frete grátis. A garrafa custa R$ 28 + R$ 2 de embalagem. Ache um preço com 15% de margem sem passar da concorrente:",
          product: { name: "Garrafa Térmica Inox", art: "bottle", image: "/images/produto-garrafa.webp" },
          params: { productCost: 28, commissionPct: 5, fixedFee: 0, taxPct: 6, shipping: 20, packaging: 2, adsPct: 12 },
          targetMarginPct: 15,
          competitorPrice: 89.9,
          mode: { kind: "slider", min: 60, max: 110, step: 1, start: 70 },
          explanation: {
            correct: "Mandou bem! Entre R$ 81 e R$ 89 você paga tráfego, frete e pagamento e ainda fica com 15% ou mais.",
            wrong: "Loja própria não é “sem taxa”: tráfego pago e frete pesam. A margem de 15% começa em R$ 81, e acima de R$ 89,90 você passa da concorrente.",
          },
        },
        {
          id: "c-3-4-5",
          type: "multiple_choice",
          icon: "tag",
          question: "O preço do mesmo produto precisa ser igual em todos os canais?",
          options: [
            { id: "a", text: "Sim, sempre o mesmo preço em todo lugar" },
            { id: "c", text: "Não: o mais barato possível em todos, pra vender mais" },
            { id: "d", text: "Não: na loja própria sempre mais barato, porque lá não tem custo nenhum" },
            { id: "b", text: "Não necessariamente: cada canal tem taxas diferentes, e o preço acompanha o custo de cada um" },
          ],
          correctId: "b",
          explanation: {
            correct: "Visão de gestor! Comissão, frete e anúncio mudam de canal pra canal. O preço certo é o que garante a sua margem em cada um.",
            wrong: "Cada canal cobra diferente. Preço igual pode dar lucro num e prejuízo no outro, e o mais barato possível só queima margem.",
          },
        },
      ],
    },

    desafioEscala1,
  ],
};
