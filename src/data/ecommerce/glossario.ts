/**
 * DICIONÁRIO DO VENDEDOR (Beta 2.0) — 32 termos essenciais.
 * Os `moduleId` seguem a numeração da Beta 2.0 (m0 a m9).
 * A busca e o selo "Já visto na trilha" ficam em src/lib/content/glossary.ts.
 */
import type { GlossaryCategory, GlossaryTerm } from "@/lib/content/types";

export const GLOSSARY_CATEGORIES: { id: GlossaryCategory | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "basico", label: "Básico" },
  { id: "financas", label: "Finanças" },
  { id: "anuncios", label: "Anúncios" },
  { id: "logistica", label: "Logística" },
  { id: "escala", label: "Escala" },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // =========================================================
  // FASE 0 · AQUECIMENTO (M0)
  // =========================================================
  {
    id: "marketplace",
    term: "Marketplace",
    shortName: "Shopping online com tráfego pronto",
    category: "basico",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["mercado livre", "shopee", "amazon", "magalu", "shopping", "canal"],
    oneLineDef: "É um grande shopping na internet (como Mercado Livre, Shopee e Amazon) que já tem milhões de compradores e cobra uma comissão de cada venda.",
    realExample:
      "Você anuncia uma garrafa por R$ 80 no Mercado Livre. A plataforma traz o cliente pronto e desconta, por exemplo, 16% (R$ 12,80) quando a venda acontece.",
    commonMistake: 'Achar que a comissão é "cara" e montar um site próprio zerado sem verba para anúncio — onde ninguém descobre que sua loja existe.',
  },
  {
    id: "b2c-b2b-d2c",
    term: "B2C, B2B e D2C",
    shortName: "Quem vende para quem",
    category: "basico",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["siglas", "atacado", "varejo", "fabrica", "consumidor", "c2c"],
    oneLineDef: 'Siglas que mostram quem está vendendo e quem está comprando: B é empresa, C é consumidor final, D é direto da fábrica e 2 significa "para".',
    realExample:
      "Quando você compra 50 bolsas da distribuidora por R$ 1.500, é B2B (empresa para empresa). Quando vende 1 bolsa por R$ 89 para a cliente final, é B2C.",
    commonMistake: "Comprar no varejo (preço B2C) tentando revender depois — sem comprar no preço de atacado (B2B), sua margem nasce esmagada.",
  },
  {
    id: "dropshipping",
    term: "Dropshipping",
    shortName: "Vender sem ter o estoque em casa",
    category: "basico",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["sem estoque", "fornecedor envia", "terceirizado"],
    oneLineDef: "Modelo em que você anuncia e vende o produto, mas quem embala e envia direto para o cliente é o seu fornecedor.",
    realExample: "Você vende um relógio por R$ 120 na sua loja, paga R$ 65 para o fornecedor e envia os dados do cliente para ele despachar o pacote.",
    commonMistake: "Achar que o problema é do fornecedor se o pedido atrasar 15 dias — na internet, a nota 1 estrela e o reembolso caem sempre na sua conta.",
  },
  {
    id: "sku",
    term: "SKU",
    shortName: "Código único de cada variação do produto",
    category: "basico",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["codigo", "variacao", "grade", "estoque", "cor", "tamanho"],
    oneLineDef: 'É o "CPF" de cada variação única do seu estoque: cada cor, tamanho ou voltagem diferente precisa ter o seu próprio código.',
    realExample: "Uma camiseta vendida nos tamanhos P, M e G nas cores preta e branca gera 6 SKUs diferentes (ex.: CAM-P-PT, CAM-M-PT, CAM-G-BR).",
    commonMistake: "Usar o mesmo código para variações diferentes ou códigos diferentes em cada marketplace — isso bagunça o estoque e gera venda sem produto.",
  },
  {
    id: "ticket-medio",
    term: "Ticket Médio",
    shortName: "Valor médio de cada pedido",
    category: "basico",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["valor medio", "pedido medio", "media de venda", "kit"],
    oneLineDef: "É quanto cada cliente gasta, em média, por pedido na sua loja — calculado dividindo o faturamento total pelo número de pedidos.",
    realExample: "Se você faturou R$ 3.000 em 60 pedidos no mês, seu ticket médio é R$ 50 (R$ 3.000 ÷ 60).",
    commonMistake:
      "Tentar crescer só vendendo itens soltos de R$ 20 — subir o ticket médio com kits faz você ganhar mais sem precisar dobrar o trabalho de embalagem.",
  },
  {
    id: "taxa-de-conversao",
    term: "Taxa de Conversão",
    shortName: "Quantos visitantes realmente compram",
    category: "anuncios",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["conversao", "visitas", "vendas", "porcentagem de venda"],
    oneLineDef: "É a porcentagem de pessoas que entram no seu anúncio ou loja e finalizam a compra.",
    realExample: "Se 200 pessoas visitaram seu anúncio nesta semana e 6 compraram, sua taxa de conversão é 3% (6 ÷ 200 × 100).",
    commonMistake: "Jogar dinheiro em anúncio pago quando a conversão está abaixo de 1% — antes de trazer mais gente, conserte fotos, preço e ficha técnica.",
  },
  {
    id: "faturamento-vs-lucro",
    term: "Faturamento vs. Lucro",
    shortName: "O que entra no caixa não é o que sobra",
    category: "financas",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["faturamento", "lucro", "receita", "sobra", "dinheiro no bolso"],
    oneLineDef: "Faturamento é todo o dinheiro que entrou das vendas; lucro é só o que sobra depois de pagar produto, taxas, embalagem, frete e impostos.",
    realExample:
      "Você vendeu 10 bolsas a R$ 100: seu faturamento é R$ 1.000. Tirando R$ 450 das bolsas, R$ 220 de taxas/frete e R$ 60 de imposto, seu lucro real é R$ 270.",
    commonMistake: 'Comemorar "vendi R$ 5.000!" e gastar esse valor em contas pessoais, ficando sem dinheiro para repor o estoque no mês seguinte.',
  },
  {
    id: "repasse",
    term: "Repasse",
    shortName: "Quando o dinheiro da venda cai na sua conta",
    category: "financas",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["saldo liberado", "prazo de pagamento", "transferencia", "saque"],
    oneLineDef: "É o valor líquido que o marketplace transfere para sua conta depois que o pedido é entregue e as taxas já foram descontadas.",
    realExample:
      "O cliente pagou R$ 200 hoje, mas o marketplace segura o dinheiro até a entrega + alguns dias de garantia e só libera R$ 158 para saque depois.",
    commonMistake:
      "Prometer pagar o fornecedor à vista contando com as vendas da semana — o atraso do repasse trava o caixa mesmo quando a loja está vendendo bem.",
  },
  {
    id: "mei-e-nfe",
    term: "MEI e NF-e",
    shortName: "Formalização e Nota Fiscal Eletrônica",
    category: "basico",
    phaseOrder: 0,
    moduleId: "m0",
    synonyms: ["cnpj", "imposto", "nota fiscal", "simples nacional", "teto mei"],
    oneLineDef:
      "MEI é o CNPJ simplificado para começar formalizado pagando guia mensal fixa; NF-e é a nota fiscal digital exigida por transportadoras e marketplaces para crescer.",
    realExample:
      "Ao sair do CPF para o MEI (respeitando o teto anual vigente — sempre confirme com um contador), você passa a comprar de distribuidoras oficiais e usar envios mais baratos.",
    commonMistake:
      "Estourar o limite anual do MEI sem acompanhar o faturamento acumulado e levar multa retroativa ao migrar às pressas para o Simples Nacional.",
  },

  // =========================================================
  // FASE 1 · FUNDAÇÃO E LUCRO (M1 e M2)
  // =========================================================
  {
    id: "compra-teste",
    term: "Compra-Teste",
    shortName: "Validar demanda com lote pequeno",
    category: "basico",
    phaseOrder: 1,
    moduleId: "m1",
    synonyms: ["lote inicial", "teste de produto", "estoque inicial", "validar"],
    oneLineDef: "É comprar poucas unidades de 3 a 5 produtos promissores para testar na prática qual gira rápido antes de investir pesado em estoque.",
    realExample:
      "Com R$ 1.500 de caixa, em vez de comprar 100 unidades de um único item, você compra 10 unidades de 4 itens (R$ 1.000) e guarda R$ 500 para repor o que vender primeiro.",
    commonMistake: 'Apostar 100% do capital no primeiro produto "que você acha lindo" e ficar com o dinheiro inteiro preso em caixas paradas.',
  },
  {
    id: "markup-vs-margem",
    term: "Markup vs. Margem Líquida",
    shortName: "Por que dobrar o preço não dá 50% de lucro",
    category: "financas",
    phaseOrder: 1,
    moduleId: "m2",
    synonyms: ["margem", "markup", "precificacao", "preco dobrado", "porcentagem"],
    oneLineDef: "Markup é quanto você multiplica sobre o custo; Margem Líquida é a porcentagem real do preço de venda que sobra limpa no seu bolso.",
    realExample:
      "Comprou por R$ 50 e vendeu por R$ 100 (markup 2x). Como comissão (18%), taxa fixa (R$ 6) e imposto (6%) incidem sobre R$ 100, sobram só R$ 20 — sua margem real é 20%, não 50%.",
    commonMistake: "Calcular comissão e lucro sobre o custo de compra em vez do preço final de venda — é o erro número 1 que faz loja vender no vermelho.",
  },
  {
    id: "taxa-fixa",
    term: "Taxa Fixa",
    shortName: "Tarifa em reais cobrada por unidade vendida",
    category: "financas",
    phaseOrder: 1,
    moduleId: "m2",
    synonyms: ["tarifa fixa", "taxa por unidade", "ticket baixo", "taxas ocultas"],
    oneLineDef:
      "É um valor fixo em reais (por exemplo, R$ 4 a R$ 6, variando por canal e faixa de preço) cobrado além da comissão percentual em produtos mais baratos.",
    realExample: "Num produto de R$ 24, uma taxa fixa de R$ 6 come sozinha 25% da venda! Já num kit de R$ 75, os mesmos R$ 6 representam só 8%.",
    commonMistake: "Vender itens baratos unitários sem montar kit — em muitos casos o marketplace ganha mais por pedido do que o próprio vendedor.",
  },
  {
    id: "margem-de-contribuicao",
    term: "Margem de Contribuição",
    shortName: "Quanto cada venda ajuda a pagar as contas fixas",
    category: "financas",
    phaseOrder: 1,
    moduleId: "m2",
    synonyms: ["lucro por pedido", "contribuicao", "sobra por venda"],
    oneLineDef: "É o dinheiro que sobra de uma venda após descontar os custos ligados direto àquele pedido (produto, embalagem, frete, comissão e imposto).",
    realExample:
      "Se você vende uma luminária por R$ 100 e os custos diretos somam R$ 72, cada pedido deixa R$ 28 de margem de contribuição para pagar internet, ERP, aluguel e gerar lucro.",
    commonMistake: "Confundir a sobra de cada pedido com lucro livre e esquecer que as contas fixas do mês precisam sair desse montante.",
  },
  {
    id: "ponto-de-equilibrio",
    term: "Ponto de Equilíbrio",
    shortName: "Mínimo de vendas para empatar no mês",
    category: "financas",
    phaseOrder: 1,
    moduleId: "m2",
    synonyms: ["empate", "break even", "zero a zero", "meta minima"],
    oneLineDef:
      "É a quantidade exata de pedidos (ou faturamento) que sua loja precisa fazer no mês para pagar todas as contas fixas e começar a dar lucro real.",
    realExample:
      "Se seus custos fixos são R$ 1.200/mês e cada pedido deixa R$ 20 de margem de contribuição, você precisa de 60 pedidos (R$ 1.200 ÷ R$ 20) para empatar. Do pedido 61 em diante é lucro.",
    commonMistake: "Não saber quantos pedidos precisa fazer por semana para empatar e só descobrir no dia 30 que o mês fechou no negativo.",
  },

  // =========================================================
  // FASE 2 · VITRINE E CONVERSÃO (M3 e M4)
  // =========================================================
  {
    id: "ctr",
    term: "CTR (Taxa de Clique)",
    shortName: "Quantas pessoas clicam na sua capa",
    category: "anuncios",
    phaseOrder: 2,
    moduleId: "m3",
    synonyms: ["cliques", "capa", "impressoes", "foto principal", "vitrine"],
    oneLineDef: "É a porcentagem de compradores que viram seu anúncio na busca e clicaram para abrir — depende diretamente da foto de capa, título e preço.",
    realExample:
      "Se seu anúncio apareceu 1.000 vezes na busca e recebeu 40 cliques, seu CTR é 4%. Trocar uma capa escura por foto limpa em fundo branco pode dobrar esse número.",
    commonMistake:
      'Encher a foto de capa com selos gritantes de "OFERTA" e "ENVIO JÁ" — além de poluir o visual, muitos marketplaces penalizam anúncios assim na busca.',
  },
  {
    id: "seo-de-anuncio",
    term: "SEO e Ficha Técnica",
    shortName: "Fazer o cliente achar seu produto na busca",
    category: "anuncios",
    phaseOrder: 2,
    moduleId: "m3",
    synonyms: ["titulo", "palavra chave", "busca", "algoritmo", "filtros", "atributos"],
    oneLineDef:
      "É escrever o título com as palavras exatas que o cliente digita na busca e preencher 100% dos campos da ficha técnica para aparecer nos filtros.",
    realExample:
      'Em vez de "Super Oferta Parafusadeira Top", use "Parafusadeira Sem Fio 12V Bivolt Com Maleta e 15 Bits" e preencha voltagem, marca e peso na ficha.',
    commonMistake: 'Deixar campos da ficha técnica em branco por preguiça — quando o comprador marca o filtro "Bivolt", seu anúncio simplesmente some da tela.',
  },
  {
    id: "buy-box",
    term: "Catálogo / Buy Box",
    shortName: "Disputa pelo botão principal de compra",
    category: "anuncios",
    phaseOrder: 2,
    moduleId: "m4",
    synonyms: ["catalogo", "mercado livre", "amazon", "destaque", "ganhar oferta"],
    oneLineDef:
      'É a página única de um produto conhecido (como no Mercado Livre e Amazon) onde vários vendedores disputam quem aparece como opção principal no botão "Comprar".',
    realExample:
      "Dois vendedores vendem a mesma garrafa: um a R$ 89 no envio lento e outro a R$ 92 no Full com entrega amanhã. Muitas vezes o de R$ 92 vence a Buy Box pela entrega mais rápida.",
    commonMistake:
      "Entrar em guerra de centavos baixando o preço todo dia sem perceber que o que faz ganhar a Buy Box é o conjunto: preço + frete rápido + reputação verde.",
  },
  {
    id: "social-commerce",
    term: "Social Commerce",
    shortName: "Vender direto por vídeos curtos e redes",
    category: "anuncios",
    phaseOrder: 2,
    moduleId: "m4",
    synonyms: ["tiktok shop", "shopee video", "reels", "afiliados", "criadores", "video curto"],
    oneLineDef:
      "É vender por descoberta dentro de redes e vídeos curtos (TikTok Shop, Shopee Vídeo, Reels), onde o cliente vê o produto em ação e compra no mesmo toque.",
    realExample:
      "Um vídeo de 18 segundos mostrando um organizador resolvendo uma gaveta bagunçada gera 40 pedidos orgânicos de pessoas que nem estavam procurando aquilo antes.",
    commonMistake:
      "Postar vídeo parado só girando o produto com música genérica — sem mostrar a dor real nos primeiros 3 segundos, o público desliza para o próximo vídeo.",
  },
  {
    id: "live-commerce",
    term: "Live Commerce",
    shortName: "Vender ao vivo, com o chat comprando",
    category: "anuncios",
    phaseOrder: 2,
    moduleId: "mlive",
    synonyms: ["live", "ao vivo", "live shopping", "tiktok live", "shopee live", "instagram live", "transmissao"],
    oneLineDef:
      "É vender numa transmissão ao vivo: você mostra o produto funcionando, responde o chat na hora e o cliente compra sem sair da live (no TikTok Shop e na Shopee).",
    realExample:
      "Numa live de 30 minutos na Shopee, você mostra 3 garrafas térmicas, responde \"mantém quente quanto tempo?\" com um termômetro na câmera e vende 25 unidades com o cupom LIVE10.",
    commonMistake: 'Abrir a live e ficar minutos "esperando o pessoal entrar": quem chega vê a tela parada e vai embora. Comece já mostrando o produto e a oferta.',
  },
  {
    id: "afiliado",
    term: "Afiliado (criador afiliado)",
    shortName: "Quem divulga e ganha por venda",
    category: "anuncios",
    phaseOrder: 2,
    moduleId: "mlive",
    synonyms: ["afiliados", "criador", "creator", "influenciador", "comissao de afiliado", "parceiro"],
    oneLineDef: "É a pessoa que faz vídeo ou live dos seus produtos e ganha uma comissão, que você define, só quando a venda acontece.",
    realExample:
      "Você oferece 15% para criadores no TikTok Shop. Uma criadora de rotina faz live da sua garrafa de R$ 69 e vende 40 unidades: ela recebe R$ 10,35 por venda.",
    commonMistake: "Esquecer a comissão da afiliada na conta do preço: somada à taxa da plataforma e ao programa de frete, ela pode engolir todo o lucro.",
  },

  // =========================================================
  // FASE 3 · OPERAÇÃO BLINDADA (M5, M6 e M7)
  // =========================================================
  {
    id: "peso-cubado",
    term: "Peso Cubado",
    shortName: "Pagar frete pelo espaço da caixa, não pelo peso",
    category: "logistica",
    phaseOrder: 3,
    moduleId: "m5",
    synonyms: ["cubagem", "tamanho da caixa", "diferenca de frete", "embalagem"],
    oneLineDef:
      "É o cálculo que transforma o volume (altura × largura × comprimento) da caixa em peso para cobrar o frete quando a embalagem é grande para um item leve.",
    realExample:
      "Um travesseiro pesa só 400 g na balança, mas ocupa o espaço equivalente a 3 kg no caminhão. A transportadora cobra o frete de 3 kg — e pode debitar a diferença depois.",
    commonMistake:
      'Usar uma caixa gigante para um produto pequeno "porque era a que tinha" — você paga frete pelo ar e o produto ainda chacoalha e quebra no caminho.',
  },
  {
    id: "sla-expedicao",
    term: "SLA (Prazo de Postagem)",
    shortName: "Compromisso de despachar o pedido no horário",
    category: "logistica",
    phaseOrder: 3,
    moduleId: "m5",
    synonyms: ["prazo", "coleta", "atraso", "postagem", "envio no mesmo dia"],
    oneLineDef: "É o tempo máximo combinado com o canal para separar, embalar e entregar o pacote na coleta ou agência sem contar atraso.",
    realExample:
      "Se os pedidos até 13h precisam sair na coleta das 14h, uma loja organizada separa tudo em lotes pela manhã para fechar as caixas às 13h30 com folga.",
    commonMistake: "Deixar para imprimir etiquetas em cima da hora — 3 pedidos atrasados na semana já bastam para derrubar a exposição dos seus anúncios.",
  },
  {
    id: "fulfillment",
    term: "Fulfillment (Full)",
    shortName: "Estoque guardado e enviado pelo marketplace",
    category: "logistica",
    phaseOrder: 3,
    moduleId: "m5",
    synonyms: ["full", "fba", "centro de distribuicao", "armazenagem", "envio rapido"],
    oneLineDef:
      "Serviço em que você manda lotes dos seus produtos para o galpão do marketplace, e eles mesmos armazenam, embalam e entregam super rápido (até no dia seguinte).",
    realExample:
      "Você envia 150 unidades do seu fone campeão para o Full. Ele ganha selo de entrega rápida, sobe nas buscas e libera 2 horas do seu dia na bancada.",
    commonMistake: "Mandar produto lento (encalhado) para o Full — depois de meses parado lá, você paga taxa de armazenagem prolongada e come toda a margem.",
  },
  {
    id: "termometro-reputacao",
    term: "Termômetro / Reputação",
    shortName: "A nota de confiança da sua loja no canal",
    category: "logistica",
    phaseOrder: 3,
    moduleId: "m6",
    synonyms: ["reputacao", "verde", "amarelo", "reclamacao", "cancelamento", "saude da conta"],
    oneLineDef:
      "É o painel de saúde que mede seus atrasos, cancelamentos e reclamações — enquanto a estrela do produto convence o cliente, o termômetro convence o algoritmo.",
    realExample:
      "Uma conta com termômetro verde escuro aparece no topo das buscas e paga menos no frete; se cair para amarelo por cancelamentos, as vendas podem despencar pela metade.",
    commonMistake:
      "Cancelar pedido porque esqueceu de atualizar o estoque — cancelamento por culpa do vendedor é uma das faltas que mais derrubam o termômetro.",
  },
  {
    id: "logistica-reversa-cdc",
    term: "Logística Reversa e CDC",
    shortName: "Regras de troca e devolução na internet",
    category: "logistica",
    phaseOrder: 3,
    moduleId: "m7",
    synonyms: ["devolucao", "troca", "arrependimento", "7 dias", "codigo do consumidor", "garantia"],
    oneLineDef:
      "Pelo Código de Defesa do Consumidor, quem compra online tem 7 dias corridos após receber para desistir sem custo (logística reversa), além da garantia legal por defeito.",
    realExample:
      "Se em 100 vendas de R$ 100, 4 clientes devolvem gerando R$ 25 de custo médio cada (R$ 100 no mês), você precisa prever cerca de 1% a 2% no seu preço para absorver isso.",
    commonMistake:
      "Recusar devolução dentro dos 7 dias ou reembolsar sem filmar a abertura do pacote devolvido — o primeiro dá punição legal; o segundo abre porta para golpe.",
  },
  {
    id: "ltv",
    term: "LTV (Valor do Cliente no Tempo)",
    shortName: "Quanto um cliente fiel deixa de lucro ao longo do tempo",
    category: "escala",
    phaseOrder: 3,
    moduleId: "m7",
    synonyms: ["recompra", "fidelizacao", "cliente recorrente", "pos venda", "lifetime value"],
    oneLineDef:
      "É a soma de todo o lucro que um mesmo cliente gera para sua loja quando volta a comprar várias vezes — sem você precisar pagar anúncio de novo.",
    realExample: "A cliente Ana compra suplementos a cada 4 meses deixando R$ 25 de lucro por pedido. Em 2 anos (6 compras), o LTV dela é R$ 150.",
    commonMistake:
      'Tratar cada venda como "tchau e bênção" sem caprichar no unboxing nem no pós-venda — conquistar um cliente novo custa muito mais caro do que vender de novo para quem já confia em você.',
  },

  // =========================================================
  // FASE 4 · TRAÇÃO E ESCALA (M8 e M9)
  // =========================================================
  {
    id: "acos-e-roas",
    term: "ACOS e ROAS",
    shortName: "O termômetro de lucro dos anúncios pagos",
    category: "anuncios",
    phaseOrder: 4,
    moduleId: "m8",
    synonyms: ["ads", "mercado ads", "shopee ads", "trafego pago", "retorno", "investimento"],
    oneLineDef:
      "ACOS é a porcentagem da venda gasta em anúncio (quanto menor, melhor); ROAS é quantos reais voltaram para cada R$ 1 investido (quanto maior, melhor).",
    realExample:
      "Você gastou R$ 80 em Ads e vendeu R$ 400: seu ACOS é 20% (80 ÷ 400) e seu ROAS é 5x (400 ÷ 80). Se sua margem antes do Ads era 25%, ainda sobrou 5% líquido.",
    commonMistake:
      "Aumentar a verba de uma campanha que fatura muito mas tem ACOS de 30% num produto com margem de 20% — isso é pagar para perder dinheiro mais rápido.",
  },
  {
    id: "curva-abc",
    term: "Curva ABC",
    shortName: "Separar seus campeões do que só ocupa espaço",
    category: "escala",
    phaseOrder: 4,
    moduleId: "m8",
    synonyms: ["pareto", "80 20", "campeoes", "encalhado", "reposicao", "mix de produtos"],
    oneLineDef:
      "Método que classifica seu estoque por importância nas vendas: Curva A são os poucos campeões (até 80% do faturamento), B são os intermediários e C os itens lentos.",
    realExample:
      "Numa loja com 40 produtos, 5 itens (Curva A) geram R$ 24.000 de R$ 30.000 vendidos no mês. A prioridade absoluta de reposição de caixa vai para esses 5.",
    commonMistake:
      "Gastar o dinheiro da reposição comprando novidade ou item Curva C enquanto o campeão Curva A fica 10 dias zerado perdendo posição no ranking.",
  },
  {
    id: "erp",
    term: "ERP e Hub de Integração",
    shortName: "O cérebro que controla vários canais num estoque só",
    category: "escala",
    phaseOrder: 4,
    moduleId: "m9",
    synonyms: ["bling", "tiny", "multicanal", "integracao", "automacao", "sistema"],
    oneLineDef:
      "Sistema de gestão (como Bling ou Tiny) que conecta Mercado Livre, Shopee e Loja Própria ao mesmo estoque, emite notas fiscais em lote e organiza o financeiro.",
    realExample:
      "Você tem a última unidade de uma cafeteira. Quando ela vende na Shopee, o ERP zera automaticamente o anúncio no Mercado Livre segundos depois, evitando cancelamento.",
    commonMistake:
      'Achar que pagar R$ 100 a R$ 400/mês num ERP é "gasto" quando você já faz centenas de pedidos — um único dia de cancelamentos por furo de estoque custa muito mais caro.',
  },
  {
    id: "dre-e-fluxo-de-caixa",
    term: "DRE e Fluxo de Caixa",
    shortName: "O exame de saúde financeira da loja",
    category: "financas",
    phaseOrder: 4,
    moduleId: "m9",
    synonyms: ["dre", "fluxo de caixa", "capital de giro", "fechamento do mes", "balanco"],
    oneLineDef:
      "A DRE mostra se sua operação deu lucro ou prejuízo no mês; o Fluxo de Caixa mostra se há dinheiro disponível na conta hoje para pagar os boletos no vencimento.",
    realExample:
      "Sua DRE fechou com R$ 6.000 de lucro no papel, mas o caixa está zerado porque R$ 4.000 ainda estão para cair nos repasses e R$ 2.000 viraram estoque novo.",
    commonMistake:
      "Olhar só o saldo do banco para saber se a loja vai bem — saldo alto pode ser dinheiro que ainda vai pagar fornecedor, e saldo baixo pode ser lucro preso em estoque.",
  },
  {
    id: "cac",
    term: "CAC (Custo de Aquisição)",
    shortName: "Quanto custa trazer 1 cliente novo",
    category: "escala",
    phaseOrder: 4,
    moduleId: "m9",
    synonyms: ["aquisicao", "trafego externo", "meta ads", "google ads", "loja propria"],
    oneLineDef: "É o valor médio gasto em anúncios e marketing para conquistar cada novo comprador — métrica essencial principalmente na loja própria.",
    realExample: "Você investiu R$ 600 em anúncios no Instagram e trouxe 30 novos clientes no mês: seu CAC foi de R$ 20 por cliente (R$ 600 ÷ 30).",
    commonMistake:
      "Pagar R$ 35 de CAC para vender um produto que deixa R$ 25 de margem, sem ter estratégia de kit ou recompra (LTV) para recuperar esse investimento.",
  },
  {
    id: "pro-labore",
    term: "Pró-Labore",
    shortName: "O salário fixo do dono da loja",
    category: "financas",
    phaseOrder: 4,
    moduleId: "m9",
    synonyms: ["salario", "retirada", "conta pessoal", "dono", "reserva"],
    oneLineDef:
      "É o valor fixo que você combina de transferir da conta da empresa para sua conta pessoal todo mês pelo seu trabalho — separado do caixa de giro e da reserva.",
    realExample:
      "A loja deu R$ 4.500 de lucro líquido no mês: você retira R$ 2.000 fixos de pró-labore, guarda R$ 1.000 na reserva de emergência e reinveste R$ 1.500 em estoque Curva A.",
    commonMistake:
      "Passar o cartão da loja no supermercado e no posto toda semana — misturar contas destrói a clareza financeira e impede a empresa de crescer.",
  },
];

/**
 * Aulas que JÁ EXISTEM e tratam de cada termo. Conta para o selo "Já visto na trilha"
 * junto com os selos "Traduzindo" das aulas (que contam sozinhos).
 * Quando a Sprint 3 colocar os selos nessas aulas, este mapa pode encolher.
 */
export const GLOSSARY_SEEN_IN: Record<string, string[]> = {
  "markup-vs-margem": ["1-1"],
  "taxa-fixa": ["1-2"],
  ctr: ["1-3"],
  "seo-de-anuncio": ["1-3"],
  "peso-cubado": ["1-4"],
  "termometro-reputacao": ["1-5", "3-1", "m4-1"],
  "acos-e-roas": ["2-1"],
  "curva-abc": ["2-2"],
  "ticket-medio": ["2-3"],
  "social-commerce": ["2-4"],
  "live-commerce": ["2-4", "live-1", "live-3"],
  afiliado: ["live-4"],
  ltv: ["3-2"],
  "sla-expedicao": ["3-3"],
  erp: ["3-4"],
  "dre-e-fluxo-de-caixa": ["3-5", "3-boss"],
};
