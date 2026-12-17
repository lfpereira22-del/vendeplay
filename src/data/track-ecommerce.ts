import type { Track } from "@/lib/content/types";

/**
 * TRILHA: E-commerce & Vendas Online
 * ---------------------------------------------------------------
 * Conteúdo 100% separado do motor do jogo. Para outro nicho, crie
 * `track-<nicho>.ts` seguindo o mesmo tipo `Track` e aponte em
 * `src/config/app.config.ts`.
 *
 * Valores de taxas são EXEMPLOS didáticos — cada marketplace e
 * categoria tem sua tabela, que muda com frequência.
 */
export const trackEcommerce: Track = {
  id: "ecommerce-br",
  appName: "VendePlay",
  niche: "E-commerce e Vendas Online",
  mentor: { name: "Léo", role: "Seu mentor de vendas" },

  onboarding: {
    firstLessonId: "1-1",
    levels: [
      { id: "zero", label: "Tô começando do zero", description: "Nunca vendi nada online", icon: "sprout" },
      { id: "some", label: "Já fiz algumas vendas", description: "Vendi umas vezes, mas sem método", icon: "bag" },
      { id: "seller", label: "Já vendo todo mês", description: "Quero lucrar mais e escalar", icon: "rocket" },
    ],
    goals: [
      { id: "extra", label: "Renda extra", description: "Uma grana a mais no fim do mês", icon: "wallet" },
      { id: "business", label: "Viver de e-commerce", description: "Transformar isso num negócio de verdade", icon: "store" },
      { id: "scale", label: "Escalar minha loja", description: "Vender mais sem perder margem", icon: "trending" },
      { id: "learn", label: "Só aprender mesmo", description: "Entender como esse mundo funciona", icon: "graduation" },
    ],
  },

  modules: [
    /* ================================================================ */
    /*  MÓDULO 1                                                         */
    /* ================================================================ */
    {
      id: "m1",
      number: 1,
      title: "Do Zero à Primeira Venda Lucrativa",
      subtitle: "Preço, taxas, anúncio, envio e atendimento",
      icon: "rocket",
      premium: false,
      lessons: [
        /* ---------------------------- 1.1 ---------------------------- */
        {
          id: "1-1",
          code: "1.1",
          title: "O Mito do Preço Dobrado",
          subtitle: "Margem x Markup",
          icon: "percent",
          kind: "lesson",
          xpReward: 20,
          summary: "Margem é o que sobra do preço de venda — e “dobrar o preço” nem sempre dá lucro.",
          cards: [
            {
              id: "1-1-a",
              type: "chat_pill",
              message:
                "Fala! Bora derrubar um mito? 😄 Comprar por R$ 50 e vender por R$ 100 **não** é 100% de lucro. Isso é **markup**. O que paga suas contas é a **margem**: quanto sobra do preço de venda.",
              visual: {
                kind: "compare",
                items: [
                  { label: "Markup", formula: "lucro ÷ custo", value: "100%", tone: "neutral", icon: "tag" },
                  { label: "Margem", formula: "lucro ÷ venda", value: "50%", tone: "success", icon: "piggy" },
                ],
                footer: "Exemplo: custo R$ 50 → venda R$ 100 → lucro R$ 50",
              },
              cta: "Saquei!",
            },
            {
              id: "1-1-b",
              type: "multiple_choice",
              question: "Você compra uma garrafa por R$ 40 e vende por R$ 80. Qual é a sua margem (antes das taxas)?",
              options: [
                { id: "a", text: "100%", icon: "trending" },
                { id: "b", text: "50%", icon: "percent" },
                { id: "c", text: "40%", icon: "coins" },
                { id: "d", text: "80%", icon: "chart" },
              ],
              correctId: "b",
              explanation: {
                correct: "Isso! Sobram R$ 40 de R$ 80 vendidos: 40 ÷ 80 = 50%. Os 100% seriam o markup.",
                wrong: "Pegadinha clássica! 100% é o markup (lucro ÷ custo). Margem é lucro ÷ venda: 40 ÷ 80 = 50%.",
              },
            },
            {
              id: "1-1-c",
              type: "visual_battle",
              question: "Mesmo fone (custo R$ 40) e frete grátis de R$ 22 por sua conta. Quem terminou no lucro?",
              a: {
                label: "Dobrou o preço",
                visual: {
                  kind: "breakdown",
                  title: "Vendeu por",
                  total: 80,
                  rows: [
                    { label: "Comissão 14%", value: 11.2, icon: "percent" },
                    { label: "Taxa fixa", value: 6, icon: "receipt" },
                    { label: "Imposto 6%", value: 4.8, icon: "banknote" },
                    { label: "Produto", value: 40, icon: "box" },
                    { label: "Frete", value: 22, icon: "truck" },
                  ],
                  resultLabel: "Sobrou",
                },
              },
              b: {
                label: "Calculou tudo",
                visual: {
                  kind: "breakdown",
                  title: "Vendeu por",
                  total: 109.9,
                  rows: [
                    { label: "Comissão 14%", value: 15.39, icon: "percent" },
                    { label: "Taxa fixa", value: 6, icon: "receipt" },
                    { label: "Imposto 6%", value: 6.59, icon: "banknote" },
                    { label: "Produto", value: 40, icon: "box" },
                    { label: "Frete", value: 22, icon: "truck" },
                  ],
                  resultLabel: "Sobrou",
                },
              },
              correct: "b",
              explanation: {
                correct: "Exato! Quem só dobrou o preço pagou R$ 4 pra vender. Quem fez a conta completa embolsou quase R$ 20.",
                wrong: "Olha de novo o “Sobrou”: dobrar o preço deu R$ 4 de PREJUÍZO. Taxas e frete comem mais do que parece!",
              },
            },
            {
              id: "1-1-d",
              type: "order_steps",
              instruction: "Coloque na ordem certa pra chegar num preço sem susto:",
              steps: [
                { id: "s1", text: "Anotar o custo do produto", icon: "tag" },
                { id: "s2", text: "Somar taxas, imposto e frete", icon: "receipt" },
                { id: "s3", text: "Definir a margem que você quer", icon: "target" },
                { id: "s4", text: "Calcular o preço final", icon: "calculator" },
              ],
              explanation: {
                correct: "Perfeito! Primeiro os custos, depois a margem desejada, e só então o preço. Nunca o contrário.",
                wrong: "A lógica é: custo → taxas → margem desejada → preço final. Preço vem por último, sempre!",
              },
            },
            {
              id: "1-1-e",
              type: "margin_challenge",
              question: "Seu fone custa R$ 30. Arraste o preço até ter pelo menos 30% de margem — sem passar do concorrente.",
              product: { name: "Fone Bluetooth", art: "headphone" },
              params: { productCost: 30, commissionPct: 0, fixedFee: 0, taxPct: 0, shipping: 0 },
              targetMarginPct: 30,
              competitorPrice: 59.9,
              mode: { kind: "slider", min: 30, max: 75, step: 0.5, start: 36 },
              explanation: {
                correct: "Mandou bem! Acima de ~R$ 43 você garante 30% de margem e ainda fica mais barato que o concorrente.",
                wrong: "Pra ter 30% de margem com custo de R$ 30, o preço precisa passar de ~R$ 43 — e ficar abaixo de R$ 59,90.",
              },
            },
          ],
        },

        /* ---------------------------- 1.2 ---------------------------- */
        {
          id: "1-2",
          code: "1.2",
          title: "Taxas Ocultas dos Marketplaces",
          subtitle: "Comissão, taxa fixa e imposto",
          icon: "receipt",
          kind: "lesson",
          xpReward: 20,
          summary: "Toda venda paga comissão, taxa e imposto — preço bom é o que já nasce com eles dentro.",
          cards: [
            {
              id: "1-2-a",
              type: "chat_pill",
              message:
                "Vendeu R$ 100? Calma, nem tudo é seu 😅 O marketplace cobra **comissão**, às vezes uma **taxa fixa** por item, e ainda tem o **imposto**. Olha pra onde vai o dinheiro:",
              visual: {
                kind: "breakdown",
                title: "Venda de",
                total: 100,
                rows: [
                  { label: "Comissão (14%)", value: 14, icon: "percent" },
                  { label: "Taxa fixa", value: 6, icon: "receipt" },
                  { label: "Imposto (6%)", value: 6, icon: "banknote" },
                  { label: "Custo do produto", value: 45, icon: "box" },
                ],
                resultLabel: "No seu bolso",
                note: "Valores de exemplo. Cada marketplace e categoria tem sua tabela — confira sempre a atual.",
              },
            },
            {
              id: "1-2-b",
              type: "multiple_choice",
              question: "Garrafa de R$ 30. Comissão de 14% + taxa fixa de R$ 6. Quanto fica com o marketplace?",
              options: [
                { id: "a", text: "R$ 4,20" },
                { id: "b", text: "R$ 6,00" },
                { id: "c", text: "R$ 10,20" },
                { id: "d", text: "R$ 14,00" },
              ],
              correctId: "c",
              explanation: {
                correct: "Isso! 14% de R$ 30 = R$ 4,20, mais R$ 6 fixos = R$ 10,20. Um terço da venda foi embora!",
                wrong: "Faz em duas partes: 14% de R$ 30 = R$ 4,20. Somando a taxa fixa de R$ 6 → R$ 10,20.",
              },
            },
            {
              id: "1-2-c",
              type: "visual_battle",
              question: "Taxa fixa de R$ 6 por venda. Qual anúncio sofre MENOS com ela?",
              a: {
                label: "Unidade",
                visual: {
                  kind: "ad",
                  product: "bottle",
                  photo: "clean",
                  title: "Garrafa Térmica Inox 500ml",
                  price: 25,
                  rating: 4.7,
                  sold: "+300 vendidos",
                },
              },
              b: {
                label: "Kit com 2",
                visual: {
                  kind: "ad",
                  product: "bottle",
                  photo: "clean",
                  quantity: 2,
                  title: "Kit 2 Garrafas Térmicas Inox 500ml",
                  price: 49.9,
                  rating: 4.8,
                  sold: "+120 vendidos",
                  badge: "KIT",
                },
              },
              correct: "b",
              explanation: {
                correct: "Boa! No kit, os R$ 6 pesam só 12% da venda. Na unidade de R$ 25 pesam 24%. Kit dilui a taxa fixa!",
                wrong: "A taxa fixa é a mesma nos dois, mas no kit de R$ 49,90 ela pesa 12%; na unidade de R$ 25, pesa 24%.",
              },
            },
            {
              id: "1-2-d",
              type: "multiple_choice",
              question: "Seu amigo diz: “Vendo a R$ 50, paguei R$ 30, então lucro R$ 20.” O que ele esqueceu?",
              options: [
                { id: "a", text: "Nada, a conta tá certinha", icon: "smile" },
                { id: "b", text: "Comissão, taxa, imposto e frete", icon: "receipt" },
                { id: "c", text: "O preço do concorrente", icon: "search" },
                { id: "d", text: "A cor do anúncio", icon: "camera" },
              ],
              correctId: "b",
              explanation: {
                correct: "Na mosca! Esses R$ 20 viram bem menos depois das taxas. Lucro de verdade é o que sobra no fim.",
                wrong: "O lucro dele não é R$ 20: ainda saem comissão, taxa fixa, imposto e talvez frete. Sobra bem menos!",
              },
            },
            {
              id: "1-2-e",
              type: "margin_challenge",
              question: "Fone custa R$ 35. Comissão 14%, taxa fixa R$ 6 e imposto 6%. Qual preço garante 20% de margem?",
              product: { name: "Fone Bluetooth", art: "headphone" },
              params: { productCost: 35, commissionPct: 14, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 20,
              competitorPrice: 74.9,
              mode: { kind: "choice", prices: [49.9, 59.9, 69.9, 99.9] },
              explanation: {
                correct: "Exato! A R$ 69,90 sobram ~R$ 15 (21% de margem) e você ainda fica abaixo do concorrente.",
                wrong: "R$ 49,90 dá prejuízo, R$ 59,90 deixa só 12% e R$ 99,90 passa do concorrente. O ponto certo é R$ 69,90.",
              },
            },
          ],
        },

        /* ---------------------------- 1.3 ---------------------------- */
        {
          id: "1-3",
          code: "1.3",
          title: "O Anúncio que Vende Sozinho",
          subtitle: "Título pesquisável e foto campeã",
          icon: "camera",
          kind: "lesson",
          xpReward: 20,
          summary: "Título com as palavras que o cliente busca + foto limpa = anúncio trabalhando por você 24h.",
          cards: [
            {
              id: "1-3-a",
              type: "chat_pill",
              message:
                "Seu anúncio é um vendedor que trabalha 24h. Mas ele só vende se for **encontrado**! O cliente digita o que procura, e o título precisa ter **essas palavras**.",
              visual: {
                kind: "search",
                query: "fone bluetooth prova d'água",
                results: [
                  { title: "Fone Bluetooth Sonix S20 À Prova D'água", match: true },
                  { title: "SUPER PROMO fone top demais 🔥🔥", match: false },
                  { title: "Fone Bluetooth Esportivo Prova D'água", match: true },
                ],
              },
            },
            {
              id: "1-3-b",
              type: "visual_battle",
              question: "Mesmo fone, mesmo preço. Qual foto principal ganha o clique?",
              a: {
                label: "Fundo branco",
                visual: {
                  kind: "ad",
                  product: "headphone",
                  photo: "clean",
                  title: "Fone Bluetooth Sonix S20",
                  price: 89.9,
                  rating: 4.8,
                  freeShipping: true,
                },
              },
              b: {
                label: "Foto caseira",
                visual: {
                  kind: "ad",
                  product: "headphone",
                  photo: "cluttered",
                  title: "Fone Bluetooth Sonix S20",
                  price: 89.9,
                  rating: 4.8,
                  freeShipping: true,
                },
              },
              correct: "a",
              explanation: {
                correct: "Isso! Fundo branco deixa o produto ser a estrela — e muitos marketplaces exigem isso na foto principal.",
                wrong: "Foto bagunçada passa desconfiança e esconde o produto. Na principal, fundo branco sempre!",
              },
            },
            {
              id: "1-3-c",
              type: "order_steps",
              instruction: "Monte o título mais pesquisável, do começo ao fim:",
              steps: [
                { id: "s1", text: "Fone Bluetooth", icon: "search" },
                { id: "s2", text: "Sonix", icon: "tag" },
                { id: "s3", text: "S20", icon: "layers" },
                { id: "s4", text: "À Prova D'água", icon: "star" },
              ],
              livePreview: { label: "Seu título", joiner: " " },
              explanation: {
                correct: "Fórmula campeã: Produto + Marca + Modelo + Diferencial. Quem busca “fone bluetooth” te acha de cara!",
                wrong: "A ordem que vende: Produto + Marca + Modelo + Diferencial. O que o cliente digita vem primeiro.",
              },
            },
            {
              id: "1-3-d",
              type: "multiple_choice",
              question: "Qual desses títulos vai aparecer em MAIS buscas?",
              options: [
                { id: "a", text: "🔥 SUPER OFERTA IMPERDÍVEL fone!!!" },
                { id: "b", text: "Fone Bluetooth Sem Fio Sonix S20 À Prova D'água" },
                { id: "c", text: "Fone top demais, confia" },
                { id: "d", text: "Sonix S20" },
              ],
              correctId: "b",
              explanation: {
                correct: "Esse tem tudo que o cliente digita: tipo do produto, marca, modelo e diferencial. Sem emoji, sem grito!",
                wrong: "Ninguém pesquisa “super oferta” ou “top demais”. O título B tem as palavras reais da busca.",
              },
            },
            {
              id: "1-3-e",
              type: "visual_battle",
              question: "No celular a foto aparece pequenininha. Qual aproveita melhor o espaço?",
              a: {
                label: "Produto miúdo",
                visual: {
                  kind: "ad",
                  product: "watch",
                  photo: "tiny",
                  title: "Relógio Smart Fit Pro",
                  price: 129.9,
                  rating: 4.6,
                },
              },
              b: {
                label: "Produto grande",
                visual: {
                  kind: "ad",
                  product: "watch",
                  photo: "clean",
                  title: "Relógio Smart Fit Pro",
                  price: 129.9,
                  rating: 4.6,
                },
              },
              correct: "b",
              explanation: {
                correct: "Boa! Produto ocupando ~80% do quadro é visto até de longe na lista de resultados.",
                wrong: "Produto miúdo some na telinha do celular. Deixe ele ocupar ~80% da foto!",
              },
            },
          ],
        },

        /* ---------------------------- 1.4 ---------------------------- */
        {
          id: "1-4",
          code: "1.4",
          title: "Embalagem e Logística sem Prejuízo",
          subtitle: "Peso cubado e proteção",
          icon: "package",
          kind: "lesson",
          xpReward: 20,
          summary: "Caixa justa e bem protegida: frete mais barato e produto chegando inteiro.",
          cards: [
            {
              id: "1-4-a",
              type: "chat_pill",
              message:
                "Plot twist do frete: a transportadora cobra pelo **maior** entre o peso real e o **peso cubado** (o “peso do tamanho” da caixa). Caixa grande demais = frete caro!",
              visual: {
                kind: "box",
                fit: "oversized",
                dims: "30 × 20 × 20 cm",
                label: "Produto de 300 g",
                weightNote: "30×20×20 ÷ 6.000 = 2 kg cobrados",
              },
            },
            {
              id: "1-4-b",
              type: "multiple_choice",
              question: "Caixa de 40 × 30 × 20 cm com produto de 1 kg. Usando ÷ 6.000, por quantos kg você paga?",
              visual: { kind: "stat", icon: "ruler", tone: "accent", value: "40 × 30 × 20", label: "centímetros" },
              options: [
                { id: "a", text: "1 kg", icon: "scale" },
                { id: "b", text: "2 kg", icon: "scale" },
                { id: "c", text: "4 kg", icon: "scale" },
                { id: "d", text: "24 kg", icon: "scale" },
              ],
              correctId: "c",
              explanation: {
                correct: "Isso! 40×30×20 = 24.000 ÷ 6.000 = 4 kg. Você paga 4 kg por um produto de 1 kg!",
                wrong: "Multiplica tudo: 40×30×20 = 24.000. Divide por 6.000 = 4 kg. Vale o maior: 4 kg.",
              },
            },
            {
              id: "1-4-c",
              type: "visual_battle",
              question: "Qual embalagem economiza no frete E faz o produto chegar inteiro?",
              a: {
                label: "Caixa folgada",
                visual: { kind: "box", fit: "oversized", dims: "40 × 30 × 20", label: "Sem proteção" },
              },
              b: {
                label: "Caixa justa",
                visual: { kind: "box", fit: "tight", dims: "20 × 15 × 10", label: "Com plástico bolha", protectedItem: true },
              },
              correct: "b",
              explanation: {
                correct: "Exato! Caixa justa = peso cubado baixo. Plástico bolha = zero devolução por avaria.",
                wrong: "Caixa folgada infla o peso cubado e deixa o produto chacoalhar. Justa e protegida sempre!",
              },
            },
            {
              id: "1-4-d",
              type: "order_steps",
              instruction: "Monte o passo a passo da embalagem à prova de reclamação:",
              steps: [
                { id: "s1", text: "Envolver o produto no plástico bolha", icon: "shield" },
                { id: "s2", text: "Escolher a caixa do tamanho certo", icon: "box" },
                { id: "s3", text: "Preencher os espaços vazios", icon: "layers" },
                { id: "s4", text: "Lacrar e colar a etiqueta", icon: "tag" },
              ],
              explanation: {
                correct: "Perfeito! Protege, encaixa, preenche e lacra. Assim nada chacoalha no caminho.",
                wrong: "A sequência segura é: proteger → caixa certa → preencher vazios → lacrar com etiqueta.",
              },
            },
            {
              id: "1-4-e",
              type: "margin_challenge",
              question: "Frete grátis por sua conta: R$ 22. Garrafa custa R$ 40 + R$ 3 de embalagem. Ache um preço com 15% de margem!",
              product: { name: "Garrafa Térmica", art: "bottle" },
              params: { productCost: 40, commissionPct: 14, fixedFee: 0, taxPct: 6, shipping: 22, packaging: 3 },
              targetMarginPct: 15,
              competitorPrice: 109.9,
              mode: { kind: "slider", min: 60, max: 125, step: 0.5, start: 80 },
              explanation: {
                correct: "Mandou bem! Com frete e embalagem na conta, a partir de R$ 100 a margem fica saudável.",
                wrong: "Frete e embalagem também são custo! Pra ter 15% aqui, o preço precisa ficar entre R$ 100 e R$ 109,90.",
              },
            },
          ],
        },

        /* ---------------------------- 1.5 ---------------------------- */
        {
          id: "1-5",
          code: "1.5",
          title: "Atendimento que Converte",
          subtitle: "Respostas que vendem e salvam reputação",
          icon: "messages",
          kind: "lesson",
          xpReward: 20,
          summary: "Resposta rápida, simpática e completa vira venda — e reclamação bem tratada vira fã.",
          cards: [
            {
              id: "1-5-a",
              type: "chat_pill",
              message:
                "Pergunta sem resposta = cliente comprando do vizinho. 🏃 Responda **rápido**, **simpático** e **completo**. Atendimento bom vende e protege sua reputação.",
              visual: {
                kind: "chat",
                header: "Pergunta no anúncio",
                messages: [
                  { from: "customer", text: "Esse fone funciona no meu celular?", time: "14:02" },
                  { from: "seller", text: "Oi! Funciona sim 😊 É Bluetooth e conecta em qualquer celular. Comprando até 15h, envio hoje!", time: "14:05" },
                ],
              },
            },
            {
              id: "1-5-b",
              type: "multiple_choice",
              question: "Cliente pergunta: “Tem na cor preta?” (e tem). Qual a melhor resposta?",
              options: [
                { id: "a", text: "Tem." },
                { id: "b", text: "Oi! Tem sim 😊 A preta é a mais vendida. Comprando até 15h, envio hoje!" },
                { id: "c", text: "Olha nas variações do anúncio." },
                { id: "d", text: "Responder amanhã, com calma." },
              ],
              correctId: "b",
              explanation: {
                correct: "Isso! Responde, dá prova social (“mais vendida”) e cria urgência (“envio hoje”). Venda quase fechada!",
                wrong: "Resposta seca ou atrasada perde a venda. A B responde, valoriza o produto e cria urgência.",
              },
            },
            {
              id: "1-5-c",
              type: "visual_battle",
              question: "O pedido atrasou e o cliente reclamou. Qual resposta salva a reputação?",
              a: {
                label: "Na defensiva",
                visual: {
                  kind: "chat",
                  messages: [
                    { from: "customer", text: "Meu pedido tá atrasado!! 😡" },
                    { from: "seller", text: "Não é culpa nossa, é da transportadora." },
                  ],
                },
              },
              b: {
                label: "Com empatia",
                visual: {
                  kind: "chat",
                  messages: [
                    { from: "customer", text: "Meu pedido tá atrasado!! 😡" },
                    { from: "seller", text: "Poxa, sinto muito! Já acionei a transportadora e te atualizo até amanhã 🙏" },
                  ],
                },
              },
              correct: "b",
              explanation: {
                correct: "Isso aí! Empatia + ação + prazo. O cliente sente que tem alguém cuidando do pedido dele.",
                wrong: "Mesmo que a culpa não seja sua, o cliente quer solução. Empatia + ação + prazo salvam a nota.",
              },
            },
            {
              id: "1-5-d",
              type: "order_steps",
              instruction: "Monte a fórmula da resposta perfeita pra uma reclamação:",
              steps: [
                { id: "s1", text: "Cumprimentar pelo nome", icon: "smile" },
                { id: "s2", text: "Mostrar empatia (“sinto muito”)", icon: "heart" },
                { id: "s3", text: "Dar a solução com prazo", icon: "clock" },
                { id: "s4", text: "Se colocar à disposição", icon: "message" },
              ],
              explanation: {
                correct: "Perfeito! Cumprimento → empatia → solução com prazo → porta aberta. Funciona sempre.",
                wrong: "A ordem que acalma: cumprimentar → empatia → solução com prazo → se colocar à disposição.",
              },
            },
            {
              id: "1-5-e",
              type: "multiple_choice",
              question: "O que MAIS derruba sua reputação no marketplace?",
              options: [
                { id: "a", text: "Atrasar envios e cancelar vendas", icon: "alert" },
                { id: "b", text: "Usar emoji nas respostas", icon: "smile" },
                { id: "c", text: "Ter preço baixo", icon: "tag" },
                { id: "d", text: "Ter poucas perguntas no anúncio", icon: "message" },
              ],
              correctId: "a",
              explanation: {
                correct: "Exato! Atraso e cancelamento são os vilões nº 1 da reputação. Prometeu, cumpriu!",
                wrong: "Os grandes vilões são atrasos e cancelamentos. Eles pesam muito na reputação da sua loja.",
              },
            },
          ],
        },

        /* ---------------------------- BOSS ---------------------------- */
        {
          id: "1-boss",
          code: "Chefão",
          title: "Operação Pedido #001",
          subtitle: "3 decisões reais encadeadas",
          icon: "swords",
          kind: "boss",
          xpReward: 50,
          summary: "Você negociou sem prejuízo, despachou certo e transformou reclamação em confiança. Isso é ser vendedor!",
          cards: [
            {
              id: "1-boss-a",
              type: "chat_pill",
              message:
                "Chegou a hora, chefe! 🎯 Seu primeiro pedido tá rolando na **Loja Sonix**. São **3 decisões seguidas** e a reputação da loja tá em jogo. Bora?",
              visual: { kind: "stat", icon: "shield", tone: "primary", value: "70%", label: "reputação mínima pra vencer o Chefão" },
              cta: "Bora!",
            },
            {
              id: "1-boss-b",
              type: "boss_chat",
              customer: { name: "Marina S.", initials: "MS" },
              storeName: "Loja Sonix",
              startReputation: 60,
              passReputation: 70,
              rounds: [
                {
                  id: "r1",
                  title: "Negociação",
                  icon: "handCoins",
                  messages: [
                    { from: "customer", text: "Oi! Vi o fone a R$ 69,90. Faz por R$ 50 no Pix? 🙏" },
                    { from: "system", text: "Seu custo total nessa venda (produto + taxas) é R$ 55." },
                  ],
                  options: [
                    {
                      id: "a",
                      text: "Fechado! Faço por R$ 50 sim 😊",
                      correct: false,
                      reputation: -15,
                      feedback: "Você venderia no prejuízo: R$ 5 a menos no bolso. Desconto que dá prejuízo não é estratégia, é doação!",
                    },
                    {
                      id: "b",
                      text: "Por R$ 50 não consigo, mas o preço já tá ótimo e envio hoje mesmo 🚀 Garanto o seu?",
                      correct: true,
                      reputation: 15,
                      feedback: "Margem protegida e produto valorizado. A cliente sentiu cuidado e topou!",
                    },
                    {
                      id: "c",
                      text: "Não dá.",
                      correct: false,
                      reputation: -10,
                      feedback: "Seco demais! A cliente se sente ignorada e vai direto pro concorrente.",
                    },
                  ],
                },
                {
                  id: "r2",
                  title: "Despacho",
                  icon: "package",
                  messages: [
                    { from: "customer", text: "Oba, comprei! Quando chega? 😍" },
                    { from: "system", text: "Venda confirmada! O fone pesa 300 g. Como você despacha?" },
                  ],
                  options: [
                    {
                      id: "a",
                      text: "Na caixa grande que sobrou aqui, sem proteção mesmo",
                      correct: false,
                      reputation: -15,
                      feedback: "Caixa grande = peso cubado alto = frete caro. E sem proteção, o risco de avaria dispara.",
                    },
                    {
                      id: "b",
                      text: "Só num saquinho plástico pra economizar",
                      correct: false,
                      reputation: -10,
                      feedback: "Economia que vira prejuízo: sem proteção, a chance de devolução vai lá em cima.",
                    },
                    {
                      id: "c",
                      text: "Caixa justa + plástico bolha, e aviso: “Postado hoje! Segue o rastreio 📦”",
                      correct: true,
                      reputation: 15,
                      feedback: "Frete econômico, produto protegido e cliente tranquila com o rastreio. Perfeito!",
                    },
                  ],
                },
                {
                  id: "r3",
                  title: "Pós-venda",
                  icon: "messages",
                  messages: [
                    { from: "customer", text: "Chegou, mas a caixa veio toda amassada 😡 Vou avaliar com 1 estrela!" },
                  ],
                  options: [
                    {
                      id: "a",
                      text: "Poxa, Marina, sinto muito! 😔 O fone tá funcionando? Se tiver qualquer defeito, troco na hora, sem custo.",
                      correct: true,
                      reputation: 15,
                      feedback: "Empatia + solução imediata. A Marina mudou a nota pra 5 estrelas e ainda elogiou a loja!",
                    },
                    {
                      id: "b",
                      text: "A culpa é da transportadora, não minha.",
                      correct: false,
                      reputation: -20,
                      feedback: "Mesmo que seja verdade, o cliente quer solução — não culpado. 1 estrela confirmada.",
                    },
                    {
                      id: "c",
                      text: "Deixar sem resposta e torcer pra passar",
                      correct: false,
                      reputation: -20,
                      feedback: "Silêncio é o pior atendimento. A avaliação negativa fica lá pra todo mundo ver.",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    /* ================================================================ */
    /*  MÓDULO 2 — Preview do Paywall (conteúdo Pro)                     */
    /* ================================================================ */
    {
      id: "m2",
      number: 2,
      title: "Escalando suas Vendas",
      subtitle: "Ads, kits, curva ABC e live commerce",
      icon: "trending",
      premium: true,
      lessons: [
        { id: "2-1", code: "2.1", title: "Ads sem Queimar Dinheiro", subtitle: "Anúncios patrocinados", icon: "megaphone", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-2", code: "2.2", title: "Curva ABC na Prática", subtitle: "O que repor primeiro", icon: "chart", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-3", code: "2.3", title: "Kits que Aumentam o Ticket", subtitle: "Combos inteligentes", icon: "gift", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-4", code: "2.4", title: "Live Commerce", subtitle: "Vendendo ao vivo", icon: "zap", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-5", code: "2.5", title: "Negociando com Fornecedor", subtitle: "Comprar melhor", icon: "briefcase", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-boss", code: "Chefão", title: "Sobrevivendo à Black Friday", subtitle: "O teste final", icon: "crown", kind: "boss", xpReward: 50, summary: "", cards: [] },
      ],
    },
  ],
};
