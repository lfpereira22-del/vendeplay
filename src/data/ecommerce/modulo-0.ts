import type { Module } from "@/lib/content/types";

/**
 * MÓDULO 0 — Primeiros Passos (base para quem está começando do zero)
 * ---------------------------------------------------------------
 * Obrigatório para o nível "zero"; para os outros níveis aparece
 * recolhido como opcional. 4 lições + Chefão.
 */
export const modulo0: Module = {
  id: "m0",
  number: 0,
  title: "Primeiros Passos",
  subtitle: "O básico do e-commerce, sem complicação",
  icon: "sprout",
  cover: "/images/modulo-0-capa.webp",
  premium: false,
  starter: { requiredForLevels: ["zero"] },
  lessons: [
    /* ---------------------------- 0.1 ---------------------------- */
    {
      id: "0-1",
      code: "0.1",
      title: "O que é E-commerce?",
      subtitle: "Loja virtual, marketplace e venda pelas redes",
      icon: "globe",
      art: "/images/trilha-0-1.webp",
      kind: "lesson",
      xpReward: 40,
      estimatedMinutes: 3,
      summary: "E-commerce é vender pela internet. Dá pra começar no marketplace, numa loja virtual própria ou pelas redes sociais.",
      cards: [
        {
          id: "c-0-1-1",
          type: "chat_pill",
          speaker: "creator",
          icon: "sprout",
          badge: "Boas-vindas",
          title: "Que bom que você chegou! 👋",
          message:
            "Eu criei o VendePlay depois de **22 anos vivendo o e-commerce**. Aqui a gente começa do zero mesmo: em poucos minutos você vai entender as palavras que todo vendedor usa. Sem pressa e sem vergonha de não saber.",
          highlight: "**Combinado:** errar aqui é de graça. Errar com dinheiro de verdade é que sai caro.",
          mentorFallback: {
            message:
              "Aqui a gente começa do zero mesmo: em poucos minutos você vai entender as palavras que todo vendedor usa. Sem pressa e sem vergonha de não saber.",
          },
          cta: "Bora começar!",
        },
        {
          id: "c-0-1-2",
          type: "chat_pill",
          icon: "globe",
          badge: "Papo Reto",
          title: "E-commerce = vender pela internet",
          message:
            "**E-commerce** (comércio eletrônico) é qualquer venda em que o cliente escolhe, paga e acompanha o pedido **pela internet**. O produto chega pelos Correios, por transportadora ou é retirado num ponto de coleta.",
          visual: {
            kind: "compare",
            items: [
              { label: "Loja física", formula: "Balcão, aluguel e horário comercial", value: "Bairro", tone: "neutral", icon: "store" },
              { label: "E-commerce", formula: "Vitrine na internet, aberta 24h", value: "Brasil", tone: "primary", icon: "globe" },
            ],
            footer: "Mesmo produto, alcance muito maior",
          },
        },
        {
          id: "c-0-1-3",
          type: "multiple_choice",
          icon: "search",
          question: "Qual destas vendas é um exemplo de e-commerce?",
          options: [
            { id: "a", text: "A cliente vê a bolsa no Instagram, paga por Pix no link e recebe em casa" },
            { id: "b", text: "O cliente entra na loja do bairro e paga no caixa" },
            { id: "c", text: "A vendedora passa de porta em porta com um catálogo de papel" },
          ],
          correctId: "a",
          explanation: {
            correct: "Isso aí! Escolheu, pagou e acompanhou pela internet: é e-commerce, mesmo começando numa rede social.",
            wrong: "Nas outras opções a venda acontece cara a cara. E-commerce é quando a compra e o pagamento acontecem pela internet.",
          },
        },
        {
          id: "c-0-1-4",
          type: "chat_pill",
          icon: "store",
          badge: "3 caminhos",
          title: "Onde dá pra vender online?",
          message:
            "Os três caminhos mais comuns são: o **marketplace**, que é um grande shopping on-line com milhões de compradores; a **loja virtual própria**, um site com a sua marca; e as **redes sociais**, onde você vende pelo perfil, pela live ou pelo WhatsApp.",
          highlight: "**Marketplace** é como um shopping: ele traz o público e cobra uma comissão de cada venda.",
          visual: {
            kind: "checklist",
            title: "Prós e contras de cada um",
            items: [
              "**Marketplace:** muito cliente pronto, mas paga comissão e briga com concorrente do lado",
              "**Loja própria:** sem comissão e com sua marca, mas você precisa levar o cliente até lá",
              "**Redes sociais:** perto do cliente e barato pra começar, mas depende de conteúdo todo dia",
            ],
          },
        },
        {
          id: "c-0-1-5",
          type: "multiple_choice",
          icon: "rocket",
          question: "Você está começando e não tem dinheiro pra propaganda. Onde costuma ser mais fácil fazer a primeira venda?",
          options: [
            { id: "a", text: "Num marketplace, onde os compradores já estão procurando produtos" },
            { id: "b", text: "Num site próprio recém-criado, sem nenhuma divulgação" },
            { id: "c", text: "Esperando alguém achar a loja sozinho no Google" },
          ],
          correctId: "a",
          explanation: {
            correct: "Boa! O marketplace já tem o movimento. Você paga comissão, mas não precisa trazer o cliente do zero.",
            wrong: "Site novo sem divulgação é como loja em rua sem movimento. No marketplace os compradores já estão lá procurando.",
          },
        },
        {
          id: "c-0-1-6",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "Monte a viagem de um pedido online, do anúncio até a avaliação:",
          steps: [
            { id: "s1", text: "O cliente encontra seu anúncio", icon: "search" },
            { id: "s2", text: "Ele paga pelo site ou app", icon: "card" },
            { id: "s3", text: "Você embala e posta o pacote", icon: "package" },
            { id: "s4", text: "A transportadora entrega na casa dele", icon: "truck" },
            { id: "s5", text: "O cliente recebe e avalia sua loja", icon: "star" },
          ],
          explanation: {
            correct: "Perfeito! Cada etapa conta pontos com o cliente, e a avaliação no fim vira vitrine pra próxima venda.",
            wrong: "Quase! O caminho é: anúncio → pagamento → você posta → entrega → avaliação.",
          },
        },
      ],
    },

    /* ---------------------------- 0.2 ---------------------------- */
    {
      id: "0-2",
      code: "0.2",
      title: "Quem Vende pra Quem",
      subtitle: "B2C, B2B, C2C, D2C e o jeito de ter estoque",
      icon: "users",
      art: "/images/trilha-0-2.webp",
      kind: "lesson",
      xpReward: 40,
      estimatedMinutes: 3,
      summary: "As siglas só dizem quem vende pra quem. E o modelo de estoque muda quanto dinheiro você precisa e quanto controle você tem.",
      cards: [
        {
          id: "c-0-2-1",
          type: "chat_pill",
          icon: "users",
          badge: "Sem mistério",
          title: "As siglas são só “de quem → pra quem”",
          message:
            "**B** vem de “business” (empresa) e **C** de “consumer” (consumidor final). O “2” se lê “to”, ou seja, “para”. Então **B2C** é empresa vendendo para consumidor, e assim por diante.",
          visual: {
            kind: "compare",
            items: [
              { label: "B2C", formula: "Empresa → consumidor", value: "Varejo", tone: "primary", icon: "bag" },
              { label: "B2B", formula: "Empresa → empresa", value: "Atacado", tone: "accent", icon: "building" },
              { label: "C2C", formula: "Pessoa → pessoa", value: "Usados", tone: "success", icon: "users" },
              { label: "D2C", formula: "Marca/fábrica → consumidor", value: "Direto", tone: "xp", icon: "handshake" },
            ],
          },
        },
        {
          id: "c-0-2-2",
          type: "multiple_choice",
          icon: "building",
          question: "Uma papelaria compra 500 cadernos de uma distribuidora pra revender na loja dela. Pra distribuidora, que tipo de venda é essa?",
          options: [
            { id: "a", text: "B2B: empresa vendendo para empresa" },
            { id: "b", text: "B2C: empresa vendendo para consumidor" },
            { id: "c", text: "C2C: pessoa vendendo para pessoa" },
          ],
          correctId: "a",
          explanation: {
            correct: "Na mosca! Quem compra vai revender, então é uma empresa comprando de outra: B2B.",
            wrong: "A papelaria não vai usar os 500 cadernos, vai revender. Empresa comprando de empresa é B2B.",
          },
        },
        {
          id: "c-0-2-3",
          type: "multiple_choice",
          icon: "handshake",
          question: "Uma fábrica de cosméticos abriu o próprio site e agora vende direto pro cliente final, sem lojista no meio. Como se chama isso?",
          options: [
            { id: "a", text: "C2C" },
            { id: "b", text: "D2C" },
            { id: "c", text: "B2B" },
          ],
          correctId: "b",
          explanation: {
            correct: "Isso! D2C (direct to consumer) é a marca vendendo direto, sem intermediário. Ela fica com a margem que iria pro lojista.",
            wrong: "Quando a própria marca ou fábrica vende direto pro consumidor final, sem lojista no meio, é D2C.",
          },
        },
        {
          id: "c-0-2-4",
          type: "chat_pill",
          icon: "boxes",
          badge: "Estoque",
          title: "Onde fica o produto enquanto você vende?",
          message: "Antes de vender, decida **onde o produto fica** e **quem envia**. Cada modelo pede um tanto de dinheiro e te dá um tanto de controle.",
          visual: {
            kind: "checklist",
            title: "Os 3 modelos mais comuns",
            items: [
              "**Estoque próprio:** você compra antes, guarda e envia. Mais controle, mas precisa de dinheiro parado",
              "**Dropshipping:** o fornecedor envia direto pro seu cliente. Pouco dinheiro, mas você não controla prazo nem qualidade",
              "**Fulfillment:** o marketplace guarda e envia por você, cobrando por isso",
            ],
          },
          highlight: "**Atenção:** no dropshipping o cliente reclama com **você**, não com o fornecedor. A reputação é sua!",
        },
        {
          id: "c-0-2-5",
          type: "multiple_choice",
          icon: "alert",
          question: "Você vende por dropshipping. O fornecedor atrasou e o pacote levou 15 dias pra chegar. Quem o cliente vai avaliar mal?",
          options: [
            { id: "a", text: "O fornecedor, que nem aparece pro cliente" },
            { id: "b", text: "Você, porque o anúncio e a venda são seus" },
            { id: "c", text: "Ninguém, atraso não conta na reputação" },
          ],
          correctId: "b",
          explanation: {
            correct: "Exato. Pro cliente a loja é você. Por isso, no dropshipping, escolher fornecedor confiável é metade do negócio.",
            wrong: "O cliente comprou de você e nem sabe quem é o fornecedor. O atraso cai na sua reputação.",
          },
        },
      ],
    },

    /* ---------------------------- 0.3 ---------------------------- */
    {
      id: "0-3",
      code: "0.3",
      title: "Dicionário do Vendedor",
      subtitle: "SKU, ticket médio, conversão e faturamento",
      icon: "book",
      art: "/images/trilha-0-3.webp",
      kind: "lesson",
      xpReward: 40,
      estimatedMinutes: 4,
      summary: "SKU organiza o estoque, ticket médio e conversão medem as vendas, e faturamento não é lucro.",
      cards: [
        {
          id: "c-0-3-1",
          type: "chat_pill",
          icon: "book",
          badge: "Dicionário",
          title: "Palavras que você vai ouvir todo dia",
          message: "Todo vendedor fala essa língua. Aprender agora evita confusão quando o marketplace mostrar os números da sua loja.",
          visual: {
            kind: "checklist",
            title: "Os 4 termos que mais aparecem",
            items: [
              "**SKU:** o código de cada produto e de cada variação (tamanho, cor)",
              "**Ticket médio:** quanto, em média, cada pedido rende",
              "**Conversão:** quantas visitas viram venda, em %",
              "**Faturamento:** tudo o que entrou de vendas, antes de tirar os custos",
            ],
          },
        },
        {
          id: "c-0-3-2",
          type: "multiple_choice",
          icon: "barcode",
          question: "Você vende a mesma camiseta nos tamanhos P, M e G, nas cores preta e branca. Quantos SKUs são?",
          options: [
            { id: "a", text: "1" },
            { id: "b", text: "3" },
            { id: "c", text: "5" },
            { id: "d", text: "6" },
          ],
          correctId: "d",
          explanation: {
            correct: "Isso! 3 tamanhos × 2 cores = 6 SKUs. Assim você sabe exatamente quantas pretas M ainda tem.",
            wrong: "Cada combinação de tamanho e cor é um SKU: 3 tamanhos × 2 cores = 6.",
          },
        },
        {
          id: "c-0-3-3",
          type: "multiple_choice",
          icon: "receipt",
          question: "No mês você vendeu R$ 3.000 em 60 pedidos. Qual é o seu ticket médio?",
          options: [
            { id: "a", text: "R$ 30" },
            { id: "b", text: "R$ 50" },
            { id: "c", text: "R$ 60" },
            { id: "d", text: "R$ 180" },
          ],
          correctId: "b",
          explanation: {
            correct: "Na mosca! R$ 3.000 ÷ 60 pedidos = R$ 50 por pedido. Kits e combos são o jeito mais rápido de subir esse número.",
            wrong: "Ticket médio = faturamento ÷ número de pedidos. R$ 3.000 ÷ 60 = R$ 50.",
          },
        },
        {
          id: "c-0-3-4",
          type: "multiple_choice",
          icon: "percent",
          question: "Seu anúncio teve 200 visitas e 6 vendas. Qual é a taxa de conversão?",
          options: [
            { id: "a", text: "2%" },
            { id: "b", text: "3%" },
            { id: "c", text: "6%" },
            { id: "d", text: "30%" },
          ],
          correctId: "b",
          explanation: {
            correct: "Mandou bem! 6 ÷ 200 = 0,03, ou seja, 3%. Fotos e título melhores fazem esse número subir.",
            wrong: "Conversão = vendas ÷ visitas. 6 ÷ 200 = 0,03, que é 3%.",
          },
        },
        {
          id: "c-0-3-5",
          type: "multiple_choice",
          icon: "wallet",
          question: "Você vendeu R$ 1.000 no mês. Isso quer dizer que você ganhou R$ 1.000?",
          options: [
            { id: "a", text: "Sim, o que entrou é o lucro" },
            { id: "b", text: "Não: R$ 1.000 é o faturamento. Ainda saem o produto, as taxas e o imposto" },
            { id: "c", text: "Só se tiver vendido no Pix" },
          ],
          correctId: "b",
          explanation: {
            correct: "Exato! Faturamento é o que entrou. Lucro é o que sobra depois de pagar tudo. Confundir os dois quebra muita loja.",
            wrong: "R$ 1.000 é o faturamento. Do valor ainda saem o custo do produto, a comissão, as taxas e o imposto. O que sobra é o lucro.",
          },
        },
        {
          id: "c-0-3-6",
          type: "multiple_choice",
          icon: "timer",
          question: "O marketplace deu prazo pra você postar o pedido até amanhã ao meio-dia. O que acontece se você postar atrasado?",
          options: [
            { id: "a", text: "Nada, o prazo é só uma sugestão" },
            { id: "b", text: "Sua reputação cai e seus anúncios podem perder destaque" },
            { id: "c", text: "O cliente ganha frete grátis na próxima compra" },
          ],
          correctId: "b",
          explanation: {
            correct: "Isso. Prazo de postagem conta na sua reputação, e reputação baixa derruba seus anúncios na busca.",
            wrong: "Atraso na postagem pesa na reputação, o “termômetro” da loja. Com reputação baixa, seus anúncios aparecem menos.",
          },
        },
      ],
    },

    /* ---------------------------- 0.4 ---------------------------- */
    {
      id: "0-4",
      code: "0.4",
      title: "Como o Dinheiro Chega",
      subtitle: "Pagamento, repasse, MEI e nota fiscal",
      icon: "card",
      art: "/images/trilha-0-4.webp",
      kind: "lesson",
      xpReward: 40,
      estimatedMinutes: 4,
      summary: "No marketplace o dinheiro passa por um repasse, já com as taxas descontadas. Separe custo, taxa e imposto antes de contar o lucro.",
      cards: [
        {
          id: "c-0-4-1",
          type: "chat_pill",
          icon: "banknote",
          badge: "Repasse",
          title: "No marketplace o dinheiro não cai na hora",
          message:
            "O cliente paga, mas o marketplace **segura o valor** até o pedido ser entregue. Só depois ele libera o saldo pra você, o chamado **repasse**, já com a comissão e as taxas descontadas.",
          highlight: "O prazo de liberação muda de marketplace pra marketplace e pode depender da sua reputação.",
          visual: {
            kind: "breakdown",
            title: "Venda de R$ 100 no marketplace",
            total: 100,
            rows: [
              { label: "Comissão 18%", value: 18, icon: "percent" },
              { label: "Taxa fixa", value: 6, icon: "tag" },
            ],
            resultLabel: "Repasse pra você",
            note: "E desses R$ 76 ainda sai o custo do produto e o imposto.",
          },
        },
        {
          id: "c-0-4-2",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "Monte o caminho do dinheiro, do clique do cliente até a sua conta:",
          steps: [
            { id: "s1", text: "O cliente paga (Pix, boleto ou cartão)", icon: "card" },
            { id: "s2", text: "O marketplace segura o valor enquanto o pedido viaja", icon: "shield" },
            { id: "s3", text: "O cliente recebe o produto", icon: "packageCheck" },
            { id: "s4", text: "O saldo é liberado, já sem as taxas", icon: "wallet" },
            { id: "s5", text: "Você transfere pra sua conta", icon: "banknote" },
          ],
          explanation: {
            correct: "Perfeito! Esse “dinheiro no caminho” é normal. Por isso, quem vende precisa de caixa pra repor estoque enquanto espera.",
            wrong: "Quase! Primeiro o cliente paga, o marketplace segura, o cliente recebe e só então o saldo é liberado pra você sacar.",
          },
        },
        {
          id: "c-0-4-3",
          type: "multiple_choice",
          icon: "coins",
          question: "Você vendeu R$ 2.000 no marketplace, mas caiu menos que isso na sua conta. Por quê?",
          options: [
            { id: "a", text: "Erro do banco, é só reclamar" },
            { id: "b", text: "A comissão e as taxas já foram descontadas antes do repasse" },
            { id: "c", text: "O marketplace ficou com o lucro inteiro" },
          ],
          correctId: "b",
          explanation: {
            correct: "Isso aí! O marketplace já desconta a parte dele antes de liberar. Sempre compare com o extrato de vendas.",
            wrong: "Não é erro: antes de liberar o saldo, o marketplace já tira a comissão e as taxas de cada venda.",
          },
        },
        {
          id: "c-0-4-4",
          type: "chat_pill",
          icon: "fileCheck",
          badge: "Papo Reto",
          title: "MEI, CNPJ e nota fiscal",
          message:
            "Pra testar, muita gente começa vendendo no **CPF**. Quando a venda vira rotina, o caminho mais comum é abrir um **MEI**: um CNPJ simples, com imposto fixo por mês, que pode emitir **nota fiscal**. Marketplaces e transportadoras pedem nota cada vez mais.",
          highlight: "**Dica:** antes de abrir, converse com um contador. Nem toda atividade pode ser MEI e existe um limite de faturamento por ano.",
        },
        {
          id: "c-0-4-5",
          type: "multiple_choice",
          icon: "piggy",
          question: "Você vendeu R$ 500 essa semana. Qual é a atitude de quem começa do jeito certo?",
          options: [
            { id: "a", text: "Separar o dinheiro do produto, das taxas e do imposto antes de contar o lucro" },
            { id: "b", text: "Gastar tudo, afinal o dinheiro entrou na conta" },
            { id: "c", text: "Comprar o dobro de estoque sem olhar se deu lucro" },
          ],
          correctId: "a",
          explanation: {
            correct: "Mentalidade de dono! Separar o dinheiro de cada coisa é o que deixa a loja de pé pra crescer.",
            wrong: "Nem tudo que entra é seu. Separe o que é do produto, das taxas e do imposto. O que sobra é o lucro.",
          },
        },
      ],
    },

    /* --------------------------- CHEFÃO --------------------------- */
    {
      id: "0-boss",
      code: "Chefão",
      title: "Mentoria Relâmpago",
      subtitle: "Ajude a Bia a começar a vender sem tropeçar",
      icon: "messages",
      art: "/images/trilha-0-boss.webp",
      kind: "boss",
      xpReward: 100,
      estimatedMinutes: 4,
      boss: { startReputation: 50, passReputation: 70, correctDelta: 15, wrongDelta: 15 },
      reward: {
        medal: {
          id: "m0-primeiros-passos",
          name: "Primeiros Passos",
          image: "/images/medalha-primeiros-passos.webp",
          description: "Venceu o Chefão do Módulo 0 e já fala a língua do e-commerce",
          icon: "sprout",
        },
      },
      summary: "A Bia entendeu tudo e já vai começar com o pé direito. E você também: o Módulo 1 está liberado!",
      cards: [
        {
          id: "c-0-boss-1",
          type: "chat_pill",
          icon: "trophy",
          badge: "Desafio Final",
          title: "Sua amiga precisa de você!",
          message:
            "A **Bia** faz bolsas artesanais e quer começar a vender pela internet. Ela mandou um monte de dúvidas no WhatsApp. Responda certo pra ela começar sem tropeçar, e você ganha a medalha do Módulo 0.",
          highlight: "**Prêmio ao vencer:** +100 XP + Medalha “Primeiros Passos”",
          visual: { kind: "stat", icon: "shield", tone: "success", value: "70%", label: "de confiança da Bia pra vencer. Você começa com 50%: cada acerto vale +15, cada erro −15." },
          cta: "Bora!",
        },
        {
          id: "c-0-boss-2",
          type: "boss_chat",
          icon: "messages",
          customer: { name: "Bia", initials: "BI", role: "Amiga · quer começar a vender", avatar: "/images/cliente-bia.webp" },
          rounds: [
            {
              id: "onde-vender",
              title: "Por onde começar",
              icon: "store",
              messages: [{ from: "customer", text: "Oi! Vou vender minhas bolsas na internet. Crio meu site ou começo num marketplace? Não tenho dinheiro pra propaganda 😅" }],
              options: [
                {
                  id: "b0-1a",
                  text: "Começa pelo marketplace: os compradores já estão lá. Com clientes fiéis, depois você pensa no site próprio.",
                  correct: true,
                  reputation: 15,
                  feedback: "A Bia adorou! Ela vai aproveitar o movimento do marketplace sem gastar com propaganda.",
                },
                {
                  id: "b0-1b",
                  text: "Cria só o site e espera as vendas chegarem.",
                  correct: false,
                  reputation: -15,
                  feedback: "Site novo sem divulgação é loja em rua sem movimento. A Bia passaria semanas sem vender.",
                },
              ],
            },
            {
              id: "sigla",
              title: "Sigla misteriosa",
              icon: "building",
              messages: [{ from: "customer", text: "Meu fornecedor de couro vai me vender 50 bolsas pra eu revender. Isso é B2B ou B2C?" }],
              options: [
                {
                  id: "b0-2a",
                  text: "B2C, porque você é uma pessoa.",
                  correct: false,
                  reputation: -15,
                  feedback: "Ela vai revender as bolsas, então está comprando como empresa. Aí é B2B.",
                },
                {
                  id: "b0-2b",
                  text: "B2B: é empresa vendendo pra empresa, já que você vai revender.",
                  correct: true,
                  reputation: 15,
                  feedback: "Certinho! E quando ela vender pra cliente final, aí sim é B2C.",
                },
              ],
            },
          ],
        },
        {
          id: "c-0-boss-3",
          type: "multiple_choice",
          icon: "wallet",
          question: "A Bia comemorou: “Vendi 10 bolsas de R$ 100. Lucrei R$ 1.000!” O que você responde?",
          options: [
            { id: "a", text: "Parabéns, R$ 1.000 de lucro limpo!" },
            { id: "b", text: "Calma: R$ 1.000 é o faturamento. Ainda saem o custo das bolsas, a comissão, as taxas e o imposto" },
            { id: "c", text: "Só é lucro se ela sacar tudo hoje" },
          ],
          correctId: "b",
          explanation: {
            correct: "Salvou a Bia! Faturamento não é lucro. Com essa conta ela vai precificar direito no Módulo 1.",
            wrong: "R$ 1.000 é o que entrou (faturamento). O lucro é o que sobra depois de tirar produto, comissão, taxas e imposto.",
          },
        },
        {
          id: "c-0-boss-4",
          type: "boss_chat",
          icon: "barcode",
          customer: { name: "Bia", initials: "BI", role: "Amiga · montando o anúncio", avatar: "/images/cliente-bia.webp" },
          rounds: [
            {
              id: "sku",
              title: "Variações",
              icon: "barcode",
              messages: [{ from: "customer", text: "Minha bolsa tem 3 cores. Cadastro tudo como um produto só, sem separar, pra facilitar?" }],
              options: [
                {
                  id: "b0-3a",
                  text: "Cada cor vira um SKU (uma variação). Assim você sabe o estoque de cada uma e não vende o que acabou.",
                  correct: true,
                  reputation: 15,
                  feedback: "Organização de profissional! A Bia não vai vender bolsa vermelha que já acabou.",
                },
                {
                  id: "b0-3b",
                  text: "Um produto só, sem separar. Depois você vê qual cor tem.",
                  correct: false,
                  reputation: -15,
                  feedback: "Ela vendeu uma cor que não tinha mais e precisou cancelar. Cancelamento derruba a reputação.",
                },
              ],
            },
          ],
        },
        {
          id: "c-0-boss-5",
          type: "boss_chat",
          icon: "banknote",
          customer: { name: "Bia", initials: "BI", role: "Amiga · primeira venda!", avatar: "/images/cliente-bia.webp" },
          rounds: [
            {
              id: "repasse",
              title: "Cadê o dinheiro?",
              icon: "banknote",
              messages: [{ from: "customer", text: "Vendi! 🎉 Mas o marketplace diz que o dinheiro só libera depois da entrega. Isso é golpe?" }],
              options: [
                {
                  id: "b0-4a",
                  text: "É golpe sim, cancela a venda!",
                  correct: false,
                  reputation: -15,
                  feedback: "Ela cancelou uma venda legítima, perdeu o cliente e ainda ficou com a reputação manchada.",
                },
                {
                  id: "b0-4b",
                  text: "Calma, é o repasse! O marketplace segura o pagamento até o cliente receber, pra proteger os dois lados.",
                  correct: true,
                  reputation: 15,
                  feedback: "Ufa! A Bia postou no prazo, o cliente recebeu e o dinheiro foi liberado certinho.",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
