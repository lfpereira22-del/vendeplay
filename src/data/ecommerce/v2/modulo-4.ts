/**
 * MÓDULO 4 · DOMINANDO OS CANAIS DE VENDA (Beta 2.0 · Sprint 3B)
 * Versão do phase2.ts do spec com as correções da revisão. Quem converte para
 * o motor é src/data/ecommerce/modulo-4.ts: a 4.4 mantém o id antigo "3-4" e o
 * Desafio de Escala 1 (./desafios.ts) continua no fim do módulo.
 * No spec, as aulas 4.2 em diante são Pro (fica para a Sprint 4).
 * Valores de taxas são EXEMPLOS didáticos.
 */
import type { V2Module } from "@/lib/content/v2";

export const MODULE_4: V2Module = {
  id: "m4",
  phaseId: "phase-2",
  order: 4,
  title: "Módulo 4 · Dominando os Canais de Venda",
  subtitle: "Regras reais de Mercado Livre, Shopee, vídeo curto e estratégia multicanal",
  access: "partial",
  lessons: [
    // ------------------------------------------------------------------ 4.1
    {
      id: "lesson-4-1",
      code: "4.1",
      access: "free",
      title: "Mercado Livre: 10 Vendas e Catálogo",
      takeaway: "As 10 primeiras vendas sem atraso ligam o termômetro, e no Catálogo vence o melhor conjunto de preço, entrega e reputação.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m4-1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Mercado Livre",
          headline: "Como sair da conta sem cor e ligar o termômetro verde",
          paragraphs: [
            "Toda conta nova no Mercado Livre começa sem cor no termômetro, e muitos clientes ficam com o pé atrás até você completar as **10 primeiras vendas** entregues sem atraso nem reclamação.",
            "Outro segredo é o **Catálogo**: uma página única em que vários vendedores disputam o botão principal de compra. Nem sempre vence o mais barato: vence o melhor conjunto de preço, entrega rápida e reputação.",
          ],
          visualCard: {
            kind: "comparison",
            title: "Clássico × Premium no Mercado Livre",
            caption: "As comissões variam por categoria",
            items: [
              { title: "Anúncio Clássico", subtitle: "Comissão menor; o comprador parcela com juros", highlight: "Melhor em ticket baixo" },
              { title: "Anúncio Premium", subtitle: "Comissão maior; oferece parcelamento sem juros e mais exposição", highlight: "Forte em ticket alto" },
            ],
          },
          callout: {
            type: "translate",
            glossaryTermId: "buy-box",
            body: "**Catálogo** (ou Buy Box) é a disputa pelo botão principal de compra na página oficial de um produto. Entrega rápida e termômetro verde pesam tanto quanto o preço.",
          },
        },
        {
          id: "m4-1-a2",
          type: "order_steps",
          skillTag: "anuncios",
          prompt: "Coloque em ordem o plano seguro para conquistar as 10 primeiras vendas no Mercado Livre:",
          correctOrder: [
            "Publicar anúncios completos com preço competitivo e no azul",
            "Ter o estoque na mão para postar no mesmo dia",
            "Divulgar o link para os seus contatos e redes (sem compras falsas)",
            "Embalar com capricho e postar dentro do prazo",
            "Com o termômetro verde, acelerar os anúncios que mais vendem",
          ],
          feedbackCorrect: "Plano limpo e seguro! Divulgação de verdade + entrega impecável ligam o verde rápido, sem arriscar a conta.",
          feedbackWrong:
            "Comece pelo anúncio pronto e no azul com estoque na mão, depois traga as primeiras vendas de forma legítima, entregue impecável e só então acelere.",
          callout: {
            type: "warning",
            body: "Nunca simule compras falsas para subir o termômetro: o marketplace cruza endereço, aparelho e forma de pagamento e pode **suspender a conta**.",
          },
        },
        {
          id: "m4-1-a3",
          type: "quiz",
          skillTag: "anuncios",
          question:
            "No Catálogo, você vende uma cafeteira a R$ 192 no Full, com termômetro verde-escuro. Um rival vende a R$ 189, com envio lento e termômetro amarelo. Quem tende a ganhar o botão de compra?",
          options: [
            "Você, a R$ 192: entrega rápida e reputação verde costumam vencer uma diferença pequena de preço",
            "O rival, a R$ 189: no Catálogo, o menor preço sempre leva o botão de compra",
            "O rival, porque contas amarelas ganham um empurrão para se recuperar",
            "Quem publicou primeiro no Catálogo, independentemente de preço ou entrega",
          ],
          correctIndex: 0,
          feedbackCorrect: "Exato! O comprador quer receber rápido e sem dor de cabeça, e por isso o Catálogo premia entrega ágil e conta saudável.",
          feedbackWrong: "O Catálogo não é só guerra de centavos: prazo de entrega, frete e termômetro verde fazem você ganhar mesmo cobrando um pouco mais.",
        },
        {
          id: "m4-1-a4",
          type: "visual_battle",
          skillTag: "precificacao",
          prompt: "Você vende uma parafusadeira profissional de R$ 289 (ticket alto). Qual tipo de anúncio costuma dar MAIS lucro no mês?",
          optionA: {
            id: "A",
            label: "Anúncio A",
            title: "Só Clássico (parcela com juros)",
            details: ["Comissão menor (ex.: 14%)", "Cliente desiste ao ver juros altos em 6x", "Vende 12 unidades por mês"],
            highlightMetric: "12 vendas/mês",
          },
          optionB: {
            id: "B",
            label: "Anúncio B",
            title: "Premium com o preço recalculado",
            details: [
              "Parcelamento sem juros já dentro do preço",
              "Muito mais cliques e vendas em ticket alto",
              "Vende 26 unidades por mês com a margem protegida",
            ],
            highlightMetric: "26 vendas/mês",
          },
          correctOption: "B",
          feedbackCorrect:
            "Isso aí! Em ticket alto, o brasileiro compra pela parcela sem juros. Com o preço recalculado para a comissão do Premium, o volume maior dá mais lucro no mês.",
          feedbackWrong: "Em produtos mais caros, o parcelamento sem juros destrava a compra, desde que a comissão maior do Premium entre na conta do preço.",
        },
      ],
    },

    // ------------------------------------------------------------------ 4.2
    {
      id: "lesson-4-2",
      code: "4.2",
      title: "Shopee: Campanhas e Frete Grátis",
      takeaway: "Na Shopee o cliente ama cupom e frete grátis, mas empilhar promoções sem recalcular o preço zera a margem na hora.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m4-2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Shopee na Prática",
          headline: "O jogo da Shopee: cupom, frete e atenção redobrada na margem",
          paragraphs: [
            "O público da Shopee adora caçar cupom de frete grátis, oferta relâmpago e combo “leve mais por menos”. Por isso, entrar no **programa de frete grátis** costuma multiplicar os pedidos.",
            "Mas atenção: além da comissão extra do programa (que muda conforme a regra da plataforma), se você ligar 3 promoções ao mesmo tempo sem travar o desconto, elas se somam e você **paga para vender**!",
          ],
          callout: {
            type: "warning",
            body: "Cupom da loja + oferta relâmpago + desconto de combo podem cair **no mesmo carrinho**. Simule sempre o desconto máximo antes de ativar.",
          },
        },
        {
          id: "m4-2-a2",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "Com o frete grátis ativado (comissão total de 20% + R$ 4 de taxa fixa + 6% de imposto), um kit de 2 tapetes custa R$ 34 + R$ 3 de embalagem. Ajuste o preço para ter 18% de margem ou mais, abaixo de R$ 89,90!",
          productLabel: "Kit 2 Tapetes de Cozinha",
          productArt: "rug",
          productCost: 34,
          commissionPct: 20,
          fixedFee: 4,
          taxPct: 6,
          packagingAndShipping: 3,
          minPrice: 50,
          maxPrice: 105,
          step: 1,
          initialPrice: 64,
          targetMarginMinPct: 18,
          maxCompetitorPrice: 89.9,
          disclaimerNote: "Percentuais de exemplo: confira sempre a tabela atual na central do vendedor da Shopee.",
          feedbackSuccess: "Perfeito! Entre R$ 74 e R$ 89 você absorve os 20% do frete grátis e ainda guarda de 18% a 28% de margem.",
          feedbackTooLow: "Abaixo de R$ 74, a comissão de 20% + a taxa fixa deixam a margem menor que 18%. Suba o preço!",
          feedbackTooHigh: "Boa margem, mas passou R$ 89,90. Fique entre R$ 74 e R$ 89 para continuar vendendo bem na Shopee.",
        },
        {
          id: "m4-2-a3",
          type: "xray",
          skillTag: "precificacao",
          scenarioType: "dashboard",
          prompt: "Raio-X das Promoções: uma loja vendeu 50 pedidos numa data dupla (11.11) e fechou no prejuízo! Toque nos 3 descontos empilhados no painel.",
          headerTitle: "Promoções da loja · Campanha 11.11",
          headerSubtitle: "Encontre os 3 acúmulos que destruíram a margem de 20%",
          requiredErrors: 3,
          zones: [
            {
              id: "sh1",
              label: "Programa de frete grátis",
              value: "Ativo e já embutido no preço de R$ 79,90",
              isError: false,
              feedback: "Certinho: se já está previsto no preço, o programa ajuda a vender mais no azul.",
            },
            {
              id: "sh2",
              label: "Oferta relâmpago da loja",
              value: "15% OFF direto no preço, sem folga na margem",
              isError: true,
              feedback: "Excesso 1! 15% de desconto num produto com 20% de margem já corta mais da metade do lucro de cada venda.",
            },
            {
              id: "sh3",
              label: "Cupom de seguidor + cupom da loja",
              value: "10% OFF extra, sem valor mínimo de pedido",
              isError: true,
              feedback: "Excesso 2! Sem pedido mínimo, o cupom somou com a oferta relâmpago: 25% de desconto quase zera o lucro.",
            },
            { id: "sh4", label: "Foto de capa", value: "Kit completo em fundo limpo", isError: false, feedback: "Ótima prática visual, não é erro." },
            {
              id: "sh5",
              label: "Combo “Leve 2, ganhe 8% OFF”",
              value: "Ligado no mesmo produto que já estava em oferta relâmpago",
              isError: true,
              feedback: "Excesso 3! Com 3 descontos empilhados, cada venda dá prejuízo: o dia recorde fechou uns R$ 175 no vermelho.",
            },
          ],
          summaryCallout: {
            type: "shortcut",
            body: "Use cupom da loja **sempre com valor mínimo acima do ticket médio** (ticket de R$ 70 → cupom de R$ 5 acima de R$ 110). Assim o cupom puxa o cliente a levar 2 itens!",
          },
        },
        {
          id: "m4-2-a4",
          type: "quiz",
          skillTag: "anuncios",
          question:
            "Muitas lojas campeãs na Shopee têm 1 produto “isca”: muito procurado, margem mais justa e centenas de avaliações 5★. Qual é a função dele?",
          options: [
            "Ter o maior desconto da loja, mesmo no prejuízo, para virar o mais vendido",
            "Ser o único produto com frete grátis, para a loja pagar menos comissão",
            "Ficar sempre em oferta relâmpago, para a loja aparecer nas campanhas",
            "Trazer visitas para a loja e puxar outros produtos de margem maior no mesmo carrinho",
          ],
          correctIndex: 3,
          feedbackCorrect:
            "Estratégia afiada! O cliente entra pelo produto isca, completa o valor do frete grátis e leva mais 1 ou 2 itens lucrativos no mesmo pacote.",
          feedbackWrong:
            "O produto isca não dá prejuízo: ele gira rápido no azul (com margem de uns 10% a 12%) para trazer visitas e puxar itens complementares.",
        },
      ],
    },

    // ------------------------------------------------------------------ 4.3
    {
      id: "lesson-4-3",
      code: "4.3",
      title: "Vídeo Curto e Afiliados",
      takeaway:
        "No TikTok Shop, Shopee Vídeo e Reels o cliente compra por descoberta: gancho nos 3 primeiros segundos, demonstração real e criadores afiliados.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m4-3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Social Commerce",
          headline: "Compra por busca × compra por descoberta",
          paragraphs: [
            "No Mercado Livre o cliente já sabe o que quer e digita na busca. No TikTok Shop, Shopee Vídeo e Reels é o contrário: a pessoa está rolando o feed, vê um vídeo de 15 segundos resolvendo um problema real e compra na hora.",
            "E você não precisa virar influenciador: nos **programas de afiliados**, criadores gravam vídeos do seu produto e só ganham comissão quando a venda acontece.",
          ],
          visualCard: {
            kind: "comparison",
            title: "Dois motores diferentes de venda",
            items: [
              {
                title: "Busca (marketplace, Google)",
                subtitle: "O cliente já quer comprar; vence quem tem melhor título, capa e entrega",
                highlight: "Intenção pronta",
              },
              { title: "Descoberta (vídeo curto)", subtitle: "O vídeo desperta o desejo mostrando o “antes e depois” em ação", highlight: "Alcance orgânico" },
            ],
          },
          callout: {
            type: "translate",
            glossaryTermId: "social-commerce",
            body: "**Social commerce** é vender direto dentro de vídeos curtos e lives (TikTok Shop, Shopee Vídeo, Reels), sem tirar o cliente da tela.",
          },
        },
        {
          id: "m4-3-a2",
          type: "visual_battle",
          skillTag: "anuncios",
          prompt: "Você vai postar um vídeo curto vendendo um mini aspirador de mesa. Qual abertura segura a atenção e vende mais?",
          optionA: {
            id: "A",
            label: "Vídeo A",
            title: "O problema nos 3 primeiros segundos",
            details: [
              "Já começa limpando farelo do teclado",
              "Mostra o reservatório cheio de poeira saindo fácil",
              "Texto curto: “Adeus farelo no teclado · link no carrinho”",
            ],
            highlightMetric: "Prende e gera clique",
          },
          optionB: {
            id: "B",
            label: "Vídeo B",
            title: "Produto parado girando com música",
            details: ["Começa com o logo da loja por 4 segundos", "Aspirador girando devagar na mesa limpa", "Legenda genérica: “Compre já na nossa loja!”"],
            highlightMetric: "A maioria pula antes de 3 s",
          },
          correctOption: "A",
          feedbackCorrect: "Na mosca! No vídeo curto, a prova visual acontecendo nos 3 primeiros segundos é o que faz o dedo parar de rolar.",
          feedbackWrong:
            "Abertura com logo ou produto parado perde quase toda a audiência nos primeiros segundos. Comece direto na ação, resolvendo o problema!",
        },
        {
          id: "m4-3-a3",
          type: "order_steps",
          skillTag: "anuncios",
          prompt: "Coloque em ordem a fórmula de 4 etapas de um vídeo curto que vende:",
          correctOrder: [
            "Gancho visual mostrando o problema nos 3 primeiros segundos",
            "Demonstração real do produto resolvendo o problema",
            "Resposta à maior dúvida (tamanho, bateria ou resistência)",
            "Chamada direta para o carrinho do vídeo",
          ],
          feedbackCorrect: "Estrutura limpa e repetível! Dá pra usar esses 4 passos em qualquer produto que se possa demonstrar.",
          feedbackWrong: "Primeiro prenda a atenção com o problema, depois mostre funcionando, tire a dúvida principal e feche chamando para o carrinho.",
        },
        {
          id: "m4-3-a4",
          type: "quiz",
          skillTag: "ads",
          question:
            "Por que trabalhar com criadores afiliados (pagando, por exemplo, 10% só por venda confirmada) é seguro para o caixa de quem está crescendo?",
          options: [
            "Porque o afiliado paga o frete do cliente com a comissão dele",
            "Porque venda de afiliado não paga comissão do canal nem imposto",
            "Porque você só paga quando a venda acontece, desde que os 10% caibam na sua margem",
            "Porque o afiliado é obrigado a postar pelo menos um vídeo por dia",
          ],
          correctIndex: 2,
          feedbackCorrect: "Exato! Diferente do anúncio pago adiantado, no afiliado você paga por resultado. Só precisa colocar a comissão na conta do preço!",
          feedbackWrong:
            "A vantagem do afiliado é pagar só por venda concluída (pouco risco pro caixa). Mas a comissão SEMPRE precisa caber na sua precificação.",
        },
      ],
    },

    // ------------------------------------------------------------------ 4.4
    {
      id: "lesson-4-4",
      code: "4.4",
      title: "Estratégia Multicanal sem Caos",
      takeaway:
        "Cada canal tem o seu tipo de produto: valide no canal 1 e só então leve os campeões para o canal 2, com estoque integrado e preço recalculado.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m4-4-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Mapa dos Canais",
          image: "/images/pill-multicanal.webp",
          headline: "Não tente estar em 6 lugares no primeiro mês",
          paragraphs: [
            "Um erro comum é abrir conta no Mercado Livre, Shopee, Amazon, Magalu, TikTok e loja própria na mesma semana, sem dominar nenhum e errando preço e estoque em todos.",
            "Quem cresce de verdade escolhe **1 canal principal** que combina com o produto, valida vendas constantes e só então leva os campeões para o 2º canal.",
          ],
          visualCard: {
            kind: "checklist",
            title: "Onde cada tipo de produto brilha mais",
            items: [
              { title: "Mercado Livre e Amazon", subtitle: "Busca específica, ticket médio e alto, ferramentas, eletrônicos e entrega rápida" },
              { title: "Shopee", subtitle: "Ticket acessível, kits, moda, casa, itens de impulso e campanhas com cupom" },
              { title: "TikTok Shop e Reels", subtitle: "Produtos visuais, “antes e depois”, beleza e acessórios que se demonstram" },
            ],
          },
          callout: {
            type: "takeaway",
            body: "Domine 1 canal até rodar no automático. Depois leve só os campeões, **sempre recalculando o preço** para as taxas do novo canal.",
          },
        },
        {
          id: "m4-4-a2",
          type: "quiz",
          skillTag: "basico",
          question:
            "Você vende uma escova elétrica de limpeza de R$ 79 que faz um “antes e depois” impressionante em azulejo e tênis. Qual dupla de canais acelera mais esse produto?",
          options: [
            "Loja própria e Google, onde o cliente pesquisa o modelo exato",
            "Vídeo curto (TikTok Shop, Reels) + Shopee, onde casa e utilidades vendem por impulso",
            "Só a Amazon, porque produto barato vende melhor com entrega no dia seguinte",
            "Marketplace de atacado, vendendo para lojas de produtos de limpeza",
          ],
          correctIndex: 1,
          feedbackCorrect: "Leitura perfeita! Produto com “efeito uau” explode em vídeo curto e vende muito bem na Shopee.",
          feedbackWrong: "Pense em como o cliente descobre o produto: itens de “antes e depois” têm vantagem enorme em vídeo curto e na Shopee.",
        },
        {
          id: "m4-4-a3",
          type: "quiz",
          skillTag: "gestao",
          question: "Sobrou 1 unidade e ela vendeu no Mercado Livre e na Shopee no mesmo minuto. Sem um sistema que integre o estoque, o que acontece?",
          options: [
            "Um dos pedidos vira cancelamento e derruba a sua reputação",
            "O marketplace resolve sozinho e cancela sem afetar ninguém",
            "Os dois clientes recebem, porque o fornecedor manda mais uma",
            "O segundo pedido espera você repor, sem problema nenhum",
          ],
          correctIndex: 0,
          feedbackCorrect:
            "Exato. Um cliente fica sem produto e a sua reputação leva um cancelamento. O sistema integrado baixa o estoque em todos os canais na hora.",
          feedbackWrong: "Ninguém resolve por você: um dos pedidos vai ser cancelado e a culpa cai na sua reputação. Integrar o estoque evita isso.",
          callout: {
            type: "translate",
            glossaryTermId: "erp",
            body: "**ERP** é o sistema que junta estoque, pedidos e notas de todos os canais num lugar só: vendeu num, o estoque baixa em todos.",
          },
        },
        {
          id: "m4-4-a4",
          type: "order_steps",
          skillTag: "gestao",
          prompt: "Ordene o jeito seguro de abrir um 2º canal sem bagunçar estoque nem margem:",
          correctOrder: [
            "Validar vendas constantes e operação redonda no 1º canal",
            "Recalcular o preço com as taxas do 2º canal",
            "Integrar o estoque num sistema só, com o mesmo SKU",
            "Subir primeiro só os produtos campeões",
            "Medir margem e prazo de entrega nos primeiros 30 dias",
          ],
          feedbackCorrect: "Roteiro de profissional! Levar só os campeões, com SKU único e preço recalculado, faz o 2º canal já nascer lucrando.",
          feedbackWrong:
            "Nunca copie preço nem suba 100 itens de uma vez: valide o canal 1 → recalcule as taxas → integre o estoque → suba os campeões → meça 30 dias.",
        },
      ],
    },

    // ------------------------------------------------------------ CHEFÃO
    {
      id: "boss-4",
      code: "Chefão",
      title: "Lançamento Multicanal",
      takeaway: "Você fechou parceria com uma criadora afiliada, precificou certo na Shopee e limpou os erros do lançamento.",
      xpReward: 150,
      estimatedMinutes: 5,
      kind: "boss",
      bossConfig: {
        startReputationPct: 50,
        winReputationPct: 70,
        correctDeltaPct: 15,
        wrongDeltaPct: -15,
        medalId: "m4-mestre-dos-canais",
        medalTitle: "Mestre dos Canais",
      },
      activities: [
        {
          id: "m4-boss-a0",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Chefão do Módulo 4",
          headline: "Hora de colocar a loja para rodar em 3 canais!",
          paragraphs: [
            "Seu kit organizador já vende bem no Mercado Livre e agora vai estrear na Shopee e em vídeos curtos com uma criadora afiliada.",
            "Negocie a comissão, feche o preço e limpe os erros do painel de lançamento. Cada acerto vale +15%; chegue a 70% para ganhar a medalha **Mestre dos Canais**!",
          ],
          callout: {
            type: "shortcut",
            body: "Cada canal tem a sua matemática. Proteja a margem em todos eles **antes** de apertar o botão de publicar!",
          },
        },
        {
          id: "m4-boss-a1",
          type: "client_chat",
          skillTag: "ads",
          characterId: "paula",
          characterName: "Paula Organiza",
          characterRole: "Criadora de vídeos de organização",
          contextBanner: "Parceria de afiliada · TikTok Shop e Shopee Vídeo",
          rounds: [
            {
              id: "comissao",
              incomingMessage:
                "Oi! Amei o kit organizador de vocês e quero gravar para o meu perfil de organização da casa. Vocês pagam 25% de comissão ou R$ 500 fixos adiantados?",
              options: [
                {
                  id: "comissao-a",
                  text: "Fechado nos 25%! Quanto maior a comissão, mais você vai postar.",
                  isCorrect: false,
                  characterReaction: "Oba, perfeito! Começo amanhã!",
                  feedback:
                    "Cuidado! 25% de afiliada + 20% do canal + 6% de imposto já dão prejuízo em cada venda. Um vídeo viral viraria o maior prejuízo do mês.",
                },
                {
                  id: "comissao-b",
                  text: "Não trabalhamos com vídeo curto, só com foto. Obrigado!",
                  isCorrect: false,
                  characterReaction: "Que pena, eu ia mostrar o kit para 40 mil pessoas que adoram organização!",
                  feedback: "Recusar uma criadora do seu nicho, pagando só por venda confirmada, é deixar venda orgânica na mesa.",
                },
                {
                  id: "comissao-c",
                  text: "Adoramos o seu conteúdo! Pagamos 8% por venda confirmada e mandamos 1 kit pra você mostrar o “antes e depois” da geladeira logo no começo.",
                  isCorrect: true,
                  characterReaction: "Amei! Com o kit em mãos eu gravo um antes e depois real da minha geladeira essa semana!",
                  feedback: "Negociação impecável! Amostra de baixo custo, comissão de 8% que cabe na margem e o gancho visual já combinado.",
                },
              ],
            },
          ],
        },
        {
          id: "m4-boss-a2",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "Agora feche a conta na Shopee com frete grátis (20% de comissão + R$ 4 de taxa fixa + 6% de imposto) MAIS os 8% da afiliada. O kit custa R$ 30 + R$ 3 de embalagem. Chegue a 16% de margem ou mais, abaixo de R$ 89,90!",
          productLabel: "Kit Organizador",
          productArt: "organizer",
          productCost: 30,
          commissionPct: 20,
          fixedFee: 4,
          taxPct: 6,
          packagingAndShipping: 3,
          adsPct: 8,
          adsLabel: "Afiliada",
          minPrice: 55,
          maxPrice: 115,
          step: 1,
          initialPrice: 68,
          targetMarginMinPct: 16,
          maxCompetitorPrice: 89.9,
          disclaimerNote: "A comissão da afiliada entra como custo sobre cada venda, igual à do canal.",
          feedbackSuccess:
            "Conta à prova de vídeo viral! Entre R$ 74 e R$ 89, mesmo que a Paula venda 200 kits num dia, você lucra de 16% a 24% em cada pedido.",
          feedbackTooLow:
            "Com 20% do canal + 6% de imposto + 8% da afiliada (34% sobre cada venda), a margem fica abaixo de 16%. A conta fecha a partir de R$ 74.",
          feedbackTooHigh: "Passou R$ 89,90. Fique entre R$ 74 e R$ 89 para o vídeo vender muito com a margem segura.",
        },
        {
          id: "m4-boss-a3",
          type: "xray",
          skillTag: "gestao",
          scenarioType: "dashboard",
          prompt: "Última revisão antes de publicar o lançamento! Toque nos 3 erros escondidos no painel:",
          headerTitle: "Painel de Lançamento · ML + Shopee + Vídeo",
          headerSubtitle: "Corrija os 3 erros antes de ir ao ar",
          requiredErrors: 3,
          zones: [
            {
              id: "b4z1",
              label: "Preço na Shopee",
              value: "Copiou o preço do Mercado Livre, sem contar a comissão do frete grátis",
              isError: true,
              feedback: "Erro 1! Cada canal tem a sua tabela: copiar o preço sem recalcular derruba a margem.",
            },
            {
              id: "b4z2",
              label: "SKU nos 3 canais",
              value: "ORG-KIT2-TP igual no ML, na Shopee e no TikTok",
              isError: false,
              feedback: "Excelente! O mesmo SKU em todos os canais deixa a loja pronta para o estoque integrado.",
            },
            {
              id: "b4z3",
              label: "Cupons na Shopee",
              value: "Cupom de 12% OFF sem mínimo + oferta relâmpago ligados juntos",
              isError: true,
              feedback: "Erro 2! Descontos empilhados sem valor mínimo podem zerar o lucro do lançamento.",
            },
            {
              id: "b4z4",
              label: "Anúncio no Mercado Livre",
              value: "Ficha técnica de medidas e material em branco",
              isError: true,
              feedback: "Erro 3! Sem ficha técnica completa, o anúncio perde relevância e some dos filtros.",
            },
            {
              id: "b4z5",
              label: "Estoque do lançamento",
              value: "40 kits conferidos e caixas prontas na bancada",
              isError: false,
              feedback: "Perfeito! Estoque pronto garante postagem no mesmo dia e protege o termômetro.",
            },
          ],
        },
        {
          id: "m4-boss-a4",
          type: "quiz",
          skillTag: "gestao",
          question: "Qual é o sinal mais claro de que a sua loja está pronta para abrir um novo canal de vendas com segurança?",
          options: [
            "O 1º canal ainda não vendeu, e você acha que a culpa é da plataforma",
            "Você acabou de abrir o CNPJ e quer publicar tudo em 5 canais no mesmo dia",
            "O 1º canal já tem campeões no azul, envio no prazo e estoque controlado por SKU",
            "O fornecedor ofereceu desconto para você comprar o dobro de estoque",
          ],
          correctIndex: 2,
          feedbackCorrect: "Medalha Mestre dos Canais! Expandir o que já funciona no azul multiplica o resultado sem multiplicar o caos.",
          feedbackWrong: "Outro canal não conserta anúncio ruim nem preço errado. Valide a engrenagem no canal 1 e depois leve os campeões.",
          callout: {
            type: "takeaway",
            title: "Fase 2 concluída!",
            body: "Você conquistou a medalha **Mestre dos Canais**! Quer números de quem já vende todo dia? O **Desafio de Escala 1** está logo abaixo. Na Fase 3, você blinda expedição e reputação.",
          },
        },
      ],
    },
  ],
};
