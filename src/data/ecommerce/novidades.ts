/**
 * NOVIDADES (Beta 2.7) · artigos curtos, do mais novo para o mais antigo.
 * ---------------------------------------------------------------
 * Cada artigo: 2 a 3 minutos, "Em 30 segundos", "Como aplicar hoje" e fontes.
 * Para publicar um novo, coloque-o no TOPO da lista. Não mude o `slug` depois
 * de publicado: ele é o endereço que as pessoas compartilham.
 * Conferido em 22/12/2026. Números de exemplo usam as taxas da Calculadora.
 */
import type { NewsArticle } from "@/lib/content/types";

export const NEWS_TAGS = [
  { id: "taxas", label: "Taxas" },
  { id: "dicas", label: "Dicas" },
  { id: "tendencias", label: "Tendências" },
  { id: "datas", label: "Datas" },
  { id: "impostos", label: "Impostos" },
] as const;

export const NEWS: NewsArticle[] = [
  {
    slug: "mei-nota-fiscal-2027",
    title: "Reforma Tributária: o que muda para o pequeno vendedor em 2027",
    summary: "MEI passa a emitir nota em toda venda, e o DAS ganha IBS e CBS. Veja o que fazer antes de janeiro.",
    tag: "impostos",
    date: "2026-12-22",
    readMinutes: 3,
    icon: "receipt",
    quick: [
      "A partir de **1º de janeiro de 2027**, o MEI precisa emitir nota fiscal em todas as vendas, **inclusive para pessoa física**.",
      "MEI e Simples Nacional continuam existindo: o **IBS e a CBS** (os impostos novos) entram dentro do DAS.",
      "Quem é do Simples pode escolher pagar IBS e CBS por fora; a próxima janela para isso é em **março de 2027**.",
    ],
    body: [
      {
        type: "p",
        text: "A Reforma Tributária troca aos poucos vários impostos por dois novos: a **CBS** (federal) e o **IBS** (de estados e municípios). Para quem vende pouco, a mudança que mais pesa no começo não é a conta do imposto: é a **nota fiscal**.",
      },
      { type: "h", text: "MEI: nota fiscal em toda venda" },
      {
        type: "p",
        text: "Até agora o MEI podia vender para pessoa física sem emitir nota. Pela Resolução CGSN nº 190/2026, a partir de 1º de janeiro de 2027 a nota passa a ser obrigatória nas vendas e serviços, também para o consumidor final. O MEI não precisa destacar o IBS e a CBS na nota: eles vêm num valor fixo dentro do DAS.",
      },
      { type: "h", text: "Simples Nacional: o DAS continua" },
      {
        type: "p",
        text: 'No Simples, a guia única continua, agora com a CBS e o IBS dentro dela. Há também o modelo "híbrido", em que a empresa paga esses dois por fora para gerar crédito para clientes que são empresas. Para quem vende para o consumidor final em marketplace, ficar no DAS costuma ser o caminho mais simples, mas a escolha deve ser feita com o contador.',
      },
      {
        type: "callout",
        callout: {
          type: "warning",
          body: "As regras ainda estão sendo regulamentadas e as datas mudam. Use este resumo para **conversar com o seu contador**, não para decidir sozinho.",
        },
      },
    ],
    apply: [
      "Confira se o seu emissor de nota fiscal (ou o seu ERP) já está pronto para emitir em toda venda a partir de janeiro.",
      "Ligue a emissão automática de nota no marketplace ou no ERP, para não esquecer nenhum pedido.",
      "Marque uma conversa com o contador antes de março de 2027 para decidir entre o DAS e o modelo híbrido.",
    ],
    cta: { label: "Abrir o Dicionário", href: "/dicionario" },
    sources: [
      {
        name: "Contábeis: Simples Nacional e MEI em 2027",
        url: "https://www.contabeis.com.br/noticias/81660/simples-nacional-e-mei-em-2027-o-que-muda-com-a-reforma-tributaria/",
      },
      {
        name: "Sebrae RS: Reforma Tributária para MEI",
        url: "https://digital.sebraers.com.br/blog/leis-e-normas/reforma-tributaria-para-mei-o-que-muda-em-2026-e-2027/",
      },
      { name: "Onclick: o que o e-commerce precisa preparar", url: "https://onclick.com.br/blog/reforma-tributaria-simples-nacional-mei-ecommerce-2027/" },
      {
        name: "Mix Vale: Simples e MEI continuam em 2027",
        url: "https://www.mixvale.com.br/2026/12/21/simples-nacional-e-mei-continuam-em-2027-com-novas-regras",
      },
    ],
  },
  {
    slug: "primeira-live-7-passos",
    title: "Sua primeira live de vendas em 7 passos",
    summary: "Live já é 1 em cada 5 reais vendidos no TikTok Shop. Veja como fazer a primeira sem estúdio e sem medo.",
    tag: "tendencias",
    date: "2026-12-22",
    readMinutes: 3,
    icon: "video",
    quick: [
      "No TikTok Shop, as lives já respondem por **cerca de 20% das vendas** no Brasil, segundo a plataforma.",
      "Comece onde o cliente **compra sem sair da live**: TikTok Shop ou Shopee Live.",
      "Celular, luz de frente, **3 a 5 produtos** e um cupom com prazo bastam para a primeira.",
    ],
    body: [
      {
        type: "p",
        text: "Live commerce é vender ao vivo: você mostra o produto funcionando e responde o chat na hora. No TikTok Shop, a quantidade de lives por dia cresceu 20 vezes em um ano, e na Shopee são mais de 10 mil lives por dia.",
      },
      { type: "h", text: "Os 7 passos" },
      {
        type: "list",
        items: [
          "**Escolha a plataforma** onde já estão os seus anúncios: no TikTok Shop e na Shopee o cliente compra dentro da live. No Instagram, ele precisa ir para um link.",
          "**Separe 3 a 5 produtos campeões**, com margem para o cupom.",
          "**Crie o cupom antes** e coloque prazo: só durante a live.",
          "**Luz na frente do rosto**, celular no tripé e internet testada.",
          '**Abra mostrando o produto**, nunca "esperando o pessoal entrar".',
          "**Responda o chat pelo nome** e mostre na câmera o que perguntarem.",
          "**Repita a oferta a cada 10 minutos** e feche com a data da próxima live.",
        ],
      },
      {
        type: "callout",
        callout: {
          type: "shortcut",
          body: "Não quer aparecer? No TikTok Shop e na Shopee, **criadores afiliados** fazem a live dos seus produtos e ganham comissão por venda.",
        },
      },
    ],
    apply: [
      "Escolha hoje os 3 produtos da sua primeira live e confira se o cupom cabe na margem.",
      "Marque dia e horário (a noite costuma ser forte) e avise os seus clientes.",
      "Faça a aula grátis de Live Commerce no app antes de entrar ao vivo.",
    ],
    cta: { label: "Fazer a aula grátis", href: "/licao/live-1" },
    sources: [
      {
        name: "Mercado & Consumo: TikTok Shop cresce com lives",
        url: "https://mercadoeconsumo.com.br/22/04/2026/ecommerce/tiktok-shop-cresce-com-lives-e-acelera-vendas-no-brasil/",
      },
      {
        name: "Economic News Brasil: live commerce vira canal recorrente",
        url: "https://economicnewsbrasil.com.br/2026/09/18/live-commerce-no-brasil-escala-diaria/",
      },
      { name: "Ecommerce Flash: primeira live no TikTok Shop", url: "https://ecommerceflash.com.br/blog/live-tiktok-shop-primeira/" },
      { name: "Bling: live na Shopee", url: "https://blog.bling.com.br/live-shopee/" },
      {
        name: "QUASA: Instagram libera lives com afiliados",
        url: "https://quasa.io/pt/media/instagram-leva-lives-ao-reels-e-abre-presentes-e-afiliados-no-brasil",
      },
    ],
  },
  {
    slug: "mercado-livre-frete-2026",
    title: "Mercado Livre mudou o frete: o que muda no seu preço",
    summary: "Desde março, quem envia por Full, Coleta ou Agência paga envio em toda venda. E o salto dos R$ 79 ficou maior.",
    tag: "taxas",
    date: "2026-12-22",
    readMinutes: 2,
    icon: "truck",
    quick: [
      "Desde **2 de março de 2026**, Full, Coleta e Agência cobram um **custo de envio em toda venda**, pelo peso e pela faixa de preço.",
      "O antigo custo fixo abaixo de R$ 79 ficou só no **Flex e no envio próprio**, e agora também depende do peso e das medidas.",
      "A partir de **R$ 79** o frete é grátis para o cliente e o seu custo salta: às vezes subir R$ 1 no preço tira mais de R$ 5 do seu bolso.",
    ],
    body: [
      {
        type: "p",
        text: "Antes, abaixo de R$ 79 você pagava um custo fixo por unidade. Agora, no Mercado Envios, entra uma tabela que cruza **o peso do pacote** e **a faixa de preço**. Num pacote de 0,5 a 1 kg com reputação verde, fica perto de R$ 6 a R$ 8,50 abaixo de R$ 79 e de R$ 14,45 a R$ 24,45 acima.",
      },
      { type: "h", text: "O degrau dos R$ 79 na prática" },
      {
        type: "p",
        text: "No Clássico (13%), um produto de 0,5 kg a **R$ 78,90** deixa cerca de **R$ 60,19** depois da comissão e do envio. A **R$ 79,90**, deixa **R$ 55,06**. Você aumenta o preço e recebe R$ 5 a menos.",
      },
      {
        type: "callout",
        callout: {
          type: "warning",
          body: "Reputação amarela ou pior paga mais frete. E o peso conta pelo maior entre o **real e o cubado**: caixa grande demais encarece o envio.",
        },
      },
    ],
    apply: [
      "Coloque os seus produtos de R$ 75 a R$ 90 na Calculadora e veja se vale ficar em R$ 78,90.",
      "Confira o peso e as medidas da embalagem cadastrados: caixa menor pode mudar a faixa de peso.",
      "Veja o custo exato de cada anúncio no Simulador de Custos da sua conta.",
    ],
    cta: { label: "Abrir Calculadora", href: "/calculadora" },
    sources: [
      { name: "Nação Digital: taxas do Mercado Livre 2026", url: "https://nacao.digital/blog/taxas-do-mercado-livre/" },
      { name: "Hunter Hub: tabela e cálculo por venda", url: "https://hunterhub.com.br/blog/taxas-mercado-livre-2026-quanto-paga-por-venda/" },
      { name: "Escudo de Preço: tabela de frete por peso e preço", url: "https://escudodepreco.com.br/tabela-de-frete-mercado-livre" },
      { name: "Cargoos: Envios Flex", url: "https://cargoos.com.br/blog/envios-flex-mercado-livre" },
    ],
  },
  {
    slug: "shopee-degrau-80-reais",
    title: "Shopee: a taxa de R$ 4,50 e o degrau dos R$ 80",
    summary: "Passar de R$ 79,99 para R$ 80 aumenta a taxa em R$ 6,70. Veja onde fica o preço que empata.",
    tag: "taxas",
    date: "2026-12-22",
    readMinutes: 2,
    icon: "tag",
    quick: [
      "Até **R$ 79,99**: 20% + **R$ 4,50** por item (desde outubro de 2026).",
      "A partir de **R$ 80**: 14% + R$ 16, que sobe para R$ 20 (R$ 100) e R$ 26 (R$ 200).",
      "A R$ 80 você recebe **R$ 6,69 a menos** do que a R$ 79,99. Para empatar, precisa ir a **R$ 87,78**.",
    ],
    body: [
      {
        type: "p",
        text: "A Shopee cobra uma comissão e uma tarifa fixa por item, que mudam conforme a faixa de preço. Para o vendedor CNPJ, a tarifa dos produtos de até R$ 79,99 passou de R$ 4 para R$ 4,50 em outubro.",
      },
      { type: "h", text: "A conta do degrau" },
      {
        type: "list",
        items: [
          "A **R$ 79,99**: taxa de R$ 20,50. Sobram R$ 59,49.",
          "A **R$ 80,00**: taxa de R$ 27,20. Sobram R$ 52,80.",
          "A **R$ 87,78**: sobram de novo R$ 59,49. Só aí você empata.",
        ],
      },
      {
        type: "p",
        text: "O mesmo acontece em R$ 100: a R$ 99,99 sobram R$ 69,99; a R$ 100, sobram R$ 66. A tarifa é **por item**: 3 unidades no mesmo pedido pagam 3 tarifas.",
      },
      {
        type: "callout",
        callout: {
          type: "shortcut",
          body: "Produto barato sofre mais com a tarifa fixa. Vender em **kit** (várias peças num anúncio só) dilui os R$ 4,50, mas confira como o kit está cadastrado.",
        },
      },
    ],
    apply: [
      "Procure os seus anúncios entre R$ 80 e R$ 88: quase sempre vale descer para R$ 79,99.",
      "Faça o mesmo com os que estão entre R$ 100 e R$ 105.",
      "Teste o seu preço na Calculadora: ela avisa o degrau sozinha.",
    ],
    cta: { label: "Abrir Calculadora", href: "/calculadora" },
    sources: [
      { name: "Roi Labs: tabela de comissão da Shopee", url: "https://roilabs.com.br/blog/taxa-shopee-tabela-comissao/" },
      { name: "Hexec: taxas da Shopee 2026", url: "https://hexec.com.br/taxas-shopee" },
      { name: "Líder10: a tabela completa e quanto sobra", url: "https://lider10.com.br/blog/taxas-shopee-2026.html" },
    ],
  },
  {
    slug: "tiktok-shop-comissao-julho",
    title: "TikTok Shop: a comissão nova desde julho",
    summary: "Produto abaixo de R$ 50 paga 10% + R$ 4. Acima, 6% + R$ 6. Veja quem ganhou e quem perdeu.",
    tag: "taxas",
    date: "2026-12-22",
    readMinutes: 2,
    icon: "video",
    quick: [
      "Desde **15/07/2026**: abaixo de R$ 50 é **10% + R$ 4** por item; a partir de R$ 50, **6% + R$ 6**.",
      "O **Programa de Taxas de Envio** (frete grátis para o cliente) cobra mais 6%, com teto de R$ 50 por item.",
      "Produto barato ficou mais caro de vender: a R$ 29,90 a taxa já leva **23% do preço**.",
    ],
    body: [
      {
        type: "p",
        text: "Antes de julho, abaixo de R$ 50 a comissão era 6% + R$ 4. Agora é 10% + R$ 4. Para quem vende produto barato, cada venda ficou mais cara; acima de R$ 50, pouca coisa mudou.",
      },
      { type: "h", text: "Quanto a taxa leva do preço" },
      {
        type: "list",
        items: [
          "**R$ 29,90**: R$ 6,99 de taxa (23,4%).",
          "**R$ 49,90**: R$ 8,99 (18%).",
          "**R$ 79,90**: R$ 10,79 (13,5%).",
          "Com o programa de envio, some **6%** em todas.",
        ],
      },
      {
        type: "callout",
        callout: {
          type: "shortcut",
          body: "Na fronteira dos R$ 50 a taxa quase não muda (R$ 8,99 a R$ 49,90 e R$ 9 a R$ 50). Se o seu produto está perto disso, **R$ 50 ou mais** pode valer a pena.",
        },
      },
    ],
    apply: [
      "Liste os seus produtos abaixo de R$ 50 e veja se um kit de 2 passa da faixa.",
      'Coloque o programa de envio na conta: ele entra em "Programa de envio" na Calculadora.',
      "Confira na Central do Vendedor as taxas da sua categoria antes de fechar o preço.",
    ],
    cta: { label: "Abrir Calculadora", href: "/calculadora" },
    sources: [
      { name: "GoBots: taxas do TikTok Shop 2026", url: "https://gobots.ai/blog/taxas-tiktok-shop-2026-como-proteger-margem/" },
      { name: "Hunter Hub: comissão, frete e repasse", url: "https://hunterhub.com.br/blog/taxas-tiktok-shop/" },
      { name: "Roi Labs: TikTok Shop", url: "https://roilabs.com.br/blog/tiktok-shop/" },
    ],
  },
  {
    slug: "janeiro-mes-fraco",
    title: "Janeiro: como vender no mês mais fraco do ano",
    summary: "Volta às aulas, liquidação do que sobrou e trocas de Natal: o que fazer para janeiro não virar prejuízo.",
    tag: "datas",
    date: "2026-12-22",
    readMinutes: 2,
    icon: "flame",
    quick: [
      "Janeiro e fevereiro costumam ser **os meses mais fracos** do varejo online.",
      "As oportunidades: **volta às aulas**, **liquidação** do estoque parado e as **trocas de Natal**.",
      "Planeje desde já o Carnaval (9 de fevereiro de 2027) e o Dia do Consumidor (15 de março).",
    ],
    body: [
      {
        type: "p",
        text: "Depois do Natal, o dinheiro do cliente fica curto: IPVA, IPTU e material escolar chegam juntos. Quem espera janeiro passar perde o mês. Quem se prepara vende o que o cliente precisa agora.",
      },
      { type: "h", text: "Três jeitos de vender em janeiro" },
      {
        type: "list",
        items: [
          "**Volta às aulas**: mochilas, estojos, garrafas e organizadores. Kits completos vendem bem no Mercado Livre nessa época.",
          "**Liquidação do que sobrou**: estoque parado é dinheiro preso. Desconto progressivo (leve 2, pague menos) gira o produto sem derrubar a margem de tudo.",
          "**Trocas de Natal**: atenda rápido e bem. Na compra online, o cliente pode desistir em até 7 dias depois de receber (CDC). Uma troca bem feita vira cliente fiel.",
        ],
      },
      {
        type: "callout",
        callout: {
          type: "warning",
          body: "Liquidação também tem conta: o desconto não pode passar da sua margem. Teste o preço com o desconto na **Calculadora** antes de anunciar.",
        },
      },
    ],
    apply: [
      "Separe os produtos parados há mais de 60 dias e monte uma liquidação com prazo.",
      "Veja quais dos seus produtos servem para a volta às aulas e atualize título e fotos.",
      "Anote no calendário: Carnaval em 9/2 e Dia do Consumidor em 15/3.",
    ],
    cta: { label: "Abrir Calculadora", href: "/calculadora" },
    sources: [
      {
        name: "E-Commerce Brasil: liquidações no início do ano",
        url: "https://ecommercebrasil.com.br/noticias/liquidacoes-impulsionam-vendas-de-pmes-online-no-inicio-do-ano",
      },
      { name: "Nubimetrics: o que vender em janeiro", url: "https://academia.nubimetrics.com/br/janeiro" },
      { name: "Bling: oportunidades de vendas no início do ano", url: "https://blog.bling.com.br/vendas-inicio-ano/" },
      { name: "Stone: como fazer liquidação online", url: "https://conteudo.stone.com.br/como-fazer-liquidacao-online" },
    ],
  },
];
