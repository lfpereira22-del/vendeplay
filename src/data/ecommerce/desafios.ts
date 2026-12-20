import type { Lesson } from "@/lib/content/types";

/**
 * DESAFIOS DE ESCALA — bônus (Escala 1 no Módulo 4, Escala 2 no 7, Escala 3 no 9)
 * ---------------------------------------------------------------
 * Contas mais completas (anúncio, frete, devolução, caixa) e uma dica
 * "Para escalar" em cada resposta (`explanation.tip`). Abrem direto para
 * quem já vende todo mês; para os outros, depois das outras aulas do módulo.
 * Valores de taxas são EXEMPLOS didáticos.
 */

export const desafioEscala1: Lesson = {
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
      description: "Venceu o Desafio Escala 1: de 10 para 100 pedidos sem quebrar a margem",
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
      skill: "precificacao",
      icon: "sliders",
      question:
        "Garrafa térmica: custo R$ 32 + R$ 2 de embalagem. Nessa faixa de preço o frete grátis é por sua conta: R$ 18 por pedido. Comissão 16%, imposto 6% e 8% de anúncio (ACOS). O líder vende a R$ 99,90. Ache um preço com pelo menos 15% de margem sem passar dele:",
      product: { name: "Garrafa Térmica Inox", art: "bottle", image: "/images/produto-garrafa.webp" },
      params: { productCost: 32, commissionPct: 16, fixedFee: 0, taxPct: 6, shipping: 18, packaging: 2, adsPct: 8 },
      targetMarginPct: 15,
      competitorPrice: 99.9,
      mode: { kind: "slider", min: 70, max: 130, step: 1, start: 85 },
      explanation: {
        correct: "Precisão de vendedor grande! Entre R$ 95 e R$ 99 você paga frete, anúncio e taxas e ainda fica com 15% ou mais.",
        wrong:
          "Abaixo de R$ 95 o frete grátis e o anúncio engolem a margem. Acima de R$ 99,90 você fica mais caro que o líder. A faixa boa é de R$ 95 a R$ 99.",
        tip: "Frete grátis é custo por pedido. Um kit com 2 unidades paga o frete uma vez só e a margem sobe. Teste o kit antes de baixar o preço.",
      },
    },
    {
      id: "c-1d-3",
      type: "multiple_choice",
      skill: "logistica",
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
      skill: "ads",
      icon: "megaphone",
      question: "Sua margem antes do anúncio é de 20%. Você tem 3 campanhas: A com ACOS de 8%, B com 15% e C com 26%. Como escalar o investimento?",
      options: [
        { id: "a", text: "Dobrar o orçamento das três por igual" },
        { id: "d", text: "Pausar a A: ela gasta pouco, então deve estar vendendo pouco" },
        { id: "c", text: "Desligar todas e ficar só no orgânico" },
        { id: "b", text: "Aumentar a A aos poucos, ajustar a B e pausar ou corrigir a C, que passa da margem" },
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
      skill: "gestao",
      icon: "listOrdered",
      instruction: "Monte o plano pra sair de 10 para 100 pedidos por mês sem quebrar:",
      steps: [
        { id: "s1", text: "Calcular a margem real de cada produto (com frete, anúncio e devolução)", icon: "calculator" },
        { id: "s2", text: "Escolher os poucos produtos que dão mais lucro", icon: "star" },
        { id: "s3", text: "Garantir estoque e um fornecedor reserva pra eles", icon: "boxes" },
        { id: "s5", text: "Padronizar embalagem e envio pra aguentar o volume", icon: "packageCheck" },
        { id: "s4", text: "Aumentar o anúncio aos poucos, de olho no ACOS", icon: "megaphone" },
      ],
      explanation: {
        correct: "Plano de quem cresce sem quebrar! Primeiro os números, depois o foco, o estoque e a operação, e só então o anúncio acelera.",
        wrong:
          "A ordem importa: sem saber a margem você escala prejuízo, sem estoque o anúncio vende o que você não tem, e sem envio padronizado o volume vira atraso.",
        tip: "Cresça uns 20% a 30% por mês e ajuste antes de acelerar de novo. Escalar é repetir o que dá lucro, não vender de tudo.",
      },
    },
    {
      id: "c-1d-7",
      type: "multiple_choice",
      skill: "logistica",
      icon: "timer",
      question:
        "Seu campeão vende 90 unidades por mês (3 por dia) e o fornecedor leva 10 dias para entregar. Com quantas unidades ainda no estoque você faz o próximo pedido?",
      options: [
        { id: "a", text: "Só quando acabar, para não deixar dinheiro parado" },
        { id: "b", text: "Com 10: uma unidade para cada dia de entrega" },
        { id: "c", text: "Com cerca de 40: 30 que vendem durante a entrega + 10 de segurança" },
        { id: "d", text: "Com 90: sempre um mês inteiro de folga antes de pedir" },
      ],
      correctId: "c",
      explanation: {
        correct:
          "Esse é o ponto de pedido! 3 por dia × 10 dias = 30 unidades vendidas enquanto o pedido chega, mais uma reserva para atraso ou pico de vendas.",
        wrong:
          "Nos 10 dias de entrega você vende 3 × 10 = 30 unidades. Pedir com cerca de 40 cobre a espera com 10 de segurança. Esperar acabar deixa o anúncio parado, e pedir com 90 prende dinheiro à toa.",
        tip: "Anote o ponto de pedido de cada campeão (venda por dia × prazo do fornecedor + segurança) e refaça a conta sempre que as vendas subirem: escalar muda esse número.",
      },
    },
  ],
};

export const desafioEscala2: Lesson = {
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
      description: "Venceu o Desafio Escala 2: a operação de 300 pedidos por mês",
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
      id: "c-2d-7",
      type: "xray",
      skill: "logistica",
      icon: "search",
      scenario: "dashboard",
      prompt: "Raio-X dos 300 pedidos por mês: sua operação perde tempo todo dia! Toque nos 3 gargalos que precisam ser resolvidos agora.",
      headerTitle: "Diagnóstico Operacional · 300 Pedidos/Mês",
      headerNote: "Encontre os 3 gargalos que travam a escala",
      requiredErrors: 3,
      zones: [
        {
          id: "g1",
          label: "Prateleira de estoque",
          value: "Produtos misturados, sem etiqueta de SKU: cada separação vira caça ao tesouro",
          isError: true,
          feedback: "Gargalo 1! Sem endereço e SKU na prateleira, cada pedido perde minutos e a troca de produto aumenta.",
        },
        {
          id: "g2",
          label: "Checklist na bancada",
          value: "Conferência de SKU e teste da sacudida em todos os envios",
          isError: false,
          feedback: "Processo maduro: continue assim!",
        },
        {
          id: "g3",
          label: "Expedição dos 10 pedidos por dia",
          value: "Imprime e embala 1 pedido toda vez que o celular apita",
          isError: true,
          feedback: "Gargalo 2! Interromper o dia 10 vezes mata a produtividade: mude para 2 lotes fixos de separação e embalagem.",
        },
        {
          id: "g4",
          label: "Canto das devoluções",
          value: "14 pacotes devolvidos acumulados há 3 semanas sem conferência",
          isError: true,
          feedback: "Gargalo 3! Dinheiro parado, prazo de contestação perdido e estoque vendável travado. Faça a triagem em até 24h!",
        },
        {
          id: "g5",
          label: "Termômetro da conta",
          value: "Verde-escuro, com 99% dos envios no prazo",
          isError: false,
          feedback: "Reputação blindada: ótimo alicerce para escalar!",
        },
      ],
      explanation: {
        correct: "Diagnóstico de gestor! Prateleira com SKU, expedição em lotes e devolução conferida liberam horas toda semana.",
        wrong: "Os gargalos eram a prateleira sem SKU, a expedição picada ao longo do dia e as devoluções paradas. O checklist e o termômetro estavam certos.",
        tip: "Anote quanto tempo cada tarefa leva numa semana normal. O que se repete todo dia e trava o resto é o primeiro a ganhar processo ou ajuda.",
      },
    },
    {
      id: "c-2d-3",
      type: "margin_challenge",
      skill: "precificacao",
      icon: "gift",
      question:
        "Campanha de fim de ano: o marketplace só aceita até R$ 27,90 por caneca. A caneca custa R$ 12; comissão 14%, imposto 6%, anúncio 10% (ACOS) e R$ 6 de taxa fixa por pedido. Meta: 15% de margem. Monte a oferta que entra na campanha sem quebrar:",
      product: { name: "Caneca de Cerâmica", art: "mug", image: "/images/produto-caneca.webp", kitImage: "/images/produto-caneca-kit3.webp" },
      params: { productCost: 12, commissionPct: 14, fixedFee: 6, taxPct: 6, shipping: 0, adsPct: 10 },
      targetMarginPct: 15,
      competitorPrice: 27.9,
      competitorLabel: "Teto da campanha",
      mode: {
        kind: "slider",
        min: 18,
        max: 35,
        step: 0.5,
        start: 24,
        offers: [
          { label: "1 caneca", units: 1 },
          { label: "Kit com 3", units: 3 },
        ],
      },
      explanation: {
        correct: "Jogada de mestre! No kit com 3 a taxa fixa é paga uma vez só: você aparece com preço de campanha por unidade e ainda guarda 15% ou mais.",
        wrong:
          "Avulsa, a caneca deixa menos de 6% no teto da campanha. No kit com 3, entre uns R$ 25,50 e R$ 27,90 por unidade (R$ 76,50 a R$ 83,70 o kit), a margem passa de 15%.",
        tip: "Em campanha, brigue pelo preço por unidade, não pelo preço do anúncio. Kits deixam você aparecer barato sem queimar margem.",
      },
    },
    {
      id: "c-2d-4",
      type: "multiple_choice",
      skill: "gestao",
      icon: "handshake",
      question:
        "Você vai fazer um pedido de R$ 20 mil no fornecedor e o marketplace te paga uns 30 dias depois da venda. Qual condição protege mais seu caixa?",
      options: [
        { id: "b", text: "Pagar uma parte na entrega e parcelar o resto em 30 e 60 dias" },
        { id: "a", text: "Pagar tudo à vista pra ganhar 3% de desconto, mesmo zerando o caixa" },
        { id: "d", text: "Pagar tudo em 30 dias, mesmo com o fornecedor cobrando 8% a mais" },
        { id: "c", text: "Comprar o dobro pra garantir o ano inteiro" },
      ],
      correctId: "b",
      explanation: {
        correct: "Caixa protegido! Com o resto em 30 e 60 dias, as próprias vendas pagam o estoque.",
        wrong:
          "Zerar o caixa por 3% de desconto te deixa sem fôlego pra repor ou pra um imprevisto. Parcelar alinhado ao repasse deixa as vendas pagarem o estoque.",
        tip: "O prazo pra pagar o fornecedor deve ser igual ou maior que o prazo em que o marketplace te paga. Assim você cresce sem precisar de empréstimo.",
      },
    },
    {
      id: "c-2d-5",
      type: "multiple_choice",
      skill: "atendimento",
      icon: "messages",
      question: "Com 300 pedidos por mês, as perguntas no chat triplicaram e a nota da loja começou a cair. Qual é a melhor jogada?",
      options: [
        { id: "a", text: "Responder só no fim do dia, quando der tempo" },
        { id: "c", text: "Desativar as perguntas do anúncio" },
        { id: "d", text: "Contratar mais gente para responder, sem mudar nada no anúncio" },
        { id: "b", text: "Listar as 10 dúvidas mais comuns, criar respostas prontas e colocar essas respostas nas fotos e na descrição" },
      ],
      correctId: "b",
      explanation: {
        correct: "Escala com qualidade! Resposta pronta agiliza o chat, e levar a resposta pro anúncio corta a dúvida antes dela chegar.",
        wrong: "Demorar a responder derruba a venda e a nota. O caminho é padronizar as respostas e levar as dúvidas comuns pro próprio anúncio.",
        tip: "Cada pergunta repetida é uma falha do anúncio. Resolver no anúncio corta perguntas, aumenta a conversão e libera seu tempo.",
      },
    },
    {
      id: "c-2d-8",
      type: "order_steps",
      skill: "gestao",
      icon: "listOrdered",
      instruction: "Monte o plano pra preparar a operação e sair de 300 para 600 pedidos por mês:",
      steps: [
        { id: "o1", text: "Medir a margem líquida e o LTV de cada campeão", icon: "chart" },
        { id: "o2", text: "Garantir prazo de 30/60 dias e um fornecedor reserva", icon: "handshake" },
        { id: "o3", text: "Padronizar lotes de expedição e a triagem de devoluções", icon: "packageCheck" },
        { id: "o4", text: "Mandar o campeão de giro diário para o Full", icon: "truck" },
        { id: "o5", text: "Acelerar os anúncios pagos só nos campeões no azul", icon: "megaphone" },
      ],
      explanation: {
        correct: "Operação de gente grande! Números, fornecedor, rotina, capacidade e só então o acelerador: assim a loja aguenta o dobro.",
        wrong: "Primeiro os números (margem e LTV), depois o fornecedor, a rotina da bancada, a capacidade com o Full e só no fim o acelerador dos anúncios.",
        tip: "Dobrar o volume dobra também os erros. Só acelere quando a rotina de hoje rodar sem você apagar incêndio.",
        callout: {
          type: "takeaway",
          title: "Fase 3 concluída!",
          body: "Você passou pela expedição, pela reputação e pelo pós-venda. Na Fase 4: anúncios pagos, Curva ABC, Black Friday, ERP, loja própria e DRE.",
        },
      },
    },
  ],
};

export const desafioEscala3: Lesson = {
  id: "3-desafio",
  code: "Desafio",
  title: "Operação de 1.000 Pedidos/Mês",
  subtitle: "Equipe, canais, Full, MEI e ERP na ponta do lápis",
  icon: "flame",
  art: "/images/trilha-3-desafio.webp",
  kind: "challenge",
  xpReward: 180,
  estimatedMinutes: 6,
  reward: {
    medal: {
      id: "d3-escala-nivel-3",
      name: "Escala Nível 3",
      image: "/images/medalha-escala-3.webp",
      description: "Venceu o Desafio Escala 3: a operação de 1.000 pedidos por mês",
      icon: "crown",
    },
    tool: "dre-simulator",
  },
  summary: "Mil pedidos por mês pedem gente, processo e ferramenta, e cada decisão é tomada olhando o lucro total, não só a porcentagem.",
  cards: [
    {
      id: "c-3d-1",
      type: "chat_pill",
      icon: "flame",
      badge: "Desafio de Escala",
      title: "Mil pedidos por mês: agora é empresa",
      message:
        "Nesse volume, você não dá conta de tudo sozinho. As decisões são de **equipe, canal, estoque no Full, riscos da empresa e ferramenta**. Cada resposta traz uma dica pra escalar sem perder o controle.",
      highlight: "**Prêmio:** +180 XP, Medalha “Escala Nível 3” e o Simulador de DRE & Escala",
      cta: "Bora!",
    },
    {
      id: "c-3d-2",
      type: "multiple_choice",
      skill: "logistica",
      icon: "clock",
      question:
        "São uns 1.000 pedidos por mês, perto de 45 por dia útil. Se cada pedido leva 6 minutos pra separar e embalar, quanto tempo vai por dia só na expedição?",
      options: [
        { id: "a", text: "Umas 2 horas" },
        { id: "b", text: "4 horas e meia" },
        { id: "c", text: "7 horas" },
        { id: "d", text: "1 hora" },
      ],
      correctId: "b",
      explanation: {
        correct: "Isso! 45 × 6 min = 270 minutos, 4h30 por dia embalando. É meio expediente que não sobra pra comprar, anunciar e negociar.",
        wrong: "45 pedidos × 6 minutos = 270 minutos, ou seja, 4h30 por dia. Meio expediente do dono preso na bancada.",
        tip: "É a hora do primeiro auxiliar de expedição. Divida o custo mensal dele pelos pedidos (ex.: R$ 3 mil ÷ 1.000 = R$ 3 por pedido), coloque isso no preço e escreva o passo a passo da embalagem antes de contratar.",
      },
    },
    {
      id: "c-3d-3",
      type: "multiple_choice",
      skill: "gestao",
      icon: "chart",
      question: "Seu ERP mostra o mês por canal. Qual canal deu mais lucro no total?",
      visual: {
        kind: "compare",
        items: [
          { label: "Mercado Livre", formula: "400 pedidos × R$ 14,90", value: "16%", tone: "neutral", icon: "store" },
          { label: "Shopee", formula: "200 pedidos × R$ 24,60", value: "29%", tone: "neutral", icon: "bag" },
          { label: "Loja própria", formula: "400 pedidos × R$ 12,80", value: "15%", tone: "neutral", icon: "globe" },
        ],
        footer: "Pedidos × lucro por pedido · margem de cada canal",
      },
      options: [
        { id: "a", text: "Shopee, que tem a maior margem" },
        { id: "c", text: "Loja própria, que não paga comissão" },
        { id: "b", text: "Mercado Livre" },
        { id: "d", text: "Os três empataram: a margem compensa o volume" },
      ],
      correctId: "b",
      explanation: {
        correct: "Olho de gestor! ML: R$ 5.960. Loja própria: R$ 5.120. Shopee: R$ 4.920. A maior margem não deu o maior lucro.",
        wrong: "Margem alta não é lucro alto. Multiplique: ML R$ 5.960, loja própria R$ 5.120 e Shopee R$ 4.920. O ML ganhou no volume.",
        tip: "Decida pelo lucro total de cada canal, e não só pela porcentagem. O canal com margem maior (aqui, a Shopee) é o melhor lugar pra testar mais volume.",
      },
    },
    {
      id: "c-3d-4",
      type: "multiple_choice",
      skill: "logistica",
      icon: "boxes",
      question: "Black Friday: no último novembro o campeão vendeu 300 unidades, e você espera crescer 50%. Você tem 1.500 em estoque. Quanto mandar pro Full?",
      options: [
        { id: "d", text: "300, o mesmo do ano passado, pra não arriscar" },
        { id: "b", text: "Umas 450 mais uma margem de segurança, e o resto fica no seu depósito pra repor" },
        { id: "a", text: "Todas as 1.500, assim nunca falta" },
        { id: "c", text: "Nenhuma, vai que encalha" },
      ],
      correctId: "b",
      explanation: {
        correct: "Planejamento de gente grande! A previsão é de 450 (300 + 50%). Com uma folga, você vende rápido sem pagar armazenagem de estoque parado.",
        wrong: "300 + 50% = 450 unidades previstas. Mandar tudo paga armazenagem por meses; não mandar nada perde a entrega rápida no dia que mais vende.",
        tip: "Use o histórico pra prever, mande a previsão mais uma folga e acompanhe as vendas todo dia. Reponha antes de zerar, porque o envio pro Full também leva dias.",
      },
    },
    {
      id: "c-3d-7",
      type: "xray",
      skill: "gestao",
      icon: "search",
      scenario: "dashboard",
      prompt: "Raio-X da empresa de 1.000 pedidos por mês: o faturamento vai bem, mas há 3 riscos escondidos que podem derrubar tudo. Toque neles!",
      headerTitle: "Painel Executivo · 1.000 Pedidos/Mês",
      headerNote: "Encontre os 3 riscos da empresa",
      requiredErrors: 3,
      zones: [
        {
          id: "r1",
          label: "Fornecedores",
          value: "80% do faturamento vem de 1 único fornecedor, sem plano B",
          isError: true,
          feedback: "Risco 1! Se esse fornecedor atrasar ou ficar sem lote, 80% da empresa para. Tenha sempre um 2º fornecedor aprovado.",
        },
        {
          id: "r2",
          label: "ERP e nota fiscal",
          value: "Estoque sincronizado nos 3 canais e NF-e em lote",
          isError: false,
          feedback: "Infraestrutura sólida e automatizada!",
        },
        {
          id: "r3",
          label: "Reserva da empresa",
          value: "R$ 0 de reserva: todo o saldo gira no limite toda semana",
          isError: true,
          feedback: "Risco 2! Um repasse bloqueado ou um mês fraco paralisa a empresa sem reserva de caixa.",
        },
        {
          id: "r4",
          label: "Processos da equipe",
          value: "Tudo na cabeça do dono, sem checklist escrito para o auxiliar",
          isError: true,
          feedback: "Risco 3! Quando o auxiliar falta ou troca, os erros disparam e o dono volta a ficar preso na bancada.",
        },
        {
          id: "r5",
          label: "Impostos e DRE",
          value: "ME no Simples Nacional, com fechamento mensal junto da contadora",
          isError: false,
          feedback: "Governança fiscal e financeira em dia!",
        },
      ],
      explanation: {
        correct: "Olhar de dono! Fornecedor único, caixa sem reserva e processo na cabeça são os riscos que derrubam empresas que vendem bem.",
        wrong: "Os riscos eram o fornecedor único, a reserva zerada e os processos sem registro. ERP e impostos estavam em dia.",
        tip: "Revise esses 3 pilares a cada trimestre: um 2º fornecedor aprovado, uma reserva para alguns meses de custos fixos e um checklist escrito para cada tarefa que se repete.",
      },
    },
    {
      id: "c-3d-6",
      type: "multiple_choice",
      skill: "gestao",
      icon: "layers",
      question:
        "Sem ERP, 2% dos 1.000 pedidos viram cancelamento por venda sem estoque, e cada um custa uns R$ 25. Você ainda gasta 20 horas por mês atualizando estoque na mão, e sua hora vale R$ 15. Um ERP custa R$ 400 por mês. Ele se paga?",
      options: [
        { id: "a", text: "Não, é só mais um custo fixo" },
        { id: "d", text: "Não: as 20 horas economizadas valem R$ 300, menos que os R$ 400" },
        { id: "b", text: "Sim: evita uns R$ 800 de prejuízo por mês e custa R$ 400" },
        { id: "c", text: "Só a partir de 10 mil pedidos por mês" },
      ],
      correctId: "b",
      explanation: {
        correct:
          "Na ponta do lápis! 20 cancelamentos × R$ 25 = R$ 500, mais 20 h × R$ 15 = R$ 300. São R$ 800 evitados pra R$ 400 de custo, sem contar a reputação.",
        wrong: "Faça a conta: 2% de 1.000 = 20 cancelamentos × R$ 25 = R$ 500, mais 20 h × R$ 15 = R$ 300. R$ 800 de prejuízo evitado por R$ 400.",
        tip: "Ferramenta boa se paga em erro evitado e tempo liberado. Antes de assinar, liste o que ela elimina, ponha preço em cada item e teste no período grátis com os seus produtos campeões.",
        callout: {
          type: "takeaway",
          title: "Trilha concluída!",
          body: "Você completou a trilha do VendePlay e desbloqueou o **Simulador de DRE & Escala**. Use o **Dicionário**, a **Calculadora**, o **Checklist Anti-Erro** e o **Simulador** no dia a dia da sua loja. Boas vendas no azul!",
        },
      },
    },
  ],
};
