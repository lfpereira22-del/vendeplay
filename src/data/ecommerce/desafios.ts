import type { Lesson } from "@/lib/content/types";

/**
 * DESAFIOS DE ESCALA — bônus no fim de cada módulo
 * ---------------------------------------------------------------
 * Contas mais completas (anúncio, frete, devolução, caixa) e uma dica
 * "Para escalar" em cada resposta (`explanation.tip`). Abrem direto para
 * quem já vende todo mês; para os outros, depois do Chefão do módulo.
 * Valores de taxas são EXEMPLOS didáticos.
 */

export const desafioModulo1: Lesson = {
  id: "1-desafio",
  code: "Desafio",
  title: "De 10 para 100 Pedidos",
  subtitle: "Anúncio, frete grátis, devolução e caixa na mesma conta",
  icon: "flame",
  art: "/images/trilha-1-desafio.webp",
  kind: "challenge",
  xpReward: 120,
  estimatedMinutes: 6,
  reward: {
    medal: {
      id: "d1-escala-nivel-1",
      name: "Escala Nível 1",
      image: "/images/medalha-escala-1.webp",
      description: "Venceu o Desafio de Escala do Módulo 1",
      icon: "flame",
    },
  },
  summary: "Escalar é repetir o que dá lucro: margem com tudo dentro, devolução sob controle, anúncio dentro da margem e caixa pro estoque.",
  cards: [
    {
      id: "c-1d-1",
      type: "chat_pill",
      icon: "flame",
      badge: "Desafio de Escala",
      title: "Agora é com número de quem já vende",
      message:
        "Esse desafio é pra quem já vende todo mês. As contas juntam **anúncio, frete, devolução e caixa** ao mesmo tempo, e cada resposta traz uma **dica pra escalar** sem perder margem.",
      highlight: "**Prêmio:** +120 XP + Medalha “Escala Nível 1”",
      cta: "Bora!",
    },
    {
      id: "c-1d-2",
      type: "margin_challenge",
      icon: "sliders",
      question:
        "Garrafa térmica: custo R$ 32 + R$ 2 de embalagem. Acima de R$ 79 você banca R$ 18 de frete grátis. Comissão 16%, imposto 6% e 8% de anúncio (ACOS). O líder vende a R$ 99,90. Ache um preço com pelo menos 15% de margem sem passar dele:",
      product: { name: "Garrafa Térmica Inox", art: "bottle", image: "/images/produto-garrafa.webp" },
      params: { productCost: 32, commissionPct: 16, fixedFee: 0, taxPct: 6, shipping: 18, packaging: 2, adsPct: 8 },
      targetMarginPct: 15,
      competitorPrice: 99.9,
      mode: { kind: "slider", min: 70, max: 130, step: 1, start: 85 },
      explanation: {
        correct: "Precisão de vendedor grande! Entre R$ 95 e R$ 99 você paga frete, anúncio e taxas e ainda fica com 15% ou mais.",
        wrong: "Abaixo de R$ 95 o frete grátis e o anúncio engolem a margem. Acima de R$ 99,90 você fica mais caro que o líder. A faixa boa é de R$ 95 a R$ 99.",
        tip: "Frete grátis é custo por pedido. Um kit com 2 unidades paga o frete uma vez só e a margem sobe. Teste o kit antes de baixar o preço.",
      },
    },
    {
      id: "c-1d-3",
      type: "multiple_choice",
      icon: "alert",
      question:
        "Você vende 100 fones por mês e lucra R$ 12 em cada. 8% dos pedidos voltam, e cada devolução custa R$ 25 (frete de volta e embalagem perdida). Quanto as devoluções custam por mês?",
      options: [
        { id: "a", text: "R$ 96" },
        { id: "b", text: "R$ 200" },
        { id: "c", text: "R$ 250" },
        { id: "d", text: "R$ 1.200" },
      ],
      correctId: "b",
      explanation: {
        correct: "Na mosca! 8 devoluções × R$ 25 = R$ 200 por mês, quase 17% do lucro de R$ 1.200.",
        wrong: "8% de 100 pedidos são 8 devoluções. 8 × R$ 25 = R$ 200 por mês, quase 17% do lucro de R$ 1.200.",
        tip: "Descubra o motivo nº 1 das devoluções (tamanho, expectativa, avaria) e resolva no anúncio e na embalagem. Cortar a devolução de 8% para 4% vale mais que vender 10% a mais.",
      },
    },
    {
      id: "c-1d-4",
      type: "multiple_choice",
      icon: "megaphone",
      question: "Sua margem antes do anúncio é de 20%. Você tem 3 campanhas: A com ACOS de 8%, B com 15% e C com 26%. Como escalar o investimento?",
      options: [
        { id: "a", text: "Dobrar o orçamento das três por igual" },
        { id: "b", text: "Aumentar a A aos poucos, ajustar a B e pausar ou corrigir a C, que passa da margem" },
        { id: "c", text: "Desligar todas e ficar só no orgânico" },
      ],
      correctId: "b",
      explanation: {
        correct: "Visão de gestor! A C gasta mais do que a margem aguenta: cada venda por ela dá prejuízo. A A tem folga pra crescer.",
        wrong: "Com 20% de margem, ACOS acima de 20% é prejuízo. A C (26%) precisa parar ou ser corrigida, e a A (8%) é onde vale colocar mais dinheiro.",
        tip: "Separe as campanhas por produto e reveja toda semana: escale quem tem ACOS bem abaixo da margem e corte quem passa dela.",
      },
    },
    {
      id: "c-1d-5",
      type: "order_steps",
      icon: "listOrdered",
      instruction: "Monte o plano pra sair de 10 para 100 pedidos por mês sem quebrar:",
      steps: [
        { id: "s1", text: "Calcular a margem real de cada produto (com frete, anúncio e devolução)", icon: "calculator" },
        { id: "s2", text: "Escolher os poucos produtos que dão mais lucro", icon: "star" },
        { id: "s3", text: "Garantir estoque e um fornecedor reserva pra eles", icon: "boxes" },
        { id: "s4", text: "Aumentar o anúncio aos poucos, de olho no ACOS", icon: "megaphone" },
        { id: "s5", text: "Padronizar embalagem e envio pra aguentar o volume", icon: "packageCheck" },
      ],
      explanation: {
        correct: "Plano de quem cresce sem quebrar! Primeiro os números, depois o foco, o estoque, o anúncio e a operação.",
        wrong: "A ordem importa: sem saber a margem você escala prejuízo, e sem estoque o anúncio vende o que você não tem.",
        tip: "Cresça uns 20% a 30% por mês e ajuste antes de acelerar de novo. Escalar é repetir o que dá lucro, não vender de tudo.",
      },
    },
    {
      id: "c-1d-6",
      type: "multiple_choice",
      icon: "wallet",
      question: "Suas vendas dobraram, mas o marketplace só libera o dinheiro uns 30 dias depois da entrega. O que costuma travar primeiro?",
      options: [
        { id: "a", text: "O caixa: você paga o estoque antes de receber as vendas" },
        { id: "b", text: "Nada, vender mais sempre resolve o caixa" },
        { id: "c", text: "A reputação, porque vendeu demais" },
      ],
      correctId: "a",
      explanation: {
        correct: "Exato! É o capital de giro: quanto mais você vende, mais dinheiro fica preso entre comprar o estoque e receber o repasse.",
        wrong: "Vender mais aumenta o dinheiro “preso”: você paga o fornecedor hoje e só recebe do marketplace semanas depois. Isso é capital de giro.",
        tip: "Antes de dobrar, calcule quanto dinheiro fica preso no ciclo (estoque + prazo do repasse). Negocie prazo com o fornecedor e só antecipe recebíveis sabendo quanto custa.",
      },
    },
  ],
};

export const desafioModulo2: Lesson = {
  id: "2-desafio",
  code: "Desafio",
  title: "Operação de Gente Grande",
  subtitle: "Estoque, campanha, fornecedor e novos canais",
  icon: "flame",
  art: "/images/trilha-2-desafio.webp",
  kind: "challenge",
  xpReward: 150,
  estimatedMinutes: 6,
  reward: {
    medal: {
      id: "d2-escala-nivel-2",
      name: "Escala Nível 2",
      image: "/images/medalha-escala-2.webp",
      description: "Venceu o Desafio de Escala do Módulo 2",
      icon: "rocket",
    },
  },
  summary: "Operação grande é estoque dos campeões em dia, oferta que cabe na margem, fornecedor alinhado ao repasse e cada canal com o seu preço.",
  cards: [
    {
      id: "c-2d-1",
      type: "chat_pill",
      icon: "flame",
      badge: "Desafio de Escala",
      title: "Hora de pensar como operação",
      message:
        "Agora o jogo é de quem já tem volume: **estoque dos campeões, campanha, fornecedor e novos canais**. Cada resposta vem com uma dica pra escalar com o pé no chão.",
      highlight: "**Prêmio:** +150 XP + Medalha “Escala Nível 2”",
      cta: "Bora!",
    },
    {
      id: "c-2d-2",
      type: "multiple_choice",
      icon: "boxes",
      question:
        "Seu produto campeão vende 10 unidades por dia, você tem 90 em estoque e o fornecedor leva 15 dias pra entregar. O que fazer hoje?",
      options: [
        { id: "a", text: "Esperar acabar pra pedir mais, assim não sobra estoque" },
        { id: "b", text: "Fazer o pedido de reposição hoje e, se precisar, segurar um pouco as vendas pra não zerar" },
        { id: "c", text: "Dobrar o anúncio desse produto" },
      ],
      correctId: "b",
      explanation: {
        correct: "Visão de operação! 90 unidades duram 9 dias e a reposição leva 15. Se não pedir hoje, o campeão zera por quase uma semana.",
        wrong: "90 ÷ 10 por dia = 9 dias de estoque, e a reposição leva 15 dias. Esperar acabar deixa o campeão fora do ar e derruba o ranking dele.",
        tip: "Calcule o ponto de pedido: vendas por dia × prazo do fornecedor + uma margem de segurança. O produto campeão nunca pode zerar.",
      },
    },
    {
      id: "c-2d-3",
      type: "margin_challenge",
      icon: "gift",
      question:
        "Campanha de fim de ano: o marketplace quer preço agressivo. A caneca custa R$ 12; comissão 14%, imposto 6%, anúncio 10% (ACOS) e R$ 6 de taxa fixa por pedido. Meta: 15% de margem. Qual oferta entra na campanha sem quebrar?",
      product: { name: "Caneca de Cerâmica", art: "mug", image: "/images/produto-caneca.webp", kitImage: "/images/produto-caneca-kit3.webp" },
      params: { productCost: 12, commissionPct: 14, fixedFee: 6, taxPct: 6, shipping: 0, adsPct: 10 },
      targetMarginPct: 15,
      mode: {
        kind: "choice",
        options: [
          { price: 29.9, label: "1 caneca", units: 1 },
          { price: 79.9, label: "Kit com 3", units: 3 },
          { price: 59.9, label: "Kit com 3 e 25% off", units: 3 },
        ],
      },
      explanation: {
        correct: "Jogada de mestre! O kit sai a R$ 26,63 por caneca, mais barato que a avulsa, e ainda deixa 17% de margem porque a taxa fixa é paga uma vez só.",
        wrong: "A avulsa deixa menos de 10% e o kit com 25% off dá prejuízo. O kit de 3 a R$ 79,90 equilibra: preço menor por unidade e 17% de margem.",
        tip: "Em campanha, brigue pelo preço por unidade, não pelo preço do anúncio. Kits deixam você aparecer barato sem queimar margem.",
      },
    },
    {
      id: "c-2d-4",
      type: "multiple_choice",
      icon: "handshake",
      question: "Você vai fazer um pedido de R$ 20 mil no fornecedor e o marketplace te paga uns 30 dias depois da venda. Qual condição protege mais seu caixa?",
      options: [
        { id: "a", text: "Pagar tudo à vista pra ganhar 3% de desconto, mesmo zerando o caixa" },
        { id: "b", text: "Pagar uma parte na entrega e parcelar o resto em 30 e 60 dias" },
        { id: "c", text: "Comprar o dobro pra garantir o ano inteiro" },
      ],
      correctId: "b",
      explanation: {
        correct: "Caixa protegido! Com o resto em 30 e 60 dias, as próprias vendas pagam o estoque.",
        wrong: "Zerar o caixa por 3% de desconto te deixa sem fôlego pra repor ou pra um imprevisto. Parcelar alinhado ao repasse deixa as vendas pagarem o estoque.",
        tip: "O prazo pra pagar o fornecedor deve ser igual ou maior que o prazo em que o marketplace te paga. Assim você cresce sem precisar de empréstimo.",
      },
    },
    {
      id: "c-2d-5",
      type: "multiple_choice",
      icon: "messages",
      question: "Com 300 pedidos por mês, as perguntas no chat triplicaram e a nota da loja começou a cair. Qual é a melhor jogada?",
      options: [
        { id: "a", text: "Responder só no fim do dia, quando der tempo" },
        { id: "b", text: "Listar as 10 dúvidas mais comuns, criar respostas prontas e colocar essas respostas nas fotos e na descrição" },
        { id: "c", text: "Desativar as perguntas do anúncio" },
      ],
      correctId: "b",
      explanation: {
        correct: "Escala com qualidade! Resposta pronta agiliza o chat, e levar a resposta pro anúncio corta a dúvida antes dela chegar.",
        wrong: "Demorar a responder derruba a venda e a nota. O caminho é padronizar as respostas e levar as dúvidas comuns pro próprio anúncio.",
        tip: "Cada pergunta repetida é uma falha do anúncio. Resolver no anúncio corta perguntas, aumenta a conversão e libera seu tempo.",
      },
    },
    {
      id: "c-2d-6",
      type: "order_steps",
      icon: "listOrdered",
      instruction: "Seu campeão vende bem num marketplace. Monte o plano pra levá-lo a um novo canal:",
      steps: [
        { id: "s1", text: "Estudar as taxas e regras do novo canal", icon: "search" },
        { id: "s2", text: "Calcular o preço com as taxas de lá", icon: "calculator" },
        { id: "s3", text: "Integrar o estoque pra não vender o que não tem", icon: "boxes" },
        { id: "s4", text: "Lançar só com os produtos campeões", icon: "star" },
        { id: "s5", text: "Medir por 30 dias antes de levar o resto do catálogo", icon: "chart" },
      ],
      explanation: {
        correct: "Expansão de gente grande! Regras, preço certo, estoque integrado, lançamento enxuto e decisão com números.",
        wrong: "Primeiro entenda as regras e as taxas, depois calcule o preço, integre o estoque, lance com os campeões e só expanda depois de medir.",
        tip: "Cada canal tem a sua taxa: nunca copie o mesmo preço em todos. Use um sistema que integra o estoque (ERP ou hub) antes de abrir o segundo canal.",
      },
    },
  ],
};
