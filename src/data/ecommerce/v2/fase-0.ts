/**
 * FASE 0 · AQUECIMENTO (Beta 2.0) — capítulo + Módulo 0 completo.
 * Escrito no formato 2.0 (ver src/lib/content/v2.ts). Quem converte para
 * o motor é src/data/ecommerce/modulo-0.ts, que também define os ids
 * estáveis de cada aula (o progresso de quem já jogou depende deles).
 */
import type { V2Module, V2Phase } from "@/lib/content/v2";

// ============================================================================
// FASE 0 · AQUECIMENTO — CAPÍTULO DE ABERTURA
// ============================================================================

export const PHASE_0: V2Phase = {
  id: "phase-0",
  order: 0,
  title: "Fase 0 · Aquecimento",
  subtitle: "Falando a língua do e-commerce sem medo",
  access: "free",
  optionalForExperienced: true,
  chapter: {
    headline: "Antes das vendas, aprenda o idioma da loja online",
    heroImage: "/assets/chapters/phase-0-warmup.png",
    paragraphs: [
      "Entrar no mundo das vendas online pela primeira vez pode parecer ouvir outro idioma: todo mundo fala de SKU, ticket médio, conversão, repasse, dropshipping e MEI como se você já tivesse nascido sabendo.",
      "Esta Fase 0 é a sua área de aquecimento segura. Aqui não existe pergunta boba e errar não custa um centavo do seu bolso. Em cerca de 20 minutos, você vai entender como o e-commerce funciona na prática no Brasil.",
      "Você vai comparar os 3 caminhos para começar (marketplace, loja própria e redes sociais), dominar o dicionário básico do vendedor e acompanhar exatamente como o dinheiro viaja desde o pagamento do cliente até cair na sua conta.",
      "Se você já vende online, pode pular direto para a Fase 1 ou usar este aquecimento como revisão rápida. Se está começando do zero, aproveite cada cartão: ao ajudar a Bia no desafio final, você já sai falando a língua do mercado.",
    ],
    keyOutcomes: [
      "Escolher o melhor canal e modelo de estoque para começar sem travar dinheiro",
      "Dominar as 9 palavras que todo vendedor usa diariamente (SKU, conversão, lucro e repasse)",
      "Entender o fluxo do dinheiro, taxas descontadas e o básico sobre MEI e nota fiscal",
    ],
    callout: {
      type: "shortcut",
      title: "Pulo do Gato",
      body: 'Sempre que vir o selo índigo "Traduzindo" nas aulas, toque nele para abrir a explicação completa no Dicionário sem perder o seu progresso.',
    },
  },
  moduleIds: ["m0"],
};

// ============================================================================
// MÓDULO 0 · PRIMEIROS PASSOS E DICIONÁRIO (5 AULAS + CHEFÃO DA BIA)
// ============================================================================

export const MODULE_0: V2Module = {
  id: "m0",
  phaseId: "phase-0",
  order: 0,
  title: "Módulo 0 · Primeiros Passos e Dicionário",
  subtitle: "O básico do e-commerce, sem complicação e sem economês",
  access: "free",
  lessons: [
    // ------------------------------------------------------------------------
    // AULA 0.1 · O que é E-commerce e os 3 Caminhos
    // ------------------------------------------------------------------------
    {
      id: "lesson-0-1",
      code: "0.1",
      title: "O que é E-commerce e os 3 Caminhos",
      takeaway: "Dá para vender no marketplace, em loja própria ou nas redes sociais — e começar onde o público já está acelera a 1ª venda.",
      xpReward: 40,
      estimatedMinutes: 3,
      kind: "lesson",
      activities: [
        {
          id: "0-1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "BOAS-VINDAS",
          headline: "Que bom que você chegou!",
          paragraphs: [
            "Aqui a gente começa do zero mesmo: em poucos minutos você vai entender as palavras e as regras que todo vendedor usa todo dia.",
            "Sem pressa, sem termo complicado e sem vergonha de não saber.",
          ],
          callout: {
            type: "shortcut",
            title: "Combinado",
            body: "Errar aqui é de graça. Errar com dinheiro de verdade na loja é que sai caro.",
          },
          creatorVariant: {
            headline: "Bem-vindo aos bastidores reais do e-commerce!",
            paragraphs: [
              "Eu criei o VendePlay porque vi centenas de vendedores tropeçarem nos mesmos erros evitáveis logo no começo.",
              "Aqui você treina com situações reais do dia a dia da operação antes de arriscar o seu caixa.",
            ],
            callout: {
              type: "shortcut",
              title: "Combinado",
              body: "Errar aqui é de graça. Errar com dinheiro de verdade na loja é que sai caro.",
            },
          },
        },
        {
          id: "0-1-a2",
          type: "mentor_talk",
          speaker: "leo",
          badge: "PAPO RETO",
          headline: "E-commerce = vender pela internet",
          paragraphs: [
            "E-commerce (comércio eletrônico) é qualquer venda em que o cliente escolhe, paga e acompanha o pedido pela internet.",
            "O produto chega pelos Correios, por transportadora ou é retirado num ponto de coleta — sem você depender só de quem passa na sua rua.",
          ],
          visualCard: {
            kind: "comparison",
            title: "Mesmo produto, alcance muito maior",
            items: [
              {
                title: "Loja física",
                subtitle: "Balcão, aluguel e horário comercial",
                highlight: "Bairro",
              },
              {
                title: "E-commerce",
                subtitle: "Vitrine na internet, aberta 24h por dia",
                highlight: "Brasil",
              },
            ],
          },
        },
        {
          id: "0-1-a3",
          type: "quiz",
          skillTag: "basico",
          question: "Na prática, qual destas situações é uma venda de e-commerce completa?",
          options: [
            "O cliente viu uma foto da bolsa no Instagram, perguntou o endereço e foi buscar e pagar em dinheiro na loja.",
            "O cliente escolheu a bolsa no anúncio, pagou via Pix no link de checkout e recebeu o pacote em casa com rastreio.",
            "Um amigo pediu para separar uma bolsa pelo WhatsApp e combinou de pagar quando encontrar você no domingo.",
            "Você anunciou a bolsa num grupo do condomínio e entregou pessoalmente no corredor recebendo na maquininha.",
          ],
          correctIndex: 1,
          feedbackCorrect: "Exato! Quando escolha, pagamento e entrega acontecem de forma digital e rastreável, você tem uma venda de e-commerce.",
          feedbackWrong:
            "Quase lá! Mostrar o produto online e fechar tudo presencialmente é divulgação digital, mas no e-commerce escolha, pagamento e envio rodam pela internet.",
        },
        {
          id: "0-1-a4",
          type: "mentor_talk",
          speaker: "leo",
          badge: "3 CAMINHOS",
          headline: "Onde dá pra vender online?",
          paragraphs: [
            "Os três caminhos mais comuns são o marketplace, a loja virtual própria e as redes sociais (perfil, vídeo curto, live ou WhatsApp).",
            "Cada canal tem seu momento certo — e a maioria das lojas começa onde o comprador já está pesquisando.",
          ],
          visualCard: {
            kind: "checklist",
            title: "Prós e contras de cada caminho",
            items: [
              {
                title: "Marketplace",
                subtitle: "Muito cliente pronto pesquisando todo dia, mas cobra comissão e coloca concorrente ao lado.",
              },
              {
                title: "Loja própria",
                subtitle: "Sem comissão de plataforma e com a sua marca, mas você precisa pagar ou produzir conteúdo para levar clientes até lá.",
              },
              {
                title: "Redes sociais",
                subtitle: "Barato para começar e perto do cliente, mas depende de postar e atender com frequência.",
              },
            ],
          },
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "Marketplace é como um shopping online (Mercado Livre, Shopee, Amazon): ele traz o público e cobra uma comissão quando você vende.",
            glossaryTermId: "marketplace",
          },
        },
        {
          id: "0-1-a5",
          type: "visual_battle",
          skillTag: "basico",
          prompt: "Você está começando com pouco dinheiro e quase nada para gastar em propaganda. Qual caminho destrava sua 1ª venda mais rápido?",
          optionA: {
            id: "A",
            label: "Caminho A",
            title: "Site próprio recém-criado",
            details: ["Zero comissão sobre a venda", "Nenhuma visita orgânica no início", "Exige verba em anúncios para trazer público"],
            highlightMetric: "0 visitantes/dia",
          },
          optionB: {
            id: "B",
            label: "Caminho B",
            title: "Marketplace (ML ou Shopee)",
            details: ["Milhões de pessoas já buscando produtos", "Você só paga comissão se vender", "Frete e pagamento já integrados"],
            highlightMetric: "Demanda pronta",
          },
          correctOption: "B",
          feedbackCorrect: "Perfeito! Sem verba de marketing, começar no marketplace coloca seu produto na frente de quem já está com o cartão na mão.",
          feedbackWrong: "Cuidado: um site próprio sem tráfego é como abrir uma loja linda no meio do deserto. Começar pelo marketplace acelera a validação.",
        },
        {
          id: "0-1-a6",
          type: "order_steps",
          skillTag: "basico",
          prompt: "Coloque em ordem a viagem completa de um pedido online:",
          correctOrder: [
            "Cliente encontra seu anúncio",
            "Pagamento confirmado na plataforma",
            "Você embala e posta no prazo",
            "Transportadora entrega o pacote",
            "Cliente avalia a compra",
          ],
          feedbackCorrect: "Na mosca! Repare que a venda só termina de verdade depois da entrega e da avaliação — é isso que alimenta as próximas vendas.",
          feedbackWrong: "Dica: pense como comprador — primeiro você acha o anúncio e paga; só depois o vendedor embala, envia e recebe sua avaliação.",
          callout: {
            type: "takeaway",
            title: "Guarde Isso",
            body: "No e-commerce, a venda não acaba quando o cliente paga: ela termina quando o pacote chega inteiro e vira avaliação 5 estrelas.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------------
    // AULA 0.2 · Quem Vende pra Quem e Modelos de Estoque
    // ------------------------------------------------------------------------
    {
      id: "lesson-0-2",
      code: "0.2",
      title: "Quem Vende pra Quem e Estoque",
      takeaway: "B2C, B2B e D2C indicam quem negocia com quem; e mesmo no dropshipping, a reputação da venda é sempre sua.",
      xpReward: 40,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "0-2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "AS SIGLAS",
          headline: 'As siglas são só "de quem → pra quem"',
          paragraphs: [
            'Parece sopa de letrinhas, mas é super simples: B vem de Business (empresa), C de Consumer (consumidor), D de Direct (direto da fábrica) e o número 2 se lê "para".',
            "Sabendo essas 4 combinações, você já entende qualquer conversa de fornecedores e cursos do mercado.",
          ],
          visualCard: {
            kind: "checklist",
            title: "Mapa rápido das siglas",
            items: [
              { title: "B2C", subtitle: "Empresa vende para consumidor final (sua loja vendendo para pessoas)." },
              { title: "B2B", subtitle: "Empresa vende para empresa (distribuidora vendendo lote para você)." },
              { title: "D2C", subtitle: "Fábrica vende direto para o consumidor, sem atravessador." },
              { title: "C2C", subtitle: "Pessoa física vendendo item usado para outra pessoa (ex.: desapego)." },
            ],
          },
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "Quando você compra no atacado para revender, faz uma compra B2B. Quando vende para o cliente final, faz uma venda B2C.",
            glossaryTermId: "b2c-b2b-d2c",
          },
        },
        {
          id: "0-2-a2",
          type: "quiz",
          skillTag: "basico",
          question: "Uma papelaria compra 500 cadernos de uma distribuidora para abastecer a loja. Que tipo de negociação é essa?",
          options: [
            "B2C — porque caderno é produto de estudante.",
            "B2B — empresa comprando de outra empresa para revenda.",
            "C2C — porque ainda não foi vendido ao cliente final.",
            "D2C — porque envolve entrega direta de caixa fechada.",
          ],
          correctIndex: 1,
          feedbackCorrect: "Isso aí! Distribuidora (empresa) vendendo para papelaria (empresa) é B2B — é onde você consegue preço de atacado.",
          feedbackWrong: "Olhe para quem está nas duas pontas: os dois lados são empresas (Business para Business = B2B).",
        },
        {
          id: "0-2-a3",
          type: "quiz",
          skillTag: "basico",
          question:
            "Uma fábrica de garrafas térmicas decide abrir seu próprio site oficial para vender direto ao consumidor final. Qual sigla define esse modelo?",
          options: [
            "B2B — porque a venda sai direto de uma indústria.",
            "C2C — porque não existe marketplace no meio.",
            "D2C — a própria fabricante vende direto para o consumidor.",
            "Dropshipping — porque a fábrica envia o pacote.",
          ],
          correctIndex: 2,
          feedbackCorrect: "Mandou bem! Direct-to-Consumer (D2C) é quando a indústria corta intermediários e vende direto para quem vai usar o produto.",
          feedbackWrong: "Atenção à pista: a própria fábrica está vendendo direto ao consumidor final — isso é D2C (Direct to Consumer).",
        },
        {
          id: "0-2-a4",
          type: "mentor_talk",
          speaker: "leo",
          badge: "MODELOS DE ESTOQUE",
          headline: "Onde fica o produto enquanto você vende?",
          paragraphs: [
            "Você pode guardar o estoque com você (estoque próprio), trabalhar com itens emprestados do fornecedor (consignado) ou deixar o fornecedor enviar direto ao cliente (dropshipping).",
            "Começar sem estoque parece tentador, mas exige um cuidado enorme com prazos e qualidade.",
          ],
          visualCard: {
            kind: "comparison",
            title: "Os 3 jeitos de operar o estoque",
            items: [
              {
                title: "Estoque Próprio",
                subtitle: "Você controla embalagem, prazo e qualidade de ponta a ponta.",
                highlight: "Mais controle",
              },
              {
                title: "Dropshipping",
                subtitle: "Fornecedor envia direto. Menos capital inicial, mas alto risco de atraso.",
                highlight: "Menos controle",
              },
            ],
          },
          callout: {
            type: "warning",
            title: "Olho no Prejuízo",
            body: "No dropshipping o produto está com o fornecedor, mas o CNPJ, o dinheiro do reembolso e a nota ruim na conta são 100% seus.",
            glossaryTermId: "dropshipping",
          },
        },
        {
          id: "0-2-a5",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "carlos",
          characterName: "Carlos",
          characterRole: "Comprador aguardando entrega",
          contextBanner: "Você vendeu um relógio no modelo dropshipping. O fornecedor atrasou 15 dias e o cliente te chamou no chat.",
          rounds: [
            {
              id: "0-2-chat-r1",
              incomingMessage: "Oi! Comprei o relógio faz 15 dias e até agora nada de código de rastreio. O que está acontecendo?",
              options: [
                {
                  id: "opt1",
                  text: "A culpa não é minha, quem envia é meu fornecedor. Vou te passar o contato dele pra você cobrar lá.",
                  isCorrect: false,
                  characterReaction: "Eu comprei na SUA loja, não conheço fornecedor nenhum! Vou abrir reclamação agora.",
                  feedback: "Erro clássico: empurrar a culpa para o fornecedor quebra a confiança na hora e quase sempre gera reclamação formal.",
                },
                {
                  id: "opt2",
                  text: "Oi Carlos, peço desculpas pelo atraso! Estou cobrando a expedição agora e te retorno em até 2 horas com o rastreio ou reembolso total se preferir.",
                  isCorrect: true,
                  characterReaction: "Obrigado por responder rápido e assumir o controle. Fico aguardando seu retorno hoje.",
                  feedback: "Excelente postura! Mesmo no dropshipping, a venda é sua — assumir o problema e dar prazo claro salva a reputação.",
                },
                {
                  id: "opt3",
                  text: "Deixar sem resposta até o fornecedor finalmente mandar o código de rastreio.",
                  isCorrect: false,
                  characterReaction: "Ninguém responde? Isso tem cara de golpe, vou pedir cancelamento e dar 1 estrela.",
                  feedback: "Silêncio é o pior inimigo no e-commerce: o cliente sem notícia sempre assume que levou golpe.",
                },
              ],
            },
          ],
        },
        {
          id: "0-2-a6",
          type: "visual_battle",
          skillTag: "basico",
          prompt: "Qual é a forma mais segura de começar sua loja nos marketplaces brasileiros hoje?",
          optionA: {
            id: "A",
            label: "Estratégia A",
            title: "Lote pequeno próprio (10 a 20 un.)",
            details: ["Você confere a peça antes de enviar", "Posta no mesmo dia sem depender de terceiros", "Protege a reputação desde a 1ª venda"],
            highlightMetric: "Envio em 24h",
          },
          optionB: {
            id: "B",
            label: "Estratégia B",
            title: "500 itens de dropshipping sem teste",
            details: [
              "Não sabe se o fornecedor tem estoque hoje",
              "Prazo longo que viola regras do marketplace",
              "Alto risco de bloqueio de conta na 1ª semana",
            ],
            highlightMetric: "Risco de bloqueio",
          },
          correctOption: "A",
          feedbackCorrect: "Acertou! Um estoque inicial enxuto nas suas mãos evita atrasos e garante o termômetro verde logo no início.",
          feedbackWrong: "Marketplaces exigem postagem rápida (muitas vezes em 24h). Começar com 500 itens fora do seu controle costuma travar a conta.",
        },
      ],
    },

    // ------------------------------------------------------------------------
    // AULA 0.3 · Dicionário do Vendedor — Parte 1: Loja e Vendas
    // ------------------------------------------------------------------------
    {
      id: "lesson-0-3",
      code: "0.3",
      title: "Dicionário Parte 1: Loja e Vendas",
      takeaway: "SKU organiza seu estoque por variação; Ticket Médio e Conversão mostram se seu anúncio está vendendo bem.",
      xpReward: 40,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "0-3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "DICIONÁRIO · PARTE 1",
          headline: 'SKU: o "CPF" de cada peça no estoque',
          paragraphs: [
            "Se você vende uma camiseta em 3 tamanhos (P, M, G) e 2 cores (preta e branca), você não tem 1 produto no estoque — você tem 6 variações diferentes.",
            "Cada combinação única precisa de um código próprio chamado SKU para você nunca mandar o tamanho errado.",
          ],
          visualCard: {
            kind: "sku_grid",
            title: "3 tamanhos × 2 cores = 6 SKUs",
            caption: "Cada variação ganha seu código único",
            items: [
              { title: "CAM-P-PT", subtitle: "Preta · P" },
              { title: "CAM-M-PT", subtitle: "Preta · M" },
              { title: "CAM-G-PT", subtitle: "Preta · G" },
              { title: "CAM-P-BR", subtitle: "Branca · P" },
              { title: "CAM-M-BR", subtitle: "Branca · M" },
              { title: "CAM-G-BR", subtitle: "Branca · G" },
            ],
          },
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "SKU (Stock Keeping Unit) é o código único que identifica cada variação exata (cor, tamanho ou voltagem) na prateleira e no sistema.",
            glossaryTermId: "sku",
          },
        },
        {
          id: "0-3-a2",
          type: "xray",
          skillTag: "basico",
          scenarioType: "listing",
          prompt: "Raio-X do Cadastro: esta tabela de estoque vai gerar furo e cancelamento. Toque nos 3 erros escondidos!",
          headerTitle: "Planilha de Cadastro · Loja de Camisetas",
          headerSubtitle: "Encontre os 3 problemas de organização de SKU",
          requiredErrors: 3,
          zones: [
            {
              id: "z1",
              label: "Camiseta Básica Preta P",
              value: "SKU: CAM-P-PT · Estoque: 12",
              isError: false,
              feedback: "Esse está certinho: código único descrevendo produto, tamanho e cor, com estoque preenchido.",
            },
            {
              id: "z2",
              label: "Camiseta Preta M e Branca M",
              value: "Ambas cadastradas como SKU: CAM-M",
              isError: true,
              feedback: "Erro 1! Cores diferentes com o mesmo SKU fazem você vender uma cor achando que tem a outra na prateleira.",
            },
            {
              id: "z3",
              label: "Camiseta Básica Branca G",
              value: "SKU: CAM-G-BR · Estoque: 8",
              isError: false,
              feedback: "Tudo certo aqui: variação clara, código exclusivo e quantidade real.",
            },
            {
              id: "z4",
              label: "Mesma Camiseta Preta P na Shopee",
              value: "SKU: TSHIRT-001 (diferente do ML)",
              isError: true,
              feedback: "Erro 2! Usar códigos diferentes em cada canal impede sincronizar o estoque e gera venda duplicada.",
            },
            {
              id: "z5",
              label: "Camiseta Básica Preta G",
              value: "SKU: CAM-G-PT · Estoque: 5",
              isError: false,
              feedback: "Correto! Padrão limpo e fácil de conferir na hora de embalar.",
            },
            {
              id: "z6",
              label: "Camiseta Branca P",
              value: 'SKU: CAM-P-BR · Estoque: "várias"',
              isError: true,
              feedback: 'Erro 3! Estoque no "olhômetro" sem número exato garante cancelamento quando acabar a última peça.',
            },
          ],
          summaryCallout: {
            type: "takeaway",
            title: "Guarde Isso",
            body: "Um código único por variação, o mesmo código em todos os canais e contagem exata evitam 90% dos erros de envio.",
          },
        },
        {
          id: "0-3-a3",
          type: "mentor_talk",
          speaker: "leo",
          badge: "FUNIL SIMPLES",
          headline: "Visitas, Conversão e Ticket Médio",
          paragraphs: [
            "Três números contam a história do seu anúncio: quantas pessoas entram (Visitas), quantas compram (Taxa de Conversão) e quanto cada uma gasta em média (Ticket Médio).",
            "Você não precisa de matemática avançada — são só duas divisões simples.",
          ],
          visualCard: {
            kind: "funnel",
            title: "Como ler o seu anúncio em 5 segundos",
            items: [
              {
                title: "Taxa de Conversão",
                subtitle: "Vendas ÷ Visitas × 100",
                highlight: "Ex.: 6 ÷ 200 = 3%",
              },
              {
                title: "Ticket Médio",
                subtitle: "Faturamento ÷ Número de pedidos",
                highlight: "Ex.: R$ 3.000 ÷ 60 = R$ 50",
              },
            ],
          },
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "Ticket Médio é o valor médio que cada comprador deixa por pedido. Subir esse número com kits aumenta seu lucro sem dobrar o trabalho.",
            glossaryTermId: "ticket-medio",
          },
        },
        {
          id: "0-3-a4",
          type: "quiz",
          skillTag: "precificacao",
          question: "Sua loja faturou R$ 3.000 no mês fazendo exatamente 60 pedidos. Qual foi o seu Ticket Médio?",
          options: ["R$ 30 por pedido", "R$ 50 por pedido", "R$ 60 por pedido", "R$ 180 por pedido"],
          correctIndex: 1,
          feedbackCorrect: "Certinho! R$ 3.000 divididos por 60 pedidos = R$ 50 de ticket médio.",
          feedbackWrong: "Vamos na fórmula simples: divida o faturamento total (R$ 3.000) pela quantidade de pedidos (60) → R$ 50.",
        },
        {
          id: "0-3-a5",
          type: "quiz",
          skillTag: "anuncios",
          question: "Um anúncio recebeu 200 visitas na semana e fechou 6 vendas. Qual é a Taxa de Conversão dele?",
          options: ["1,5% de conversão", "3% de conversão", "6% de conversão", "12% de conversão"],
          correctIndex: 1,
          feedbackCorrect: "Na mosca! 6 vendas divididas por 200 visitas = 0,03, ou seja, 3% de conversão — uma taxa saudável para e-commerce.",
          feedbackWrong: "Dica rápida: 6 em 200 é o mesmo que 3 em 100 — portanto, 3% de taxa de conversão.",
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "Taxa de Conversão mostra a eficiência da sua oferta: de cada 100 visitantes, quantos realmente compram.",
            glossaryTermId: "taxa-de-conversao",
          },
        },
        {
          id: "0-3-a6",
          type: "visual_battle",
          skillTag: "anuncios",
          prompt: "Duas lojas vendem o mesmo produto por R$ 80. Qual delas fez MAIS vendas na semana?",
          optionA: {
            id: "A",
            label: "Loja A",
            title: "Muitas visitas, anúncio fraco",
            details: ["1.000 visitas na semana", "Taxa de conversão: 0,5%", "Fotos escuras e título vago"],
            highlightMetric: "1.000 visitas · 0,5%",
          },
          optionB: {
            id: "B",
            label: "Loja B",
            title: "Menos visitas, anúncio afiado",
            details: ["300 visitas na semana", "Taxa de conversão: 4%", "Capa limpa e ficha técnica completa"],
            highlightMetric: "300 visitas · 4%",
          },
          correctOption: "B",
          feedbackCorrect: "Exato! A Loja B fez 12 vendas (4% de 300), mais que o dobro da Loja A (0,5% de 1.000 = 5 vendas). Conversão vence volume vazio!",
          feedbackWrong:
            "Faça a conta: 0,5% de 1.000 são só 5 vendas, enquanto 4% de 300 são 12 vendas! Melhorar o anúncio vale mais do que só correr atrás de cliques.",
        },
      ],
    },

    // ------------------------------------------------------------------------
    // AULA 0.4 · Dicionário do Vendedor — Parte 2: Dinheiro, Lucro e Prazo
    // ------------------------------------------------------------------------
    {
      id: "lesson-0-4",
      code: "0.4",
      title: "Dicionário Parte 2: Lucro e Prazo",
      takeaway: "Faturamento nunca é lucro, e cumprir o prazo de postagem (SLA) é o que protege a visibilidade dos seus anúncios.",
      xpReward: 40,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "0-4-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "DICIONÁRIO · PARTE 2",
          headline: "Faturamento não é dinheiro no bolso",
          paragraphs: [
            "Essa é a confusão que mais quebra iniciantes: o painel do marketplace mostra em letras gigantes o seu faturamento (tudo que o cliente pagou).",
            "Mas o seu lucro real é só o pedaço que sobra depois de pagar o produto, as taxas do canal, a embalagem e o imposto.",
          ],
          visualCard: {
            kind: "breakdown",
            title: "Para onde vai uma venda de R$ 100",
            caption: "Exemplo típico ilustrativo",
            items: [
              { title: "Custo do produto", highlight: "- R$ 45" },
              { title: "Comissão + taxa + embalagem", highlight: "- R$ 22" },
              { title: "Imposto (ex.: 6%)", highlight: "- R$ 6" },
              { title: "Lucro líquido real", highlight: "= R$ 27 (27%)", badge: "Sobra limpa" },
            ],
          },
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "Faturamento é o valor total vendido; Lucro Líquido é o que realmente sobra depois de descontar todos os custos da venda.",
            glossaryTermId: "faturamento-vs-lucro",
          },
        },
        {
          id: "0-4-a2",
          type: "visual_battle",
          skillTag: "precificacao",
          prompt: "Dois vendedores postaram o print do mês no Instagram. Qual deles colocou MAIS lucro real no bolso?",
          optionA: {
            id: "A",
            label: "Loja A",
            title: "Faturamento alto, margem esmagada",
            details: ["Faturou R$ 10.000 no mês", "Briga de preço: margem líquida de 4%", "Embalou 200 pacotes na correria"],
            highlightMetric: "R$ 10.000 · 4% margem",
          },
          optionB: {
            id: "B",
            label: "Loja B",
            title: "Faturamento menor, preço inteligente",
            details: ["Faturou R$ 5.000 no mês", "Kits bem montados: margem líquida de 22%", "Embalou só 65 pacotes com calma"],
            highlightMetric: "R$ 5.000 · 22% margem",
          },
          correctOption: "B",
          feedbackCorrect: "Isso mesmo! A Loja B lucrou R$ 1.100 trabalhando menos, enquanto a Loja A lucrou só R$ 400 correndo três vezes mais.",
          feedbackWrong: "Olhe para a conta final: 4% de R$ 10.000 são apenas R$ 400. Já 22% de R$ 5.000 colocam R$ 1.100 limpos no bolso!",
        },
        {
          id: "0-4-a3",
          type: "quiz",
          skillTag: "precificacao",
          question:
            "Você vendeu R$ 1.000 na primeira semana. Os produtos custaram R$ 450, as taxas e embalagens somaram R$ 200 e o imposto foi R$ 60. Qual foi o seu lucro real?",
          options: [
            "R$ 1.000 — porque tudo caiu na conta da loja.",
            "R$ 550 — descontando apenas o valor dos produtos.",
            "R$ 290 — descontando produto, taxas, embalagem e imposto.",
            "R$ 350 — porque imposto só se paga no fim do ano.",
          ],
          correctIndex: 2,
          feedbackCorrect: "Conta perfeita! R$ 1.000 − R$ 450 − R$ 200 − R$ 60 = R$ 290 de lucro real. Os outros R$ 710 já têm dono.",
          feedbackWrong: "Nunca deixe taxas, embalagem ou imposto de fora da conta: R$ 1.000 menos R$ 710 de custos totais deixam R$ 290 limpos.",
          callout: {
            type: "warning",
            title: "Olho no Prejuízo",
            body: "Gastar o faturamento como se fosse lucro é o caminho mais rápido para vender bastante e quebrar sem dinheiro para repor estoque.",
          },
        },
        {
          id: "0-4-a4",
          type: "mentor_talk",
          speaker: "leo",
          badge: "PRAZO E REPUTAÇÃO",
          headline: "SLA: o relógio que o algoritmo vigia",
          paragraphs: [
            "Toda venda no marketplace vem com um relógio correndo: é o SLA (prazo de postagem). Em muitos canais, o pedido precisa sair no mesmo dia ou em até 24 horas úteis.",
            "Cumprir o prazo não é só educação com o cliente — é o sinal que faz a plataforma empurrar seus anúncios para o topo.",
          ],
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "SLA (Prazo de Postagem) é o tempo máximo que você tem para separar, embalar e entregar o pacote na coleta ou agência sem contar atraso.",
            glossaryTermId: "sla-expedicao",
          },
        },
        {
          id: "0-4-a5",
          type: "quiz",
          skillTag: "logistica",
          question: "Você se distraiu e postou 3 pedidos depois do prazo limite nesta semana. Qual é a consequência direta na plataforma?",
          options: [
            "Nada acontece se o produto chegar inteiro e o cliente não reclamar.",
            "A reputação da conta cai e seus anúncios perdem destaque nas buscas.",
            "O marketplace apenas manda um e-mail de lembrete sem efeito nas vendas.",
            "A plataforma desconta R$ 5 por atraso, mas mantém seu anúncio em primeiro lugar.",
          ],
          correctIndex: 1,
          feedbackCorrect: "Exato! Atrasar a postagem derruba o termômetro da loja e faz o algoritmo esconder seus anúncios — mesmo que o cliente não reclame.",
          feedbackWrong: "No marketplace o algoritmo mede cada hora de atraso automaticamente: a reputação cai e o alcance dos anúncios despenca.",
          callout: {
            type: "takeaway",
            title: "Guarde Isso",
            body: "Lucro protege seu bolso; prazo de postagem protege o alcance da sua loja. Sem os dois, o negócio não fica de pé.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------------
    // AULA 0.5 · Como o Dinheiro Chega (Repasse, MEI e Nota Fiscal)
    // ------------------------------------------------------------------------
    {
      id: "lesson-0-5",
      code: "0.5",
      title: "Como o Dinheiro Chega (Repasse e MEI)",
      takeaway: "O dinheiro do marketplace só libera após a entrega já sem as taxas; e formalizar como MEI destrava notas fiscais e fornecedores.",
      xpReward: 40,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "0-5-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "FLUXO DO DINHEIRO",
          headline: "No marketplace o dinheiro não cai na hora",
          paragraphs: [
            "Mesmo quando o cliente paga no Pix, o marketplace segura o dinheiro como garantia até confirmar que o pacote foi entregue certinho.",
            "Só depois disso o saldo fica disponível para transferência — e ele já chega descontado das comissões e tarifas da venda.",
          ],
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "Repasse é o valor líquido que o marketplace libera para a sua conta bancária após a entrega do pedido e o desconto das taxas.",
            glossaryTermId: "repasse",
          },
        },
        {
          id: "0-5-a2",
          type: "order_steps",
          skillTag: "precificacao",
          prompt: "Ordene o caminho real do dinheiro numa venda de marketplace:",
          correctOrder: [
            "Cliente finaliza o pagamento",
            "Marketplace segura o valor como garantia",
            "Pedido é entregue ao cliente",
            "Saldo líquido é liberado (já sem taxas)",
            "Você transfere para a conta da empresa",
          ],
          feedbackCorrect: "Perfeito! Entender esse tempo de espera evita prometer pagamentos à vista antes de o dinheiro cair de verdade.",
          feedbackWrong: "Lembre-se da regra de segurança: o marketplace segura o valor até a entrega acontecer — só então libera o saldo líquido.",
        },
        {
          id: "0-5-a3",
          type: "xray",
          skillTag: "precificacao",
          scenarioType: "statement",
          prompt: "Você vendeu R$ 2.000 na quinzena, mas só caíram R$ 1.540 no repasse. Toque nos 3 descontos reais que comeram R$ 460!",
          headerTitle: "Extrato de Repasse · Quinzena",
          headerSubtitle: "Vendas brutas: R$ 2.000,00 → Líquido liberado: R$ 1.540,00",
          requiredErrors: 3,
          zones: [
            {
              id: "e1",
              label: "Total pago pelos clientes (20 pedidos)",
              value: "+ R$ 2.000,00",
              isError: false,
              feedback: "Esse é o valor bruto que entrou das compras — não é desconto.",
            },
            {
              id: "e2",
              label: "Comissão do marketplace (16%)",
              value: "- R$ 320,00",
              isError: true,
              feedback: "Desconto 1! A comissão percentual do canal é descontada automaticamente antes do repasse.",
            },
            {
              id: "e3",
              label: "Taxa fixa em itens abaixo da faixa",
              value: "- R$ 60,00",
              isError: true,
              feedback: "Desconto 2! Produtos de ticket baixo sofrem taxa fixa por unidade (o valor exato varia por canal).",
            },
            {
              id: "e4",
              label: "Pedidos entregues no prazo",
              value: "20 de 20 (100% no verde)",
              isError: false,
              feedback: "Isso é indicador de qualidade — ótimo sinal, não gera cobrança.",
            },
            {
              id: "e5",
              label: "Coparticipação de Frete Grátis",
              value: "- R$ 80,00",
              isError: true,
              feedback: 'Desconto 3! O "frete grátis" para o cliente muitas vezes tem parte paga pelo vendedor.',
            },
            {
              id: "e6",
              label: "Saldo líquido disponível para saque",
              value: "= R$ 1.540,00",
              isError: false,
              feedback: "Esse é o resultado final após os 3 descontos (R$ 320 + R$ 60 + R$ 80 = R$ 460).",
            },
          ],
          summaryCallout: {
            type: "shortcut",
            title: "Pulo do Gato",
            body: "Sempre confira o extrato de cada venda nos primeiros meses: é ali que você descobre taxas que esqueceu de colocar no preço.",
          },
        },
        {
          id: "0-5-a4",
          type: "mentor_talk",
          speaker: "leo",
          badge: "FORMALIZAÇÃO",
          headline: "CPF, MEI e Nota Fiscal (NF-e)",
          paragraphs: [
            "Muita gente testa as primeiras vendas no CPF, mas assim que o negócio engrena, abrir um CNPJ (como o MEI) muda o jogo: você compra de distribuidoras oficiais e libera transportadoras mais baratas.",
            "Como as regras e o teto anual do MEI podem ser atualizados por lei, vale conversar com um contador antes de abrir para escolher o enquadramento certo para sua realidade.",
          ],
          visualCard: {
            kind: "comparison",
            title: "Evolução natural da loja",
            items: [
              {
                title: "CPF",
                subtitle: "Serve só para validar os primeiros testes; trava acesso a fornecedores e fretes melhores.",
                highlight: "Teste inicial",
              },
              {
                title: "MEI → ME (Simples)",
                subtitle: "CNPJ formalizado, emissão de NF-e e acesso a distribuidoras e logística profissional.",
                highlight: "Loja de verdade",
              },
            ],
          },
          callout: {
            type: "translate",
            title: "Traduzindo",
            body: "MEI é o CNPJ simplificado para começar formalizado; NF-e é a Nota Fiscal Eletrônica que acompanha o pacote e dá segurança jurídica à venda.",
            glossaryTermId: "mei-e-nfe",
          },
        },
        {
          id: "0-5-a5",
          type: "quiz",
          skillTag: "precificacao",
          question: "Seu primeiro repasse de R$ 500 caiu hoje na conta bancária. Qual é a atitude mais profissional?",
          options: [
            "Comemorar e usar os R$ 500 para pagar contas pessoais, pois a venda já foi paga.",
            "Separar primeiro o valor para repor os produtos vendidos e cobrir impostos/embalagens, e só considerar lucro o que sobrar.",
            "Gastar os R$ 500 inteiros em anúncios pagos antes mesmo de repor o estoque vendido.",
            "Deixar tudo parado na conta pessoal misturado com o salário para facilitar.",
          ],
          correctIndex: 1,
          feedbackCorrect: "Mentalidade de dono! Garantir a reposição do estoque e os custos primeiro é o que mantém a roda girando no azul.",
          feedbackWrong: "Cuidado: dentro desses R$ 500 está o dinheiro de comprar o produto de novo. Se gastar tudo, a loja seca na semana seguinte.",
        },
      ],
    },

    // ------------------------------------------------------------------------
    // CHEFÃO DA FASE 0 · Mentoria Relâmpago da Bia
    // ------------------------------------------------------------------------
    {
      id: "boss-0",
      code: "Chefão 0",
      title: "Mentoria Relâmpago da Bia",
      takeaway: "Você colocou todo o básico em prática ajudando a Bia a evitar os 5 erros clássicos de quem começa do zero.",
      xpReward: 100,
      estimatedMinutes: 5,
      kind: "boss",
      bossConfig: {
        startReputationPct: 50,
        winReputationPct: 70,
        correctDeltaPct: 15,
        wrongDeltaPct: -15,
        medalId: "medal-primeiros-passos",
        medalTitle: "Primeiros Passos",
      },
      activities: [
        {
          id: "boss-0-intro",
          type: "mentor_talk",
          speaker: "leo",
          badge: "CHEFÃO DA FASE 0",
          headline: "Sua amiga Bia precisa da sua ajuda!",
          paragraphs: [
            "A Bia faz bolsas artesanais incríveis e quer começar a vender pela internet esta semana. Ela mandou várias dúvidas no seu WhatsApp.",
            "Sua barra de confiança começa em 50% e precisa chegar a 70% para conquistar a medalha Primeiros Passos. Bora lá!",
          ],
          callout: {
            type: "shortcut",
            title: "Regra do Chefão",
            body: "Cada orientação certa sobe +15% na confiança da Bia; cada deslize tira -15%. Mostre que você já domina o básico!",
          },
        },
        {
          id: "boss-0-r1",
          type: "client_chat",
          skillTag: "basico",
          characterId: "bia",
          characterName: "Bia",
          characterRole: "Amiga começando a vender bolsas",
          contextBanner: "WhatsApp da Bia · Dúvidas 1 e 2 de 5",
          rounds: [
            {
              id: "bia-r1",
              incomingMessage:
                "Amigo(a), tô animada! Um conhecido cobrou R$ 3.000 pra fazer meu site próprio antes de eu vender a primeira bolsa. Pago logo ou começo de outro jeito?",
              options: [
                {
                  id: "b1-opt1",
                  text: "Paga os R$ 3.000 logo! Site próprio não tem comissão, então vai vender sozinho no primeiro dia.",
                  isCorrect: false,
                  characterReaction: "Ué, mas se ninguém conhece meu site, quem vai entrar lá? Acho que vou gastar tudo sem vender...",
                  feedback: "Site próprio sem verba de divulgação começa vazio. Melhor validar primeiro onde já existem compradores.",
                },
                {
                  id: "b1-opt2",
                  text: "Segura esse dinheiro! Começa num marketplace (como ML ou Shopee) pra validar suas bolsas onde já tem milhões de compradores buscando.",
                  isCorrect: true,
                  characterReaction: "Que alívio! Economizei R$ 3.000 logo de cara e já posso anunciar ainda esta semana!",
                  feedback: "Boa! Começar no marketplace reduz o risco inicial e acelera as primeiras vendas.",
                },
                {
                  id: "b1-opt3",
                  text: "Não vende online não, é muito complicado. Fica só vendendo na feira do bairro.",
                  isCorrect: false,
                  characterReaction: "Poxa, mas eu queria justamente alcançar clientes fora do meu bairro!",
                  feedback: "O e-commerce existe justamente para multiplicar o alcance além do bairro com segurança.",
                },
              ],
            },
            {
              id: "bia-r2",
              incomingMessage:
                'Fui comprar 50 metros de tecido na distribuidora com meu CNPJ e o vendedor disse que lá eles só fazem venda "B2B". O que é isso?',
              options: [
                {
                  id: "b2-opt1",
                  text: "Significa venda de empresa para empresa — perfeito para comprar matéria-prima no atacado.",
                  isCorrect: true,
                  characterReaction: "Aaaah! Agora fez total sentido porque ele pediu meu CNPJ!",
                  feedback: "Certíssimo! B2B (Business to Business) é negociação entre empresas, geralmente com preço melhor de atacado.",
                },
                {
                  id: "b2-opt2",
                  text: "Significa que eles entregam direto na casa do seu cliente final (dropshipping).",
                  isCorrect: false,
                  characterReaction: "Ué, mas eu só queria comprar o rolo de tecido pra eu mesma costurar as bolsas!",
                  feedback: "B2B é empresa vendendo para empresa; enviar direto ao cliente final sem estoque é dropshipping.",
                },
                {
                  id: "b2-opt3",
                  text: 'Significa "Básico para Básico", uma tabela só para quem ainda vende no CPF.',
                  isCorrect: false,
                  characterReaction: "Estranho... ele falou justamente o contrário, que precisava ser empresa!",
                  feedback: "Lembre da tradução: B = Business (empresa), 2 = para → B2B é empresa para empresa.",
                },
              ],
            },
          ],
        },
        {
          id: "boss-0-r3",
          type: "quiz",
          skillTag: "precificacao",
          question: 'Uma semana depois, a Bia manda um áudio super feliz: "Vendi 10 bolsas a R$ 100! Lucrei R$ 1.000 limpinhos!". Qual é a orientação certa?',
          options: [
            '"Parabéns! Pode sacar os R$ 1.000 e comemorar, porque bolsa artesanal não tem custo fixo."',
            '"Calma, Bia: R$ 1.000 é o seu faturamento! Ainda precisa descontar tecido, taxas do marketplace, embalagem e imposto pra saber o lucro real."',
            '"Na verdade você lucrou R$ 500, porque no e-commerce o lucro é sempre exatamente metade do valor vendido."',
            '"Você só vai saber o lucro quando vender 100 bolsas no mês."',
          ],
          correctIndex: 1,
          feedbackCorrect: "Excelente! Explicar a diferença entre faturamento e lucro logo na primeira semana salva o negócio da Bia.",
          feedbackWrong: "Atenção: R$ 1.000 é faturamento bruto — o lucro real só aparece depois de tirar material, embalagem, taxas e imposto.",
        },
        {
          id: "boss-0-r4",
          type: "client_chat",
          skillTag: "basico",
          characterId: "bia",
          characterName: "Bia",
          characterRole: "Amiga organizando a loja",
          contextBanner: "WhatsApp da Bia · Dúvidas finais (4 e 5 de 5)",
          rounds: [
            {
              id: "bia-r4",
              incomingMessage:
                "Tô cadastrando minha bolsa principal: ela existe em 3 cores (preta, caramelo e verde) e 2 tamanhos (P e M). Posso colocar 1 código SKU só pra todas?",
              options: [
                {
                  id: "b4-opt1",
                  text: "Pode sim! Como é o mesmo modelo de bolsa, 1 SKU resolve tudo.",
                  isCorrect: false,
                  characterReaction: "Hum... mas se vender a verde P, como o sistema vai saber qual cor diminuir do estoque?",
                  feedback: "Cada combinação de cor e tamanho precisa de um SKU único para evitar furo de estoque.",
                },
                {
                  id: "b4-opt2",
                  text: "Não! Cria 6 SKUs diferentes (3 cores × 2 tamanhos), assim cada variação tem controle certinho de estoque.",
                  isCorrect: true,
                  characterReaction: "Genial! Já vou criar BOL-P-PT, BOL-M-PT e assim por diante. Zero bagunça!",
                  feedback: "Mandou muito! 3 cores × 2 tamanhos = 6 SKUs exclusivos.",
                },
                {
                  id: "b4-opt3",
                  text: "Cria só 3 SKUs (um por cor) e escolhe o tamanho na hora de embalar.",
                  isCorrect: false,
                  characterReaction: "Mas e se acabar o tamanho M e o anúncio continuar vendendo? Vai dar cancelamento!",
                  feedback: "Tanto cor quanto tamanho mudam o estoque físico — os dois precisam entrar na conta de SKUs.",
                },
              ],
            },
            {
              id: "bia-r5",
              incomingMessage:
                "SOCORRO! Uma cliente pagou no Pix ontem, já postei a bolsa hoje cedo e o dinheiro não caiu na minha conta do banco. Levei golpe?!",
              options: [
                {
                  id: "b5-opt1",
                  text: "Respira, Bia! Não é golpe: no marketplace existe o repasse — o dinheiro fica retido por segurança e libera depois que o pacote é entregue.",
                  isCorrect: true,
                  characterReaction: "Ufaaa! Meu coração até voltou a bater normal. Obrigada pela aula de hoje, você salvou minha loja!",
                  feedback: "Fechou com chave de ouro! Entender o prazo de repasse traz tranquilidade e ajuda a planejar o caixa.",
                },
                {
                  id: "b5-opt2",
                  text: "Cancela a entrega correndo nos Correios, porque pagamento em Pix tem que cair no banco na mesma hora.",
                  isCorrect: false,
                  characterReaction: "Nossa, mas se eu cancelar vou derrubar minha reputação logo na primeira venda!",
                  feedback: "Nunca cancele por isso: o Pix vai para a conta intermediária do marketplace e só é repassado após a entrega.",
                },
                {
                  id: "b5-opt3",
                  text: "Manda mensagem pedindo para a cliente fazer outro Pix direto pra sua chave pessoal.",
                  isCorrect: false,
                  characterReaction: "Mas ela já pagou na plataforma! Ela vai achar que EU estou dando golpe!",
                  feedback: "Pedir pagamento por fora viola as regras do canal e assusta o comprador — o dinheiro está seguro no repasse.",
                },
              ],
            },
          ],
          callout: {
            type: "takeaway",
            title: "Fase 0 Concluída!",
            body: "Você desbloqueou a medalha Primeiros Passos e já domina o vocabulário essencial. Agora partiu escolher produto e precificar no azul na Fase 1!",
          },
        },
      ],
    },
  ],
};
