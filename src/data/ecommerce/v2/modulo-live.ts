/**
 * MÓDULO BÔNUS · LIVE COMMERCE (Beta 2.7)
 * ---------------------------------------------------------------
 * Fica na Fase 2, depois do Módulo 4, mas é bônus: não trava a trilha
 * principal (a ordem vale só dentro dele). A 1ª aula é grátis; o resto é Pro.
 *
 * Regras das plataformas conferidas em dezembro de 2026 (fontes em
 * docs/live-e-novidades.md). Elas mudam rápido e a liberação é gradual:
 * as aulas falam em "confira no app" sempre que o recurso depende da conta.
 * Os números de lucro e comissão são EXEMPLOS didáticos.
 */
import type { V2Module } from "@/lib/content/v2";

export const MODULE_LIVE: V2Module = {
  id: "mlive",
  phaseId: "fase-2",
  order: 45,
  title: "Live Commerce",
  subtitle: "Venda ao vivo no TikTok, na Shopee e no Instagram",
  access: "partial",
  lessons: [
    /* ------------------------------------------------------------------ */
    {
      id: "live-1",
      code: "L.1",
      title: "Por que a Live Vende Tanto",
      takeaway:
        "Live é vitrine com conversa: o cliente vê o produto funcionando, tira a dúvida na hora e compra sem sair da tela. Escolha a plataforma pelo lugar onde a compra acontece.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      access: "free",
      activities: [
        {
          id: "lv1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Live Commerce",
          image: "/images/pill-live.webp",
          headline: "A live virou a vitrine que mais cresce no Brasil",
          paragraphs: [
            "Live commerce é vender ao vivo: você mostra o produto funcionando, responde o chat na hora e o cliente compra sem sair da transmissão.",
            "No TikTok Shop, as lives já respondem por cerca de **1 em cada 5 reais** vendidos no Brasil, segundo a própria plataforma. Na Shopee, são mais de 10 mil lives por dia.",
            'O motivo é simples: na live o cliente faz a pergunta que nenhuma foto responde. "Cabe na minha bolsa?" Você mostra na hora.',
          ],
          callout: {
            type: "takeaway",
            body: "Live não é só para quem tem milhares de seguidores: a plataforma mostra a sua live para quem ainda não te conhece. O que segura essa pessoa é **o produto aparecendo logo no começo**.",
          },
        },
        {
          id: "lv1-a2",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Onde a compra acontece",
          headline: "Cada plataforma vende de um jeito",
          paragraphs: ["A pergunta que decide onde fazer a sua live é: o cliente consegue comprar sem sair dela?"],
          visualCard: {
            kind: "comparison",
            title: "Live em cada plataforma (dez/2026)",
            caption: "Os recursos são liberados aos poucos: confira o que aparece na sua conta.",
            items: [
              {
                title: "TikTok Shop LIVE",
                highlight: "Compra dentro da live",
                bullets: [
                  "Produtos aparecem na sacola da live",
                  "A plataforma mostra a live para gente nova",
                  "Criadores afiliados podem fazer a live por você",
                ],
              },
              {
                title: "Shopee Live",
                highlight: "Compra dentro da live",
                bullets: ["Feita pelo app Shopee Seller", "Seus próprios anúncios na sacola", "Cupom exclusivo da live"],
              },
              {
                title: "Instagram Live",
                highlight: "Compra fora da live",
                bullets: [
                  "Ótima para quem já tem seguidores",
                  "O cliente vai para o link, o site ou o WhatsApp",
                  "Links de afiliado começaram a ser liberados",
                ],
              },
            ],
          },
        },
        {
          id: "lv1-a3",
          type: "quiz",
          skillTag: "anuncios",
          question: "Você vende garrafas térmicas na Shopee e tem só 300 seguidores no Instagram. Onde faz mais sentido começar a vender ao vivo?",
          options: [
            "No Instagram, porque é a rede que todo mundo usa",
            "Na Shopee Live, onde o cliente compra os seus anúncios sem sair da live",
            "Em nenhuma: live só funciona com mais de 10 mil seguidores",
            "No Instagram, mandando o cliente chamar no direct para fechar",
          ],
          correctIndex: 1,
          feedbackCorrect:
            "Isso! Seus produtos já estão na Shopee, então a live vende direto na sacola e quem assiste compra com 2 toques. O Instagram fica para quando sua base de seguidores crescer.",
          feedbackWrong:
            "Comece onde a compra é mais curta. Com os anúncios já na Shopee, a Shopee Live vende sem tirar o cliente da tela. No Instagram, cada passo a mais (direct, link, WhatsApp) perde comprador.",
        },
        {
          id: "lv1-a4",
          type: "visual_battle",
          skillTag: "anuncios",
          prompt: "Duas lojas fizeram a 1ª live com o mesmo produto. Qual delas tende a vender mais?",
          optionA: {
            id: "A",
            label: "Loja A",
            title: "Começa esperando o público",
            details: ['"Oi gente, vamos esperar o pessoal entrar..."', "Produto aparece no minuto 6", "Sem cupom da live"],
          },
          optionB: {
            id: "B",
            label: "Loja B",
            title: "Começa mostrando o produto",
            details: ["Produto ligado na mão no 1º segundo", '"Cupom LIVE10 só até o fim da live"', "Repete a oferta a cada 10 minutos"],
            highlightMetric: "Oferta no 1º segundo",
          },
          correctOption: "B",
          feedbackCorrect:
            "Exato! Quem entra na live decide em segundos se fica. Produto na tela, oferta clara e repetida: é isso que transforma quem está de passagem em comprador.",
          feedbackWrong:
            "Na live as pessoas entram e saem o tempo todo. Quem chega no minuto 3 e vê uma tela parada vai embora. Comece já com o produto e repita a oferta.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "live-2",
      code: "L.2",
      title: "Preparando a Live Campeã",
      takeaway:
        "Live boa começa antes de ligar a câmera: poucos produtos campeões, cupom já criado, luz na frente do rosto, internet testada e um roteiro de 30 minutos.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "lv2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Bastidores",
          headline: "Celular, luz e roteiro: é tudo o que você precisa",
          paragraphs: [
            "Não precisa de estúdio. Um celular no tripé, luz de frente para o rosto (janela ou ring light) e internet testada já resolvem.",
            "O que faz diferença é o que vem antes: escolher **3 a 5 produtos campeões** com margem para o cupom, deixar o cupom criado no painel e saber a ordem do que vai mostrar.",
          ],
          visualCard: {
            kind: "checklist",
            title: "Checklist 15 minutos antes",
            items: [
              { title: "3 a 5 produtos separados na bancada", subtitle: "Os campeões, com margem para o desconto" },
              { title: "Cupom da live criado no painel", subtitle: "Com prazo: só durante a transmissão" },
              { title: "Luz na frente do rosto", subtitle: "Nunca janela atrás de você" },
              { title: "Internet testada", subtitle: "Wi-Fi bom ou 4G com sinal cheio" },
              { title: "Estoque conferido", subtitle: "Vender o que não tem vira cancelamento" },
            ],
          },
        },
        {
          id: "lv2-a2",
          type: "xray",
          skillTag: "anuncios",
          scenarioType: "dashboard",
          prompt: "Esta live começa em 10 minutos. Toque nos 3 problemas que podem derrubar as vendas:",
          headerTitle: "Live de hoje · Garrafas térmicas",
          headerSubtitle: "Shopee Live · 20h · 30 minutos",
          requiredErrors: 3,
          zones: [
            {
              id: "z1",
              label: "Produtos",
              value: "14 modelos diferentes para mostrar",
              isError: true,
              feedback: "Muitos produtos espalham a atenção e a live vira catálogo. Escolha 3 a 5 campeões e mostre cada um de verdade.",
            },
            {
              id: "z2",
              label: "Cupom",
              value: '"Crio o cupom durante a live"',
              isError: true,
              feedback: "Criar cupom ao vivo trava a live e deixa o cliente esperando. Deixe criado e testado antes de começar.",
            },
            {
              id: "z3",
              label: "Iluminação",
              value: "Sentado de costas para a janela",
              isError: true,
              feedback: "Com a janela atrás, você e o produto viram uma sombra. A luz precisa vir da frente.",
            },
            {
              id: "z4",
              label: "Horário",
              value: "20h, quando o seu público costuma comprar",
              isError: false,
              feedback: "Certo! Noite costuma ser horário forte. Depois confira nos números da plataforma em que hora os seus clientes compram.",
            },
            {
              id: "z5",
              label: "Estoque",
              value: "Conferido: 40 unidades do campeão",
              isError: false,
              feedback: "Ótimo. Estoque conferido evita vender o que não tem e cancelar depois.",
            },
            {
              id: "z6",
              label: "Duração",
              value: "30 minutos com roteiro",
              isError: false,
              feedback: "Boa duração para começar: dá tempo de mostrar tudo sem cansar. Com prática, as lives podem ficar mais longas.",
            },
          ],
          summaryCallout: {
            type: "shortcut",
            body: "Monte sua live sempre na mesma ordem: **produto, cupom, luz, internet e estoque**. Em 15 minutos você confere tudo.",
          },
        },
        {
          id: "lv2-a3",
          type: "order_steps",
          skillTag: "anuncios",
          prompt: "Coloque em ordem o roteiro de uma live de 30 minutos:",
          correctOrder: [
            "Abrir mostrando o produto campeão e a oferta da live",
            "Demonstrar de perto: tamanho, uso e o detalhe que a foto não mostra",
            "Responder o chat chamando as pessoas pelo nome",
            "Mostrar o 2º e o 3º produto, repetindo o cupom a cada 10 minutos",
            "Fechar com contagem regressiva do cupom e o convite para a próxima live",
          ],
          feedbackCorrect: "Roteiro de quem vende! Oferta logo de cara, demonstração real, conversa e um fechamento com prazo de verdade.",
          feedbackWrong: "O roteiro é: oferta logo de cara, demonstração, chat pelo nome, os outros produtos com o cupom repetido e o fechamento com prazo.",
        },
        {
          id: "lv2-a4",
          type: "quiz",
          skillTag: "precificacao",
          question: "Seu produto custa R$ 30 e você vende por R$ 79,90 com 18% de margem. Pode dar 20% de desconto no cupom da live?",
          options: [
            "Pode: na live o volume compensa qualquer desconto",
            "Pode, desde que o frete seja por conta do cliente",
            "Não: 20% de desconto é maior que a margem e cada venda daria prejuízo. Teste um cupom menor ou um brinde",
            "Não: cupom em live é proibido pelas plataformas",
          ],
          correctIndex: 2,
          feedbackCorrect:
            "Isso! O cupom sai da sua margem. Com 18% de margem, 20% de desconto vira prejuízo em toda venda. Use a calculadora antes da live e prefira cupom de 5% a 10% ou um brinde barato.",
          feedbackWrong:
            "O desconto sai inteiro do seu lucro. Se a margem é 18%, um cupom de 20% faz cada venda dar prejuízo, por mais que você venda. Calcule antes e use um cupom que cabe na margem.",
          callout: {
            type: "shortcut",
            body: "Antes da live, coloque o preço com o cupom na **Calculadora de Preço** do app e veja se ainda sobra lucro.",
          },
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "live-3",
      code: "L.3",
      title: "Ao Vivo: Convertendo o Chat",
      takeaway:
        "No ao vivo, cada pergunta do chat é uma venda esperando: responda pelo nome, prove na câmera e lembre o prazo do cupom. Urgência só vale se for verdadeira.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "lv3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Ao vivo",
          headline: "Quem pergunta no chat está a um passo de comprar",
          paragraphs: [
            "Cada pergunta respondida na live convence também quem está assistindo calado com a mesma dúvida.",
            'Responda chamando pelo nome, mostre na câmera e termine sempre com o caminho da compra: "o link está na sacolinha" ou "usa o cupom LIVE10".',
          ],
          callout: {
            type: "warning",
            body: 'Urgência falsa ("últimas 2 unidades" quando há 200) pode virar propaganda enganosa pelo Código de Defesa do Consumidor e queima a sua confiança. Prazo e estoque precisam ser **verdadeiros**.',
          },
        },
        {
          id: "lv3-a2",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "marina",
          characterName: "Marina",
          characterRole: "Assistindo à sua live",
          contextBanner: "Live de garrafas térmicas · 52 pessoas assistindo · Cupom LIVE10 até o fim",
          rounds: [
            {
              id: "lv3-r1",
              incomingMessage: "Gostei, mas R$ 79,90 tá caro. No outro site tem por R$ 59.",
              options: [
                {
                  id: "lv3-r1a",
                  text: "Então compra lá, ué.",
                  isCorrect: false,
                  characterReaction: "Nossa, que grosseria. Saindo daqui.",
                  feedback: "Responder atravessado ao vivo afasta a Marina e todo mundo que estava lendo o chat.",
                },
                {
                  id: "lv3-r1b",
                  text: "Marina, olha só: essa mantém o café quente por 12 horas, vou te mostrar aqui o termômetro. Tem garantia e nota fiscal. E com o LIVE10 ela sai por R$ 71,91 só até o fim da live!",
                  isCorrect: true,
                  characterReaction: "Mostrou o termômetro e tudo! Vou pegar com o cupom.",
                  feedback: "Perfeito! Chamou pelo nome, provou o valor na câmera e deu o preço com cupom e prazo.",
                },
                {
                  id: "lv3-r1c",
                  text: "Faço por R$ 55 pra você agora, só pra você!",
                  isCorrect: false,
                  characterReaction: "Oba! Então pra todo mundo vai ser R$ 55, né?",
                  feedback: "Baixar o preço no chat para um dá prejuízo e todos os outros vão pedir o mesmo. Mostre o valor antes de mexer no preço.",
                },
              ],
            },
            {
              id: "lv3-r2",
              incomingMessage: "E se eu comprar agora, chega quando? Moro em Recife.",
              options: [
                {
                  id: "lv3-r2a",
                  text: "Chega amanhã com certeza, pode confiar!",
                  isCorrect: false,
                  characterReaction: "Comprei! Vou ficar esperando amanhã, hein...",
                  feedback: "Prometer prazo que você não controla vira reclamação depois. Fale o prazo que a plataforma mostra na hora da compra.",
                },
                {
                  id: "lv3-r2b",
                  text: "Não sei, vê aí no site.",
                  isCorrect: false,
                  characterReaction: "Hum, deixa pra lá então.",
                  feedback: "Resposta sem cuidado perde a venda. Mostre que você sabe e onde ela vai ver o prazo certinho.",
                },
                {
                  id: "lv3-r2c",
                  text: "Boa pergunta, Marina! Eu despacho até amanhã cedo, e o prazo certinho para Recife aparece na tela antes de você pagar. Coloca na sacolinha que já aparece!",
                  isCorrect: true,
                  characterReaction: "Apareceu aqui, 4 dias. Fechado!",
                  feedback: "Isso! Prometeu só o que você controla (o despacho) e mostrou onde ver o prazo real.",
                },
              ],
            },
          ],
        },
        {
          id: "lv3-a3",
          type: "quiz",
          skillTag: "atendimento",
          question: 'No meio da live alguém escreve no chat: "comprei semana passada e veio quebrado!". O que fazer?',
          options: [
            "Apagar o comentário rápido para ninguém ver",
            "Ignorar e continuar mostrando o produto",
            "Discutir ao vivo e pedir a prova na hora",
            'Responder com calma: "Sinto muito! Me chama no chat da loja agora que eu resolvo hoje" e seguir a live',
          ],
          correctIndex: 3,
          feedbackCorrect:
            "Isso! Todo mundo vê que você resolve problema com calma, e isso gera confiança. O caso em si você resolve no chat da loja, fora da live.",
          feedbackWrong:
            "Apagar, ignorar ou brigar ao vivo mostra para todos que a loja foge do problema. Responda com calma, leve o caso para o chat da loja e siga a live.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "live-4",
      code: "L.4",
      title: "Criadores e Afiliados na Live",
      takeaway:
        "Afiliado faz a live por você e ganha uma comissão por venda. Coloque essa comissão na conta do preço: ela sai da sua margem como qualquer outra taxa.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "lv4-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Afiliados",
          headline: "Não gosta de aparecer? Alguém pode fazer a live por você",
          paragraphs: [
            "No TikTok Shop e na Shopee existem **criadores afiliados**: pessoas que fazem live e vídeo dos seus produtos e ganham uma comissão por venda, que você define.",
            "É ótimo para começar sem câmera, mas a comissão é um custo de verdade. Somada à comissão da plataforma e ao programa de frete, ela pode levar boa parte do preço.",
          ],
          callout: {
            type: "shortcut",
            body: "Mande uma amostra para o criador testar de verdade. Ele vende muito melhor um produto que usou do que um que só viu na foto.",
          },
        },
        {
          id: "lv4-a2",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "Uma criadora vai fazer live da sua garrafa no TikTok Shop com 15% de comissão de afiliada. Custo R$ 25, embalagem R$ 4, comissão 6% + R$ 6 por item, programa de envio 6% e imposto 4%. Ache um preço com 15%+ de margem abaixo do concorrente (R$ 79,90).",
          productLabel: "Garrafa térmica 500 ml · Live com afiliada",
          productArt: "bottle",
          productCost: 25,
          commissionPct: 12,
          commissionLabel: "TikTok + envio",
          fixedFee: 6,
          taxPct: 4,
          packagingAndShipping: 4,
          adsPct: 15,
          adsLabel: "Afiliada",
          minPrice: 50,
          maxPrice: 100,
          step: 1,
          initialPrice: 55,
          targetMarginMinPct: 15,
          maxCompetitorPrice: 79.9,
          competitorLabel: "Concorrente",
          disclaimerNote: "Taxas de exemplo. Confira as suas no painel do TikTok Shop.",
          feedbackSuccess: "Preço certo! Mesmo pagando a afiliada, sobra lucro e você fica abaixo do concorrente.",
          feedbackTooLow: "Assim a afiliada, a plataforma e o frete levam quase tudo. Suba o preço até a margem passar de 15%.",
          feedbackTooHigh: "Acima do concorrente, o público da live compra do outro. Fique abaixo de R$ 79,90.",
          callout: {
            type: "takeaway",
            body: 'Comissão de afiliado entra na conta **igual à taxa da plataforma**. Na Calculadora de Preço, coloque em "Anúncio" o percentual da afiliada.',
          },
        },
        {
          id: "lv4-a3",
          type: "quiz",
          skillTag: "anuncios",
          question: "Qual criador tende a vender mais a sua garrafa térmica numa live?",
          options: [
            "O que tem mais seguidores, de qualquer assunto",
            "Um de fitness e rotina, com público que já compra garrafas e marmitas",
            "Qualquer um que aceite a menor comissão",
            "Um famoso que só pode fazer um post, sem live",
          ],
          correctIndex: 1,
          feedbackCorrect: "Isso! Público certo vale mais que número de seguidores. Quem já fala de rotina e treino tem plateia pronta para a sua garrafa.",
          feedbackWrong: "Seguidor de outro assunto não vira comprador. Procure criadores cujo público já se interessa pelo seu tipo de produto.",
        },
      ],
    },

    /* ------------------------------------------------------------------ */
    {
      id: "boss-live",
      code: "Chefão",
      title: "A Live da Virada",
      takeaway: "Você leu os números da live, ajustou o que travava a venda, segurou o chat na pressão e conquistou a medalha Estrela da Live!",
      xpReward: 150,
      estimatedMinutes: 5,
      kind: "boss",
      bossConfig: {
        startReputationPct: 50,
        winReputationPct: 70,
        correctDeltaPct: 15,
        wrongDeltaPct: -15,
        medalId: "medal-estrela-live",
        medalTitle: "Estrela da Live",
      },
      activities: [
        {
          id: "lv5-a0",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Chefão do Bônus",
          headline: "Sua live de sexta é hoje. Bora virar o jogo?",
          paragraphs: [
            "Semana passada a live teve muita gente e pouca venda. Hoje você vai ler os números, ajustar o roteiro e segurar o chat ao vivo.",
            "Chegue a 70% na barra para ganhar a medalha **Estrela da Live**!",
          ],
          callout: {
            type: "takeaway",
            title: "Depois da live",
            body: "Toda live deixa 3 números: **quantos assistiram, quantos clicaram no produto e quantos compraram**. Eles dizem exatamente onde melhorar.",
          },
        },
        {
          id: "lv5-a1",
          type: "quiz",
          skillTag: "gestao",
          question: "A última live teve 1.200 espectadores, 180 cliques nos produtos e só 6 vendas. Onde está o problema principal?",
          contextNote: "Gente assistiu e clicou: muita gente se interessou, mas quase ninguém pagou.",
          options: [
            "Pouca gente assistindo: precisa de mais seguidores",
            "Na hora da compra: preço, frete ou prazo assustou quem clicou. Revise a oferta e mostre o preço final com o cupom",
            "O produto é ruim e deve ser trocado",
            "A live foi curta demais",
          ],
          correctIndex: 1,
          feedbackCorrect:
            "Isso! 180 pessoas clicaram, então o interesse existe. O que trava é o que elas viram ao clicar: preço, frete ou prazo. Mostre o preço final com cupom e frete na live.",
          feedbackWrong:
            "Público e interesse existem: 1.200 assistiram e 180 clicaram. A perda está entre o clique e o pagamento. Revise preço final, frete e prazo.",
        },
        {
          id: "lv5-a2",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "rafael",
          characterName: "Rafael",
          characterRole: "No chat da live, com pressa",
          contextBanner: "Live ao vivo · 230 pessoas · 6 minutos para acabar o cupom",
          rounds: [
            {
              id: "lv5-r1",
              incomingMessage: "Fala sério, o cupom não funcionou aqui! Vou desistir.",
              options: [
                {
                  id: "lv5-r1a",
                  text: "Rafael, calma que eu te ajudo! É LIVE10, tudo maiúsculo, e ele aparece na tela de pagamento. Vou mostrar aqui o passo a passo pra todo mundo!",
                  isCorrect: true,
                  characterReaction: "Ah, era minúsculo! Funcionou, comprei!",
                  feedback: "Ótimo! Resolveu na hora e ainda ensinou todo mundo que podia ter o mesmo problema.",
                },
                {
                  id: "lv5-r1b",
                  text: "Funciona sim, deve ser erro seu.",
                  isCorrect: false,
                  characterReaction: "Erro meu? Tchau.",
                  feedback: "Culpar o cliente ao vivo perde a venda e assusta quem estava indo comprar.",
                },
                {
                  id: "lv5-r1c",
                  text: "Não sei o que houve, tenta amanhã.",
                  isCorrect: false,
                  characterReaction: "Amanhã nem lembro mais.",
                  feedback: 'Na live, "amanhã" é venda perdida. Mostre o caminho do cupom na hora.',
                },
              ],
            },
          ],
        },
        {
          id: "lv5-a3",
          type: "order_steps",
          skillTag: "gestao",
          prompt: "A live acabou. Coloque em ordem o que fazer nas próximas 24 horas:",
          correctOrder: [
            "Despachar rápido os pedidos que entraram na live",
            "Responder as perguntas que ficaram sem resposta no chat",
            "Anotar espectadores, cliques e vendas para comparar com a próxima",
            "Recortar os melhores trechos e postar como vídeo curto",
            "Marcar a próxima live no mesmo dia e horário",
          ],
          feedbackCorrect:
            "Isso é rotina de profissional! Entrega rápida, ninguém sem resposta, números anotados e a live vira vídeos que vendem a semana inteira.",
          feedbackWrong: "Primeiro o cliente: despachar e responder. Depois os números, os vídeos curtos e a próxima live marcada.",
        },
        {
          id: "lv5-a4",
          type: "quiz",
          skillTag: "anuncios",
          question: "Você quer que as suas lives vendam mais a cada semana. Qual hábito faz mais diferença?",
          options: [
            "Fazer live só quando der vontade",
            "Mudar de plataforma toda semana",
            "Manter dia e horário fixos e testar uma mudança por vez (horário, produto ou cupom)",
            "Aumentar o desconto a cada live",
          ],
          correctIndex: 2,
          feedbackCorrect: "Isso! Com dia fixo o público aprende a te encontrar. Testando uma coisa por vez, você descobre o que realmente aumenta as vendas.",
          feedbackWrong:
            "Live é como programa de TV: dia fixo cria audiência. E mudar uma coisa por vez mostra o que funciona, sem queimar margem com desconto.",
        },
      ],
    },
  ],
};
