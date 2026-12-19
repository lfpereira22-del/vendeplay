import type { Track } from "@/lib/content/types";
import { desafioModulo1, desafioModulo2 } from "./ecommerce/desafios";
import { fasesEcommerce } from "./ecommerce/fases";
import { GLOSSARY_CATEGORIES, GLOSSARY_SEEN_IN, GLOSSARY_TERMS } from "./ecommerce/glossario";
import { modulo0 } from "./ecommerce/modulo-0";
import { modulo3 } from "./ecommerce/modulo-3";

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
  mentor: { name: "Léo", role: "Seu mentor de vendas", avatar: "/images/mentor/leo.webp" },

  onboarding: {
    firstLessonId: "1-1",
    advancedLevels: ["seller"],
    welcomeImage: "/images/boas-vindas.webp",
    levels: [
      { id: "zero", label: "Tô começando do zero", description: "Nunca vendi online: começo pelo básico", icon: "sprout" },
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

  phases: fasesEcommerce,
  glossary: { categories: GLOSSARY_CATEGORIES, terms: GLOSSARY_TERMS, seenIn: GLOSSARY_SEEN_IN },
  modules: [
    /* Módulo 0 (Primeiros Passos): obrigatório para quem começa do zero → ./ecommerce/modulo-0.ts */
    modulo0,

    /* ================================================================ */
    /*  MÓDULO 1 — 30 atividades (5 lições × 5 + Chefão com 5)            */
    /* ================================================================ */
    {
      id: "m1",
      number: 1,
      title: "Do Zero à Primeira Venda Lucrativa",
      subtitle: "Preço, taxas, anúncio, envio e atendimento",
      icon: "rocket",
      cover: "/images/modulo-1-capa.webp",
      premium: false,
      lessons: [
        /* ---------------------------- 1.1 ---------------------------- */
        {
          id: "1-1",
          code: "1.1",
          title: "O Mito do Preço Dobrado",
          subtitle: "Por que multiplicar o custo por 2 quebra lojas",
          icon: "percent",
          art: "/images/trilha-1-1.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Margem se calcula sobre o preço de venda: custo, comissão, taxa fixa e imposto saem todos dele.",
          cards: [
            {
              id: "c-1-1-1",
              type: "chat_pill",
              icon: "calculator",
              badge: "Papo Reto",
              title: "Comprou por 50, vendeu por 100... lucrou 50%?",
              message:
                "Calma lá! Essa é a armadilha número 1 de quem começa. Nos marketplaces, a comissão e o imposto são cobrados sobre o **preço de venda** (os R$ 100), não sobre o que você pagou no fornecedor.",
              callout: { type: "takeaway", body: "Margem olha para o **preço final**, nunca só para o custo." },
              image: "/images/pill-preco-dobrado.webp",
              visual: {
                kind: "breakdown",
                title: "Venda de R$ 100 (produto de R$ 50)",
                total: 100,
                rows: [
                  { label: "Produto", value: 50, icon: "package" },
                  { label: "Comissão 18%", value: 18, icon: "percent" },
                  { label: "Imposto 6%", value: 6, icon: "receipt" },
                  { label: "Taxa fixa", value: 6, icon: "tag" },
                ],
                resultLabel: "Sobra no bolso",
                note: "Sobraram R$ 20 (20% da venda), e não os R$ 50 que parecia.",
              },
            },
            {
              id: "c-1-1-2",
              type: "multiple_choice",
              icon: "coins",
              question:
                "Bora fazer uma conta rápida de padaria: você pagou R$ 40 no produto e vendeu por R$ 100. O marketplace levou 18% de comissão (R$ 18) + R$ 6 de taxa fixa, e seu imposto foi 6% (R$ 6). Quanto sobrou limpo no seu bolso?",
              options: [
                { id: "a", text: "R$ 60,00 (60% de lucro)" },
                { id: "b", text: "R$ 36,00 (36% de lucro)" },
                { id: "c", text: "R$ 30,00 (30% de lucro)" },
                { id: "d", text: "R$ 24,00 (24% de lucro)" },
              ],
              correctId: "c",
              explanation: {
                correct: "Na mosca! R$ 100 − R$ 40 (custo) − R$ 18 (comissão) − R$ 6 (taxa fixa) − R$ 6 (imposto) = R$ 30 limpos no bolso.",
                wrong: "Quase! Muita gente esquece de somar a taxa fixa ou o imposto. Tirando R$ 40 + R$ 18 + R$ 6 + R$ 6 dos R$ 100, sobram exatamente R$ 30.",
              },
            },
            {
              id: "c-1-1-3",
              type: "order_steps",
              icon: "listOrdered",
              instruction: "Para nunca mais chutar preço, monte a ordem certa do cálculo de precificação:",
              steps: [
                { id: "s1", text: "Levantar o custo real do produto + embalagem", icon: "package" },
                { id: "s2", text: "Somar comissão do marketplace + imposto + taxa fixa", icon: "percent" },
                { id: "s3", text: "Definir a margem líquida que você quer lucrar", icon: "target" },
                { id: "s4", text: "Checar se o preço final faz sentido frente à concorrência", icon: "store" },
              ],
              explanation: {
                correct:
                  "Perfeito! Primeiro você olha seus números, depois olha o mercado. Quem copia o preço do vizinho sem fazer conta acaba pagando para trabalhar.",
                wrong: "Opa, inverteu um passo! Sempre comece pelos seus custos e taxas antes de olhar o concorrente.",
              },
            },
            {
              id: "c-1-1-4",
              type: "margin_challenge",
              icon: "sliders",
              question:
                "Seu produto custou R$ 50. O marketplace cobra 20% de comissão + R$ 6 de taxa fixa, e seu imposto é 6%. Você quer pelo menos 25% de lucro líquido. Qual preço salva sua margem?",
              product: { name: "Fone Bluetooth", art: "headphone" },
              params: { productCost: 50, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 25,
              mode: { kind: "choice", options: [{ price: 80 }, { price: 100 }, { price: 120 }] },
              explanation: {
                correct: "Mandou bem! A R$ 120 você bate a meta de 25% com folga para aguentar cupons ou anúncios pagos.",
                wrong: "Nesse preço a margem fica apertada demais. A R$ 120 você garante R$ 32,80 líquidos (27,3%) e trabalha tranquilo.",
              },
            },
            {
              id: "c-1-1-5",
              type: "multiple_choice",
              icon: "shieldAlert",
              question:
                "Você descobriu que um concorrente vende o mesmo item por R$ 49,90. Pelas suas contas, nesse preço seu lucro seria de apenas 2%. Qual a jogada mais inteligente?",
              options: [
                { id: "a", text: "Abaixar para R$ 48,90 só para ganhar a venda" },
                { id: "b", text: "Montar um kit com 2 unidades para diluir a taxa fixa e fugir da guerra de preço" },
                { id: "c", text: "Desistir de vender online" },
              ],
              correctId: "b",
              explanation: {
                correct: "É isso! Guerra de preço só enriquece o marketplace. Criar kits e melhorar o anúncio protege seu lucro.",
                wrong: "Cuidado: vender com 2% de margem significa que 1 devolução apaga o lucro de 50 vendas. Montar kits é a melhor saída!",
              },
            },
          ],
        },

        /* ---------------------------- 1.2 ---------------------------- */
        {
          id: "1-2",
          code: "1.2",
          title: "Taxas Ocultas dos Marketplaces",
          subtitle: "Os 4 ralos silenciosos que comem seu lucro",
          icon: "receipt",
          art: "/images/trilha-1-2.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Taxa fixa, frete grátis, antecipação e embalagem são os ralos silenciosos. Em ticket baixo, kit é obrigatório.",
          cards: [
            {
              id: "c-1-2-1",
              type: "chat_pill",
              icon: "receipt",
              badge: "Olho Vivo",
              title: "Não existe só a comissão percentual",
              message:
                "Quando o dinheiro cai na conta menor do que você esperava, quase sempre o culpado está em um desses 4 itens: **taxa fixa** por unidade, **subsídio de frete grátis**, **antecipação de recebíveis** ou **embalagem esquecida**.",
              callout: { type: "warning", body: "Em produtos baratos (abaixo de R$ 79), a **taxa fixa** pesa muito mais que a comissão!" },
              image: "/images/pill-taxas-ocultas.webp",
              visual: {
                kind: "checklist",
                title: "Confira na sua planilha:",
                items: ["Taxa fixa por unidade vendida", "Subsídio do frete grátis", "Antecipação de recebíveis", "Caixa, fita, etiqueta e plástico-bolha"],
              },
            },
            {
              id: "c-1-2-2",
              type: "multiple_choice",
              icon: "percent",
              question: "Qual dessas despesas costuma ser esquecida na planilha, mas derruba o lucro no fim do mês?",
              options: [
                { id: "a", text: "Caixa, fita, etiqueta térmica e plástico-bolha" },
                { id: "b", text: "A comissão padrão do marketplace" },
                { id: "c", text: "O valor pago ao fornecedor" },
              ],
              correctId: "a",
              explanation: {
                correct: "Exato! R$ 2 ou R$ 3 de embalagem por pedido parecem pouco, mas em 500 vendas no mês são R$ 1.500 saindo do seu caixa.",
                wrong: "A comissão e o fornecedor todo mundo lembra. O que passa batido são os insumos de envio (caixa, fita, etiqueta e plástico-bolha).",
              },
            },
            {
              id: "c-1-2-3",
              type: "visual_battle",
              icon: "scale",
              question: "Onde a taxa fixa de R$ 6,00 dói mais no seu bolso? Toque na opção mais perigosa:",
              a: {
                label: "Produto A",
                reveal: "Consome 30% da venda só na taxa fixa",
                visual: {
                  kind: "ad",
                  imageSrc: "/images/produto-caneca.webp",
                  product: "mug",
                  photo: "clean",
                  title: "Caneca de Cerâmica 300ml",
                  price: 20,
                  note: "Taxa fixa: R$ 6,00",
                },
              },
              b: {
                label: "Produto B",
                reveal: "Consome apenas 4% da venda",
                visual: {
                  kind: "ad",
                  imageSrc: "/images/produto-smartwatch.webp",
                  product: "watch",
                  photo: "clean",
                  title: "Relógio Smartwatch Esportivo",
                  price: 150,
                  note: "Taxa fixa: R$ 6,00",
                },
              },
              correct: "a",
              explanation: {
                correct:
                  "Acertou em cheio! Em itens baratos, a taxa fixa devora uma fatia gigante do preço. Por isso, vender kits é obrigatório em ticket baixo.",
                wrong: "Olhe a proporção: R$ 6 em uma venda de R$ 20 equivale a 30% do preço! Em R$ 150, são só 4%.",
              },
            },
            {
              id: "c-1-2-4",
              type: "margin_challenge",
              icon: "boxes",
              question:
                "Você vende um item que custa R$ 12 (comissão 20%, imposto 6%, taxa fixa R$ 6 por pedido). Compare vender 1 unidade por R$ 25 ou um kit com 3 unidades por R$ 75:",
              product: { name: "Caneca de Cerâmica", art: "mug", image: "/images/produto-caneca.webp", kitImage: "/images/produto-caneca-kit3.webp" },
              params: { productCost: 12, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 15,
              mode: {
                kind: "choice",
                options: [
                  { price: 25, label: "1 unidade", units: 1 },
                  { price: 75, label: "Kit com 3", units: 3 },
                ],
              },
              explanation: {
                correct: "Baita sacada! Como a taxa fixa de R$ 6 é cobrada uma única vez no kit, sua margem salta de 2% para 18% com o mesmo produto.",
                wrong: "Na venda avulsa sobram só 50 centavos! No kit com 3, você paga a taxa fixa uma vez só e lucra R$ 13,50.",
              },
            },
            {
              id: "c-1-2-5",
              type: "multiple_choice",
              icon: "truck",
              question:
                "O marketplace te convidou para ativar o “Programa de Frete Grátis” cobrando +6% de comissão extra. O que você faz antes de clicar em Aceitar?",
              options: [
                { id: "a", text: "Aceito na hora, frete grátis sempre dá lucro" },
                { id: "b", text: "Recalculo o preço dos anúncios embutindo esses 6% antes de ativar" },
                { id: "c", text: "Nunca ativo, porque ninguém liga para frete grátis" },
              ],
              correctId: "b",
              explanation: {
                correct: "Perfeito! Frete grátis aumenta muito as vendas, mas os 6% precisam estar na conta do preço para não sair do seu lucro.",
                wrong: "Frete grátis vende mais, sim — mas nunca ative sem antes ajustar a precificação para cobrir a taxa extra.",
              },
            },
          ],
        },

        /* ---------------------------- 1.3 ---------------------------- */
        {
          id: "1-3",
          code: "1.3",
          title: "O Anúncio que Vende Sozinho",
          subtitle: "Foto limpa, título pesquisável e ficha técnica",
          icon: "camera",
          art: "/images/trilha-1-3.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Capa limpa no fundo branco, título do jeito que o cliente busca e ficha técnica 100% preenchida.",
          cards: [
            {
              id: "c-1-3-1",
              type: "chat_pill",
              icon: "sparkles",
              badge: "Vitrine Digital",
              title: "Na internet, o cliente compra com os olhos",
              message:
                "Você tem menos de 2 segundos para chamar atenção na tela do celular. Uma foto de capa com **fundo branco puro**, sem poluição visual, faz o algoritmo entregar seu anúncio para muito mais gente.",
              callout: { type: "shortcut", body: "Foto de capa = produto limpo ocupando **85% do quadro**. Selos e benefícios ficam da 2ª foto em diante!" },
              image: "/images/pill-anuncio-capa.webp",
              visual: {
                kind: "ad",
                product: "headphone",
                photo: "clean",
                imageSrc: "/images/exemplo-fone-capa.webp",
                title: "Fone de Ouvido Bluetooth Sem Fio com Microfone",
                price: 129.9,
                rating: 4.8,
                sold: "+1 mil vendidos",
                freeShipping: true,
              },
            },
            {
              id: "c-1-3-2",
              type: "visual_battle",
              icon: "image",
              question: "Qual dessas capas recebe mais cliques e passa no filtro do algoritmo?",
              a: {
                label: "Fundo branco",
                reveal: "Padrão profissional de marketplace",
                visual: {
                  kind: "ad",
                  imageSrc: "/images/exemplo-fone-capa.webp",
                  product: "headphone",
                  photo: "clean",
                  title: "Fone de Ouvido Bluetooth Sem Fio",
                  price: 129.9,
                  rating: 4.8,
                },
              },
              b: {
                label: "Selo OFERTA",
                reveal: "Visual poluído e penalizado na busca",
                visual: {
                  kind: "ad",
                  imageSrc: "/images/produto-fone-poluido.webp",
                  product: "headphone",
                  photo: "cluttered",
                  badge: "OFERTA",
                  title: "Fone de Ouvido Bluetooth Sem Fio",
                  price: 129.9,
                  rating: 4.8,
                },
              },
              correct: "a",
              explanation: {
                correct: "Isso aí! Foto limpa transmite confiança imediata e evita que o marketplace derrube a exposição do seu anúncio.",
                wrong:
                  "Selo “OFERTA” e fundo bagunçado parecem chamar atenção, mas na prática o algoritmo penaliza e o cliente desconfia. Vá de fundo branco puro!",
              },
            },
            {
              id: "c-1-3-3",
              type: "order_steps",
              icon: "type",
              instruction: "Monte o título perfeito pensando em como o cliente digita na barra de busca:",
              livePreview: { label: "Título do anúncio", joiner: " " },
              steps: [
                { id: "t1", text: "Parafusadeira Sem Fio" },
                { id: "t2", text: "12V Bivolt" },
                { id: "t3", text: "Com Maleta e 15 Bits" },
                { id: "t4", text: "Uso Profissional" },
              ],
              explanation: {
                correct:
                  "Excelente! Produto primeiro, depois especificação técnica (voltagem/tamanho) e por fim os diferenciais. É exatamente assim que as pessoas buscam.",
                wrong: "Dica: comece sempre pelo nome exato do produto, seguido da especificação principal (12V Bivolt) e depois os acessórios.",
              },
            },
            {
              id: "c-1-3-4",
              type: "multiple_choice",
              icon: "fileCheck",
              question: "Por que preencher 100% da Ficha Técnica (marca, cor, peso, voltagem, material) é tão importante?",
              options: [
                { id: "a", text: "Só para deixar o anúncio mais bonito" },
                { id: "b", text: "Porque os filtros de busca do site só mostram seu produto se os campos estiverem preenchidos" },
                { id: "c", text: "Não faz diferença, ninguém lê ficha técnica" },
              ],
              correctId: "b",
              explanation: {
                correct: "Na veia! Quando o cliente marca o filtro “110V” ou “Cor Preta” na lateral, anúncios com a ficha vazia simplesmente somem da tela.",
                wrong: "Faz muita diferença! Os filtros de busca leem a ficha técnica. Se você deixa em branco, seu anúncio fica invisível para quem filtra.",
              },
            },
            {
              id: "c-1-3-5",
              type: "multiple_choice",
              icon: "search",
              question: "Qual dessas palavras você NUNCA deve colocar no título do seu anúncio?",
              options: [
                { id: "a", text: "O modelo e a voltagem do produto" },
                { id: "b", text: "“Promoção Imperdível”, “Envio Já” ou “Barato”" },
                { id: "c", text: "A quantidade de peças do kit" },
              ],
              correctId: "b",
              explanation: {
                correct:
                  "Boa! Ninguém digita “promoção imperdível” na busca. Cada caractere do título vale ouro — use só palavras que o comprador realmente pesquisa.",
                wrong: "Evite “Promoção” ou “Envio Já” no título: elas desperdiçam espaço precioso que deveria ter características buscáveis do produto.",
              },
            },
            {
              id: "c-1-3-6",
              type: "xray",
              icon: "search",
              scenario: "listing",
              prompt: "Esse anúncio quase não vende. Ache os 3 erros que estão travando as vendas:",
              headerTitle: "Parafusadeira Sem Fio 12V",
              headerNote: "Prévia do anúncio",
              zones: [
                {
                  id: "capa",
                  label: "Foto de capa",
                  value: "Parafusadeira com selo vermelho “OFERTA” e fundo colorido",
                  icon: "image",
                  isError: true,
                  feedback: "Selo e fundo poluído derrubam a exposição. A capa pede **fundo branco** e o produto ocupando quase toda a foto.",
                },
                {
                  id: "titulo",
                  label: "Título",
                  value: "PROMOÇÃO IMPERDÍVEL Parafusadeira Barata Envio Já",
                  icon: "type",
                  isError: true,
                  feedback: "Ninguém busca “promoção imperdível”. Comece pelo produto: **Parafusadeira Sem Fio 12V Bivolt com Maleta**.",
                },
                {
                  id: "preco",
                  label: "Preço",
                  value: "R$ 189,90 · em até 6x sem juros",
                  icon: "tag",
                  isError: false,
                  feedback: "Preço claro e com parcelamento ajuda o cliente a decidir.",
                },
                {
                  id: "fotos",
                  label: "Fotos 2 a 5",
                  value: "Maleta aberta, os 15 bits, medidas e a parafusadeira em uso",
                  icon: "camera",
                  isError: false,
                  feedback: "Da 2ª foto em diante é o lugar certo de mostrar acessórios, medidas e o produto em uso.",
                },
                {
                  id: "ficha",
                  label: "Ficha técnica",
                  value: "Marca: —   Voltagem: —   Peso: —",
                  icon: "fileCheck",
                  isError: true,
                  feedback: "Ficha vazia = anúncio **invisível** para quem filtra por “Bivolt” ou pela marca.",
                },
                {
                  id: "frete",
                  label: "Entrega",
                  value: "Frete grátis · chega amanhã",
                  icon: "truck",
                  isError: false,
                  feedback: "Frete grátis e prazo curto aumentam as vendas. Nada a corrigir aqui.",
                },
              ],
              explanation: {
                correct: "Raio-X perfeito! Capa limpa, título com as palavras que o cliente busca e ficha completa fazem o anúncio aparecer e vender.",
                wrong:
                  "Você achou os 3 erros, mas marcou pontos que estavam certos. Preço claro, fotos de detalhe a partir da 2ª e frete grátis ajudam a vender.",
                callout: { type: "takeaway", body: "Anúncio que vende sozinho = **capa limpa + título buscável + ficha técnica 100%**." },
              },
            },
          ],
        },

        /* ---------------------------- 1.4 ---------------------------- */
        {
          id: "1-4",
          code: "1.4",
          title: "Embalagem e Logística sem Prejuízo",
          subtitle: "Evite avarias, peso cubado e atrasos no envio",
          icon: "package",
          art: "/images/trilha-1-4.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 3,
          summary: "Caixa do tamanho certo, conferência antes de lacrar, etiqueta plana e postagem no prazo.",
          cards: [
            {
              id: "c-1-4-1",
              type: "chat_pill",
              icon: "package",
              badge: "Operação Redonda",
              title: "Sua embalagem é o primeiro aperto de mão",
              message:
                "No caminho até o cliente, o pacote passa por esteiras, vans e empilhamento. Embalar bem evita devolução por quebra — e escolher a caixa do tamanho certo evita pagar frete extra por **peso cubado**.",
              callout: {
                type: "translate",
                title: "Traduzindo: peso cubado",
                body: "Quando a caixa é grande demais para um item leve, você paga pelo **espaço que ela ocupa** no caminhão, não pelo peso.",
                glossaryTermId: "peso-cubado",
              },
              image: "/images/pill-embalagem.webp",
              visual: {
                kind: "box",
                fit: "oversized",
                dims: "30 × 20 × 20 cm",
                label: "Produto leve de 200 g",
                weightNote: "Cobrado como 2 kg (30×20×20 ÷ 6.000)",
                imageSrc: "/images/exemplo-peso-cubado.webp",
              },
            },
            {
              id: "c-1-4-2",
              type: "multiple_choice",
              icon: "maximize",
              question:
                "Você precisa enviar um produto leve de 200g, mas só tem uma caixa enorme de sapato sobrando. Se mandar nessa caixa grande, o que pode acontecer?",
              options: [
                { id: "a", text: "Nada, o frete só olha o peso na balança" },
                { id: "b", text: "O produto balança lá dentro, pode quebrar e a transportadora pode cobrar diferença de frete pelo volume" },
                { id: "c", text: "O cliente vai achar que ganhou um brinde" },
              ],
              correctId: "b",
              explanation: {
                correct: "Certíssimo! Caixa sobrando é prejuízo duplo: risco de avaria no transporte e cobrança extra por peso cubado.",
                wrong:
                  "Atenção: transportadoras cobram pelo maior valor entre o peso real e o peso cubado (tamanho da caixa), além do risco de o item quebrar solto lá dentro.",
              },
            },
            {
              id: "c-1-4-3",
              type: "order_steps",
              icon: "clipboardCheck",
              instruction: "Coloque em ordem o ritual anti-erro de expedição:",
              steps: [
                { id: "e1", text: "Conferir se o item e a voltagem batem com o pedido", icon: "clipboardCheck" },
                { id: "e2", text: "Proteger com plástico-bolha e preencher espaços vazios", icon: "shield" },
                { id: "e3", text: "Lacrar bem a caixa com fita adesiva reforçada", icon: "box" },
                { id: "e4", text: "Colar a etiqueta de envio reta e sem fita sobre o código de barras", icon: "barcode" },
              ],
              explanation: {
                correct: "Show! Conferir antes de fechar evita 90% das trocas, e deixar o código de barras limpo impede atrasos na leitura do ponto de coleta.",
                wrong: "Quase lá! Sempre confira o produto primeiro e cole a etiqueta por último, sem passar fita brilhante em cima do código de barras.",
              },
            },
            {
              id: "c-1-4-4",
              type: "visual_battle",
              icon: "barcode",
              question: "Qual etiqueta vai passar de primeira no leitor do ponto de coleta?",
              a: {
                label: "Dobrada",
                reveal: "O leitor não consegue bipar",
                visual: { kind: "label", state: "folded", caption: "Dobrada na quina, código de barras cortado" },
              },
              b: {
                label: "Plana",
                reveal: "Leitura instantânea na coleta",
                visual: { kind: "label", state: "flat", caption: "No topo, superfície lisa, sem dobras" },
              },
              correct: "b",
              explanation: {
                correct: "Perfeito! Etiqueta dobrada na quina faz o pacote travar na triagem e pode até gerar atraso na sua reputação.",
                wrong: "Se o código de barras ficar dobrado na quina, o scanner não lê. Cole sempre em uma superfície plana e limpa.",
              },
            },
            {
              id: "c-1-4-5",
              type: "multiple_choice",
              icon: "clock",
              question: "Por que postar seus pedidos dentro do prazo (ou no mesmo dia) é uma das armas mais fortes para vender mais?",
              options: [
                { id: "a", text: "Porque o algoritmo premia lojas pontuais com mais visibilidade e evita queda de reputação" },
                { id: "b", text: "Só para esvaziar a mesa rápido" },
                { id: "c", text: "Não muda nada, atrasar 1 ou 2 dias é normal" },
              ],
              correctId: "a",
              explanation: {
                correct: "Exato! Atraso no despacho derruba o termômetro da loja rapidinho. Pontualidade é o caminho mais curto para o topo das buscas.",
                wrong: "Nos marketplaces, atrasar até 1 dia já impacta seu termômetro de reputação e reduz suas vendas. Pontualidade vale ouro!",
              },
            },
          ],
        },

        /* ---------------------------- 1.5 ---------------------------- */
        {
          id: "1-5",
          code: "1.5",
          title: "Atendimento que Converte",
          subtitle: "Velocidade na pré-venda e jogo de cintura no pós-venda",
          icon: "messages",
          art: "/images/trilha-1-5.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Resposta rápida e completa vende pra todo mundo — e problema resolvido no chat vira 5 estrelas.",
          cards: [
            {
              id: "c-1-5-1",
              type: "chat_pill",
              icon: "message",
              badge: "Venda na Conversa",
              title: "Quem responde primeiro, vende primeiro",
              message:
                "Quando um cliente faz uma pergunta no anúncio, ele já está com o cartão na mão. Se você responde **rápido**, com **clareza** e já chamando para a compra, a chance de fechar o pedido dispara.",
              highlight: "**Regra do pós-venda:** resolva no chat antes que o cliente clique em “Abrir Reclamação”.",
              image: "/images/pill-atendimento.webp",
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
              id: "c-1-5-2",
              type: "boss_chat",
              icon: "messageSquare",
              customer: { name: "Carlos", initials: "CA", role: "Pré-venda · pergunta no anúncio", avatar: "/images/cliente-carlos.webp" },
              startReputation: 60,
              passReputation: 70,
              rounds: [
                {
                  id: "pre-venda",
                  title: "Pré-venda",
                  icon: "message",
                  messages: [{ from: "customer", text: "Olá! Esse produto serve para uso em 220V? Tem pronta entrega?" }],
                  options: [
                    {
                      id: "r1",
                      text: "Está escrito na descrição, dá uma olhada lá.",
                      correct: false,
                      reputation: -15,
                      feedback: "Opa! Resposta seca espanta o cliente direto para o anúncio do concorrente.",
                    },
                    {
                      id: "r2",
                      text: "Olá Carlos! Sim, ele é Bivolt (110V/220V) e temos à pronta entrega. Comprando hoje até as 14h, já postamos no mesmo dia! Qualquer dúvida estou por aqui.",
                      correct: true,
                      reputation: 15,
                      feedback: "Aí sim! Educado, respondeu direto, passou segurança e criou urgência para a compra.",
                    },
                  ],
                },
              ],
            },
            {
              id: "c-1-5-3",
              type: "multiple_choice",
              icon: "handshake",
              question:
                "Um cliente recebeu o produto com um pequeno defeito e te mandou mensagem no chat interno (ainda sem abrir reclamação). Qual a melhor postura?",
              options: [
                { id: "a", text: "Ignorar até ele desistir" },
                { id: "b", text: "Acolher rápido, pedir foto do problema e oferecer troca ou solução imediata pelo chat" },
                { id: "c", text: "Dizer que o produto saiu perfeito da loja e a culpa é dele" },
              ],
              correctId: "b",
              explanation: {
                correct:
                  "Mandou muito bem! Resolver com agilidade no chat evita mediação, protege sua reputação e muitas vezes transforma um problema em avaliação 5 estrelas.",
                wrong: "Discutir ou demorar empurra o cliente para abrir reclamação formal, o que derruba a reputação da sua conta.",
              },
            },
            {
              id: "c-1-5-4",
              type: "visual_battle",
              icon: "thumbsUp",
              question: "Qual resposta na aba de perguntas gera mais vendas para TODOS que visitarem o anúncio depois?",
              a: {
                label: "Resposta A",
                reveal: "Seca e sem informação",
                visual: {
                  kind: "chat",
                  header: "Pergunta pública",
                  messages: [
                    { from: "customer", text: "Acompanha nota fiscal?" },
                    { from: "seller", text: "Sim." },
                  ],
                },
              },
              b: {
                label: "Resposta B",
                reveal: "Vende para quem perguntou e para os próximos 100 visitantes",
                visual: {
                  kind: "chat",
                  header: "Pergunta pública",
                  messages: [
                    { from: "customer", text: "Acompanha nota fiscal?" },
                    { from: "seller", text: "Olá! Sim, acompanha nota fiscal, garantia de 1 ano e envio imediato. Aguardamos sua compra!" },
                  ],
                },
              },
              correct: "b",
              explanation: {
                correct: "Isso! Lembre-se de que as perguntas ficam públicas. Uma boa resposta funciona como um vendedor 24h no seu anúncio.",
                wrong: "Responder só “Sim” desperdiça uma vitrine gratuita. Outros clientes leem suas respostas para decidir se confiam na sua loja.",
              },
            },
            {
              id: "c-1-5-5",
              type: "multiple_choice",
              icon: "star",
              question: "O que fazer quando uma pergunta começa a se repetir toda semana no mesmo anúncio?",
              options: [
                { id: "a", text: "Atualizar as fotos secundárias e a descrição respondendo aquela dúvida de cara" },
                { id: "b", text: "Ficar bravo porque o povo não lê" },
                { id: "c", text: "Pausar o anúncio" },
              ],
              correctId: "a",
              explanation: {
                correct: "Visão de profissional! Pergunta repetida é ouro: ela mostra exatamente o que faltou explicar nas fotos do anúncio.",
                wrong: "Se vários clientes perguntam a mesma coisa, o anúncio não está claro. Coloque a resposta direto na 2ª ou 3ª foto!",
              },
            },
          ],
        },

        /* --------------------------- CHEFÃO --------------------------- */
        {
          id: "1-boss",
          code: "Chefão",
          title: "Operação Pedido #001",
          subtitle: "Tome 3 decisões reais sem quebrar a margem nem a reputação",
          icon: "swords",
          art: "/images/trilha-1-boss.webp",
          kind: "boss",
          xpReward: 150,
          estimatedMinutes: 5,
          boss: { startReputation: 50, passReputation: 70, correctDelta: 15, wrongDelta: 15 },
          reward: {
            medal: {
              id: "m1-primeira-venda-no-azul",
              name: "Primeira Venda no Azul",
              image: "/images/medalha-primeira-venda.webp",
              description: "Venceu o Chefão do Módulo 1 com lucro e reputação em dia",
              icon: "medal",
            },
          },
          summary: "Preço no azul, pacote protegido e cliente acalmada: a Operação Pedido #001 foi um sucesso!",
          cards: [
            {
              id: "c-boss-1",
              type: "chat_pill",
              icon: "trophy",
              badge: "Desafio Final",
              title: "Hora do teste real: Operação Pedido #001",
              message:
                "Chegou a hora de juntar tudo que você aprendeu! Nas próximas rodadas você vai enfrentar situações reais de **preço**, **envio** e **atendimento**. Mantenha sua loja no azul para conquistar a medalha do Módulo 1.",
              highlight: "**Prêmio ao vencer:** +150 XP + Medalha “Primeira Venda no Azul”",
              image: "/images/boss-operacao-001.webp",
              visual: {
                kind: "stat",
                icon: "shield",
                tone: "success",
                value: "70%",
                label: "de reputação pra vencer. Você começa com 50%: cada acerto vale +15, cada erro −15.",
              },
              cta: "Bora!",
            },
            {
              id: "c-boss-2",
              type: "margin_challenge",
              icon: "flame",
              question:
                "Rodada 1 · Preço: seu produto custa R$ 45 e vende a R$ 80 (taxas de 26% + R$ 6 fixos). O marketplace te convidou para uma campanha exigindo 15% de desconto. Qual jogada mantém você no lucro?",
              product: { name: "Relógio Smartwatch", art: "watch" },
              params: { productCost: 45, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 0,
              mode: {
                kind: "choice",
                options: [
                  { price: 68, label: "Avulso com 15% off", units: 1 },
                  { price: 144, label: "Kit com 2 e 10% off", units: 2 },
                ],
              },
              explanation: {
                correct: "Jogada de mestre! No avulso você pagaria para trabalhar; no kit com 2 você entrou na campanha e garantiu lucro limpo.",
                wrong:
                  "Cuidado! A R$ 68, tirando R$ 45 de custo, R$ 17,68 de taxas percentuais e R$ 6 fixos, você toma prejuízo de R$ 0,68 por venda. O kit salva a margem!",
              },
            },
            {
              id: "c-boss-3",
              type: "boss_chat",
              icon: "packageCheck",
              customer: { name: "Expedição", initials: "EX", role: "Alerta · faltam 2h para o prazo" },
              rounds: [
                {
                  id: "expedicao",
                  title: "Expedição",
                  icon: "packageCheck",
                  messages: [
                    {
                      from: "customer",
                      text: "O Pedido #001 saiu! Mas a única caixa pronta é grande demais e o produto está chacoalhando lá dentro. O que fazemos?",
                    },
                  ],
                  options: [
                    {
                      id: "b2-a",
                      text: "Manda assim mesmo, o importante é não atrasar a coleta.",
                      correct: false,
                      reputation: -15,
                      feedback: "Perigo! O produto chegou trincado, o cliente devolveu e você perdeu o frete de ida e volta.",
                    },
                    {
                      id: "b2-b",
                      text: "Envolve em plástico-bolha, preenche os vãos com papel kraft e ajusta a altura da caixa antes de lacrar.",
                      correct: true,
                      reputation: 15,
                      feedback: "Perfeito! Levou 3 minutos a mais, evitou quebra no caminho e ainda reduziu o peso cubado.",
                    },
                  ],
                },
              ],
            },
            {
              id: "c-boss-4",
              type: "boss_chat",
              icon: "messageWarning",
              customer: { name: "Marina", initials: "MA", role: "Cliente do Pedido #001", avatar: "/images/cliente-marina.webp" },
              rounds: [
                {
                  id: "pos-venda",
                  title: "Atendimento",
                  icon: "messageWarning",
                  messages: [{ from: "customer", text: "Cadê minha encomenda?! Preciso para amanhã e ainda não chegou. Vou abrir uma reclamação agora!" }],
                  options: [
                    {
                      id: "b3-a",
                      text: "A culpa não é minha, já entreguei para a transportadora. Tem que reclamar com eles.",
                      correct: false,
                      reputation: -15,
                      feedback: "Ouch! A cliente ficou furiosa, abriu mediação e derrubou o termômetro da loja.",
                    },
                    {
                      id: "b3-b",
                      text: "Olá Marina! Acabei de consultar seu rastreio aqui e tenho uma ótima notícia: seu pacote já saiu para entrega na sua cidade hoje! Fico acompanhando com você até chegar nas suas mãos.",
                      correct: true,
                      reputation: 15,
                      feedback: "Aula de atendimento! A cliente se acalmou, recebeu o pacote à tarde e deixou 5 estrelas com elogio.",
                    },
                  ],
                },
              ],
            },
            {
              id: "c-boss-5",
              type: "multiple_choice",
              icon: "award",
              question:
                "Última checagem do Chefão: a venda foi entregue com 5 estrelas e lucro no bolso. Qual é o próximo passo inteligente para escalar esse resultado?",
              options: [
                { id: "a", text: "Reinvestir parte do lucro em estoque, replicar a estrutura do anúncio vencedor e monitorar a margem toda semana" },
                { id: "b", text: "Gastar todo o dinheiro que entrou na conta como se fosse lucro líquido" },
                { id: "c", text: "Nunca mais mexer no anúncio nem olhar as taxas" },
              ],
              correctId: "a",
              explanation: {
                correct: "Mentalidade de vendedor profissional! Reinvestir no estoque e vigiar a margem toda semana é o que transforma uma venda em uma loja.",
                wrong: "Lembre-se: faturamento não é lucro! Reinvestir no estoque e manter o controle da margem é o que faz a loja crescer.",
              },
            },
          ],
        },
        desafioModulo1,
      ],
    },

    /* ================================================================ */
    /*  MÓDULO 2 — Escalando suas Vendas (conteúdo Pro, 30 atividades)   */
    /* ================================================================ */
    {
      id: "m2",
      number: 2,
      title: "Escalando suas Vendas",
      subtitle: "Ads, curva ABC, kits, live commerce e fornecedor",
      icon: "trending",
      cover: "/images/modulo-2-capa.webp",
      // Liberado de graça até a cobrança do Pro existir. Para voltar a ser Pro: true.
      premium: false,
      lessons: [
        /* ---------------------------- 2.1 ---------------------------- */
        {
          id: "2-1",
          code: "2.1",
          title: "Ads sem Queimar Dinheiro",
          subtitle: "ACOS, ROAS e o limite que sua margem aguenta",
          icon: "megaphone",
          art: "/images/trilha-2-1.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Anúncio bom é o que cabe na margem: ACOS acima da sua margem é prejuízo disfarçado de venda.",
          cards: [
            {
              id: "c-2-1-1",
              type: "chat_pill",
              icon: "megaphone",
              badge: "Tráfego Pago",
              title: "Anúncio pago não é gasto... se você medir",
              message:
                "Duas siglas mandam no jogo: **ACOS** (quanto das vendas do anúncio foi pago em anúncio) e **ROAS** (quantos reais voltam para cada real investido). Sem olhar para elas, você está só alimentando o marketplace.",
              highlight: "**ACOS máximo = sua margem antes do anúncio.** Passou disso, cada venda pelo anúncio dá prejuízo.",
              image: "/images/pill-ads.webp",
              visual: {
                kind: "compare",
                items: [
                  { label: "ACOS", formula: "gasto ÷ vendas", value: "10%", tone: "success", icon: "percent" },
                  { label: "ROAS", formula: "vendas ÷ gasto", value: "10x", tone: "primary", icon: "trending" },
                ],
                footer: "Exemplo: investiu R$ 50 em anúncio e vendeu R$ 500",
              },
            },
            {
              id: "c-2-1-2",
              type: "multiple_choice",
              icon: "calculator",
              question: "Você investiu R$ 80 em anúncios e eles geraram R$ 400 em vendas. Qual é o seu ACOS?",
              options: [
                { id: "a", text: "5%" },
                { id: "b", text: "20%" },
                { id: "c", text: "25%" },
                { id: "d", text: "80%" },
              ],
              correctId: "b",
              explanation: {
                correct: "Na mosca! R$ 80 ÷ R$ 400 = 20% de ACOS. E o ROAS é o inverso: R$ 400 ÷ R$ 80 = 5x.",
                wrong: "ACOS é o gasto dividido pelas vendas: R$ 80 ÷ R$ 400 = 0,20, ou seja, 20%.",
              },
            },
            {
              id: "c-2-1-3",
              type: "margin_challenge",
              icon: "sliders",
              question:
                "Seu fone custa R$ 50 (comissão 20%, imposto 6%, taxa fixa R$ 6) e o anúncio roda com ACOS de 10%. Qual preço mantém 15% de margem mesmo pagando o anúncio?",
              product: { name: "Fone Bluetooth", art: "headphone" },
              params: { productCost: 50, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0, adsPct: 10 },
              targetMarginPct: 15,
              mode: { kind: "choice", options: [{ price: 90 }, { price: 100 }, { price: 120 }] },
              explanation: {
                correct: "Isso aí! A R$ 120 sobram R$ 20,80 (17,3%) mesmo com o anúncio levando R$ 12 da venda.",
                wrong: "O anúncio também sai do preço! A R$ 100 sobram só R$ 8 (8%). A R$ 120 você fica com R$ 20,80 (17,3%).",
              },
            },
            {
              id: "c-2-1-4",
              type: "visual_battle",
              icon: "scale",
              question: "Resultado de 30 dias. Qual campanha merece MAIS orçamento?",
              a: {
                label: "Campanha A",
                reveal: "ACOS 10%: cabe na margem",
                visual: {
                  kind: "breakdown",
                  title: "Vendas pelo anúncio",
                  total: 1000,
                  rows: [
                    { label: "Anúncio", value: 100, icon: "megaphone" },
                    { label: "Custos", value: 800, icon: "package" },
                  ],
                  resultLabel: "Lucro",
                },
              },
              b: {
                label: "Campanha B",
                reveal: "ACOS 30%: vende muito e perde dinheiro",
                visual: {
                  kind: "breakdown",
                  title: "Vendas pelo anúncio",
                  total: 3000,
                  rows: [
                    { label: "Anúncio", value: 900, icon: "megaphone" },
                    { label: "Custos", value: 2400, icon: "package" },
                  ],
                  resultLabel: "Lucro",
                },
              },
              correct: "a",
              explanation: {
                correct: "Visão de dono! Faturamento alto com ACOS acima da margem é prejuízo em escala. A Campanha A lucra e pode crescer.",
                wrong: "Cuidado com o faturamento bonito: a Campanha B vendeu R$ 3.000 mas gastou R$ 900 em anúncio e fechou no vermelho.",
              },
            },
            {
              id: "c-2-1-5",
              type: "order_steps",
              icon: "listOrdered",
              instruction: "Monte o ritual do anúncio que não queima dinheiro:",
              steps: [
                { id: "a1", text: "Anunciar o produto que já vende bem sem anúncio", icon: "star" },
                { id: "a2", text: "Começar com orçamento diário pequeno para testar", icon: "wallet" },
                { id: "a3", text: "Esperar 7 dias de dados antes de mexer", icon: "clock" },
                { id: "a4", text: "Pausar o que passou do ACOS máximo e reforçar o que lucra", icon: "target" },
              ],
              explanation: {
                correct: "Perfeito! Anúncio acelera o que já funciona. Testar pequeno e decidir com dados é o que separa investimento de aposta.",
                wrong: "A ordem segura é: produto campeão → orçamento de teste → 7 dias de dados → cortar o que dá prejuízo.",
              },
            },
          ],
        },

        /* ---------------------------- 2.2 ---------------------------- */
        {
          id: "2-2",
          code: "2.2",
          title: "Curva ABC na Prática",
          subtitle: "O que repor primeiro e o que liquidar",
          icon: "chart",
          art: "/images/trilha-2-2.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Curva A nunca pode faltar, curva C não pode encalhar: estoque bom é dinheiro girando.",
          cards: [
            {
              id: "c-2-2-1",
              type: "chat_pill",
              icon: "chart",
              badge: "Estoque Inteligente",
              title: "Poucos produtos fazem quase todo o faturamento",
              message:
                "Na maioria das lojas, uns **20% dos produtos** trazem cerca de **80% do faturamento**. A Curva ABC separa quem sustenta a loja (A), quem ajuda (B) e quem só ocupa prateleira (C).",
              highlight: "Dinheiro de reposição vai primeiro para a **curva A**. Produto campeão sem estoque é venda entregue ao concorrente.",
              image: "/images/pill-curva-abc.webp",
              visual: {
                kind: "checklist",
                title: "Sua loja em 3 curvas:",
                items: [
                  "Curva A: poucos itens, ~80% do faturamento",
                  "Curva B: itens do meio, ~15% do faturamento",
                  "Curva C: muitos itens, ~5% do faturamento",
                ],
              },
            },
            {
              id: "c-2-2-2",
              type: "multiple_choice",
              icon: "alert",
              question: "Seu fone Bluetooth faz 45% do faturamento da loja e só tem estoque para 5 dias. O que fazer?",
              options: [
                { id: "a", text: "Nada, deixa acabar e depois repõe" },
                { id: "b", text: "Repor já: ele é curva A e não pode faltar" },
                { id: "c", text: "Esperar uma promoção do fornecedor para comprar" },
              ],
              correctId: "b",
              explanation: {
                correct: "Exato! Curva A zerada derruba o faturamento e ainda faz o anúncio perder posição na busca.",
                wrong: "Quem faz 45% do faturamento é curva A. Deixar faltar é perder venda e ranking ao mesmo tempo.",
              },
            },
            {
              id: "c-2-2-3",
              type: "order_steps",
              icon: "listOrdered",
              instruction: "Monte a ordem para classificar seus produtos na Curva ABC:",
              steps: [
                { id: "b1", text: "Exportar as vendas dos últimos 90 dias", icon: "receipt" },
                { id: "b2", text: "Ordenar os produtos do maior para o menor faturamento", icon: "chart" },
                { id: "b3", text: "Calcular o percentual acumulado de cada item", icon: "percent" },
                { id: "b4", text: "Marcar A até ~80%, B até ~95% e o resto como C", icon: "tag" },
              ],
              explanation: {
                correct: "Mandou bem! Com essa planilha simples você sabe exatamente onde colocar cada real de estoque.",
                wrong: "Primeiro os dados, depois a ordenação, o acumulado e só no fim a classificação A, B e C.",
              },
            },
            {
              id: "c-2-2-4",
              type: "visual_battle",
              icon: "wallet",
              question: "Você tem R$ 2.000 para repor estoque. Onde esse dinheiro rende mais?",
              a: {
                label: "Fone Bluetooth",
                reveal: "Curva A: gira rápido e não pode faltar",
                visual: {
                  kind: "ad",
                  imageSrc: "/images/exemplo-fone-capa.webp",
                  product: "headphone",
                  photo: "clean",
                  title: "Fone de Ouvido Bluetooth",
                  price: 129.9,
                  rating: 4.8,
                  sold: "+800 vendidos",
                  note: "Estoque: 5 dias",
                },
              },
              b: {
                label: "Caneca de Natal",
                reveal: "Curva C: dinheiro parado na prateleira",
                visual: {
                  kind: "ad",
                  imageSrc: "/images/produto-caneca-natal.webp",
                  product: "mug",
                  photo: "clean",
                  title: "Caneca Decorada de Natal",
                  price: 39.9,
                  rating: 4.5,
                  sold: "+12 vendidos",
                  note: "Estoque: 90 dias",
                },
              },
              correct: "a",
              explanation: {
                correct: "Isso! Repor o campeão transforma o dinheiro em venda em poucos dias. A caneca já tem estoque para 3 meses.",
                wrong: "A caneca já tem estoque para 90 dias. Comprar mais dela é prender caixa enquanto o campeão acaba.",
              },
            },
            {
              id: "c-2-2-5",
              type: "multiple_choice",
              icon: "box",
              question: "O que fazer com um produto curva C parado há 6 meses?",
              options: [
                { id: "a", text: "Comprar mais para ganhar desconto do fornecedor" },
                { id: "b", text: "Montar kit com um curva A ou fazer uma queima para liberar o caixa" },
                { id: "c", text: "Deixar guardado até alguém procurar" },
              ],
              correctId: "b",
              explanation: {
                correct: "Boa! Produto parado é dinheiro parado. Kit com o campeão ou queima de estoque devolvem o caixa para o que vende.",
                wrong: "Estoque encalhado custa espaço e dinheiro. Junte com um curva A num kit ou faça uma queima para liberar o caixa.",
              },
            },
          ],
        },

        /* ---------------------------- 2.3 ---------------------------- */
        {
          id: "2-3",
          code: "2.3",
          title: "Kits que Aumentam o Ticket",
          subtitle: "Combos que vendem mais e lucram melhor",
          icon: "gift",
          art: "/images/trilha-2-3.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Kit bom junta itens que combinam, paga uma taxa fixa só e mostra tudo na foto.",
          cards: [
            {
              id: "c-2-3-1",
              type: "chat_pill",
              icon: "gift",
              badge: "Ticket Médio",
              title: "Quem leva 1 pode levar 3",
              message:
                "Kit aumenta o **ticket médio** (quanto cada cliente gasta por pedido) e dilui a taxa fixa e o frete, que são cobrados uma vez só. É vender mais para o mesmo cliente, sem pagar outro anúncio.",
              highlight: "Kit bom = itens que fazem sentido juntos + desconto pequeno + **uma taxa fixa só**.",
              image: "/images/pill-kits.webp",
              visual: {
                kind: "ad",
                product: "bottle",
                photo: "clean",
                quantity: 3,
                imageSrc: "/images/produto-garrafa-kit3.webp",
                title: "Kit 3 Garrafas Térmicas Inox 500ml",
                price: 119.9,
                oldPrice: 149.7,
                rating: 4.9,
                sold: "+250 vendidos",
                freeShipping: true,
                badge: "KIT",
              },
            },
            {
              id: "c-2-3-2",
              type: "multiple_choice",
              icon: "layers",
              question: "Qual desses kits tem mais chance de vender?",
              options: [
                { id: "a", text: "Garrafa térmica + escova de dente + caderno" },
                { id: "b", text: "Garrafa térmica + bolsa térmica + gelo reutilizável" },
                { id: "c", text: "3 produtos encalhados quaisquer" },
              ],
              correctId: "b",
              explanation: {
                correct: "Exato! São itens que o cliente usaria juntos. Kit precisa resolver uma necessidade, não só esvaziar estoque.",
                wrong: "Kit vende quando os itens combinam no uso. Garrafa + bolsa térmica + gelo resolve um problema só: manter a bebida gelada.",
              },
            },
            {
              id: "c-2-3-3",
              type: "margin_challenge",
              icon: "boxes",
              question:
                "Garrafa custa R$ 25. Comissão 20%, imposto 6%, taxa fixa R$ 6 e frete grátis de R$ 18 por pedido. Qual oferta bate a meta de 18% de margem?",
              product: { name: "Garrafa Térmica", art: "bottle" },
              params: { productCost: 25, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 18 },
              targetMarginPct: 18,
              mode: {
                kind: "choice",
                options: [
                  { price: 69.9, label: "1 garrafa", units: 1 },
                  { price: 129.9, label: "Kit com 2", units: 2 },
                  { price: 179.9, label: "Kit com 3", units: 3 },
                ],
              },
              explanation: {
                correct: "Baita jogada! No kit com 3, frete e taxa fixa são pagos uma vez só e a margem chega a 19%.",
                wrong: "Repare no frete: com 1 garrafa ele come quase todo o lucro. No kit com 3 ele se dilui e a margem passa de 18%.",
              },
            },
            {
              id: "c-2-3-4",
              type: "order_steps",
              icon: "listOrdered",
              instruction: "Monte um kit lucrativo, passo a passo:",
              steps: [
                { id: "k1", text: "Escolher um produto campeão (curva A) como base", icon: "star" },
                { id: "k2", text: "Juntar itens que o cliente usaria junto", icon: "layers" },
                { id: "k3", text: "Calcular a margem do kit com uma taxa fixa só", icon: "calculator" },
                { id: "k4", text: "Fazer a foto mostrando todos os itens do kit", icon: "camera" },
              ],
              explanation: {
                correct: "Perfeito! Base forte, combinação que faz sentido, conta fechada e foto que mostra o valor do kit.",
                wrong: "Comece pelo campeão, combine itens úteis juntos, confira a margem e só então produza a foto do kit.",
              },
            },
            {
              id: "c-2-3-5",
              type: "visual_battle",
              icon: "image",
              question: "Mesmo kit, mesmo preço. Qual anúncio converte melhor?",
              a: {
                label: "Foto do kit",
                reveal: "Cliente vê na hora tudo que vai receber",
                visual: {
                  kind: "ad",
                  imageSrc: "/images/produto-garrafa-kit3.webp",
                  product: "bottle",
                  photo: "clean",
                  quantity: 3,
                  title: "Kit 3 Garrafas Térmicas Inox 500ml",
                  price: 119.9,
                  oldPrice: 149.7,
                  badge: "KIT",
                },
              },
              b: {
                label: "Foto de 1 item",
                reveal: "Parece que vem uma garrafa só",
                visual: {
                  kind: "ad",
                  imageSrc: "/images/produto-garrafa.webp",
                  product: "bottle",
                  photo: "clean",
                  title: "Garrafa Térmica Inox (leve 3)",
                  price: 119.9,
                },
              },
              correct: "a",
              explanation: {
                correct: "Isso aí! A foto precisa provar o valor do kit. Se aparece uma garrafa só, R$ 119,90 parece caro.",
                wrong: "Com uma garrafa só na foto, o cliente acha que está pagando R$ 119,90 por uma unidade. Mostre o kit inteiro!",
              },
            },
          ],
        },

        /* ---------------------------- 2.4 ---------------------------- */
        {
          id: "2-4",
          code: "2.4",
          title: "Live Commerce",
          subtitle: "Vendendo ao vivo no TikTok Shop e na Shopee",
          icon: "zap",
          art: "/images/trilha-2-4.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Live que vende abre com a oferta, demonstra o produto, responde pelo nome e lembra o prazo do cupom.",
          cards: [
            {
              id: "c-2-4-1",
              type: "chat_pill",
              icon: "zap",
              badge: "Ao Vivo",
              title: "Live é vitrine com conversa",
              message:
                "Na live o cliente vê o produto **funcionando**, tira a dúvida **na hora** e compra com **urgência**. É o mais perto de uma loja física que o online consegue chegar.",
              highlight: "Roteiro simples: abre com a oferta, demonstra, responde o chat e repete a oferta a cada 10 minutos.",
              image: "/images/pill-live.webp",
              visual: {
                kind: "chat",
                header: "Chat da live",
                messages: [
                  { from: "customer", text: "Serve no porta-copo do carro?" },
                  { from: "seller", text: "Serve sim, Ana! Olha aqui de perto 👇 E com o cupom LIVE10 sai 10% mais barato só até o fim da live!" },
                ],
              },
            },
            {
              id: "c-2-4-2",
              type: "multiple_choice",
              icon: "timer",
              question: "Qual é o melhor jeito de abrir uma live de vendas?",
              options: [
                { id: "a", text: "Esperar 15 minutos até ter bastante gente assistindo" },
                { id: "b", text: "Mostrar o produto principal e a oferta exclusiva da live logo nos primeiros segundos" },
                { id: "c", text: "Contar a história da loja por 10 minutos" },
              ],
              correctId: "b",
              explanation: {
                correct: "Exato! Quem entra decide em segundos se fica. Oferta clara logo de cara segura a audiência.",
                wrong: "Na live, os primeiros segundos decidem se a pessoa fica. Comece pelo produto e pela oferta exclusiva.",
              },
            },
            {
              id: "c-2-4-3",
              type: "order_steps",
              icon: "listOrdered",
              instruction: "Monte o roteiro de uma live de 30 minutos:",
              steps: [
                { id: "l1", text: "Abrir com a oferta exclusiva da live", icon: "gift" },
                { id: "l2", text: "Demonstrar o produto funcionando de perto", icon: "camera" },
                { id: "l3", text: "Responder as dúvidas do chat pelo nome", icon: "message" },
                { id: "l4", text: "Repetir a oferta e o prazo do cupom antes de encerrar", icon: "timer" },
              ],
              explanation: {
                correct: "Show! Oferta, demonstração, conversa e urgência no fim. Esse roteiro funciona em qualquer plataforma.",
                wrong: "A sequência que vende: oferta → demonstração → chat → reforço da oferta com prazo.",
              },
            },
            {
              id: "c-2-4-4",
              type: "boss_chat",
              icon: "messages",
              customer: { name: "Juliana", initials: "JU", role: "Ao vivo · 120 assistindo", avatar: "/images/cliente-juliana.webp" },
              startReputation: 60,
              passReputation: 70,
              rounds: [
                {
                  id: "desconfianca",
                  title: "Dúvida",
                  icon: "shield",
                  messages: [{ from: "customer", text: "Isso aí é original mesmo? Tô achando barato demais 🤔" }],
                  options: [
                    {
                      id: "j1-a",
                      text: "Claro que é, pode confiar.",
                      correct: false,
                      reputation: -15,
                      feedback: "Resposta vaga numa live aumenta a desconfiança de todo mundo que está assistindo.",
                    },
                    {
                      id: "j1-b",
                      text: "Original sim, Juliana! Olha a nota fiscal aqui na câmera 📄 e a garantia de 1 ano. Tá barato porque é preço exclusivo da live!",
                      correct: true,
                      reputation: 15,
                      feedback: "Aí sim! Prova na câmera vale mais que qualquer promessa, e respondeu para os 120 de uma vez.",
                    },
                  ],
                },
                {
                  id: "fechamento",
                  title: "Fechamento",
                  icon: "target",
                  messages: [{ from: "customer", text: "Gostei! Mas vou pensar e compro outro dia." }],
                  options: [
                    {
                      id: "j2-a",
                      text: "Pode pensar sim! Só aviso que o cupom LIVE10 vale até o fim da live, faltam 8 minutos ⏰ Quer que eu fixe o link aqui pra você?",
                      correct: true,
                      reputation: 15,
                      feedback: "Fechou! Respeitou a cliente, lembrou do prazo real e facilitou a compra com o link fixado.",
                    },
                    {
                      id: "j2-b",
                      text: "Tá bom, quando quiser é só chamar.",
                      correct: false,
                      reputation: -10,
                      feedback: "Educado, mas deixou a venda escapar. Na live, o prazo da oferta é o seu melhor argumento.",
                    },
                  ],
                },
              ],
            },
            {
              id: "c-2-4-5",
              type: "multiple_choice",
              icon: "chart",
              question: "A live terminou com 300 visualizações e só 2 vendas. Qual o próximo passo?",
              options: [
                { id: "a", text: "Desistir de live, isso não funciona" },
                { id: "b", text: "Rever o roteiro: oferta mais clara, outro horário e chamada para a compra mais frequente" },
                { id: "c", text: "Fazer uma live de 5 horas seguidas" },
              ],
              correctId: "b",
              explanation: {
                correct: "Mentalidade certa! Live é treino: ajuste oferta, horário e roteiro e compare o resultado da próxima.",
                wrong: "Uma live fraca é dado, não sentença. Ajuste a oferta, o horário e o roteiro e teste de novo.",
              },
            },
          ],
        },

        /* ---------------------------- 2.5 ---------------------------- */
        {
          id: "2-5",
          code: "2.5",
          title: "Negociando com Fornecedor",
          subtitle: "Comprar melhor é lucrar sem vender mais",
          icon: "briefcase",
          art: "/images/trilha-2-5.webp",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Cada real economizado na compra vira lucro direto, e prazo de pagamento vale tanto quanto desconto.",
          cards: [
            {
              id: "c-2-5-1",
              type: "chat_pill",
              icon: "briefcase",
              badge: "Compra Inteligente",
              title: "O lucro começa na compra",
              message:
                "Cada **R$ 1 de desconto** no fornecedor é **R$ 1 a mais de lucro**, sem precisar de mais nenhuma venda. E pagar em 30 dias pode valer tanto quanto um desconto: você vende antes de pagar.",
              highlight: "Negocie com dados: **volume, frequência de compra e prazo** de pagamento.",
              image: "/images/pill-fornecedor.webp",
              visual: {
                kind: "compare",
                items: [
                  { label: "Antes", formula: "custo R$ 30", value: "22,5%", tone: "neutral", icon: "tag" },
                  { label: "Depois", formula: "custo R$ 27 (−10%)", value: "26,8%", tone: "success", icon: "piggy" },
                ],
                footer: "Margem de uma garrafa vendida a R$ 69,90",
              },
            },
            {
              id: "c-2-5-2",
              type: "multiple_choice",
              icon: "handshake",
              question: "Qual argumento dá mais força na hora de pedir desconto ao fornecedor?",
              options: [
                { id: "a", text: "Mostrar que você compra todo mês e quer aumentar o volume" },
                { id: "b", text: "Dizer que o concorrente dele é mais barato, sem provar" },
                { id: "c", text: "Pedir desconto sem explicar nada" },
              ],
              correctId: "a",
              explanation: {
                correct: "Isso! Fornecedor dá desconto para quem traz previsibilidade. Histórico de compra é o seu melhor argumento.",
                wrong: "Blefe e pedido seco não convencem. Mostre que você é um cliente frequente e que vai comprar mais.",
              },
            },
            {
              id: "c-2-5-3",
              type: "margin_challenge",
              icon: "sliders",
              question: "Com o desconto, a garrafa passou a custar R$ 27. Ache um preço com pelo menos 20% de margem sem passar o rival.",
              product: { name: "Garrafa Térmica", art: "bottle" },
              params: { productCost: 27, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 20,
              competitorPrice: 69.9,
              mode: { kind: "slider", min: 50, max: 80, step: 0.5, start: 55 },
              explanation: {
                correct: "Mandou bem! Com o custo menor, dá para ficar abaixo do rival e ainda ter 20% de margem.",
                wrong: "Com custo de R$ 27, a margem de 20% começa por volta de R$ 61,50. Fique entre isso e os R$ 69,90 do rival.",
              },
            },
            {
              id: "c-2-5-4",
              type: "visual_battle",
              icon: "scale",
              question: "Duas propostas para a sua loja, que vende 100 garrafas por mês. Qual é melhor?",
              a: {
                label: "Fornecedor A",
                reveal: "R$ 25 mil parados em estoque de uma vez",
                visual: {
                  kind: "chat",
                  header: "Proposta",
                  messages: [{ from: "customer", text: "R$ 25 a unidade. Pedido mínimo de 1.000 peças, pagamento à vista." }],
                },
              },
              b: {
                label: "Fornecedor B",
                reveal: "Caixa respira: você vende antes de pagar",
                visual: {
                  kind: "chat",
                  header: "Proposta",
                  messages: [{ from: "customer", text: "R$ 27 a unidade. Pedido mínimo de 100 peças, pagamento em 30 dias." }],
                },
              },
              correct: "b",
              explanation: {
                correct: "Visão de dono! R$ 2 a mais por peça, mas sem travar R$ 25 mil num estoque de 10 meses. Caixa é oxigênio.",
                wrong: "O preço menor exige R$ 25 mil à vista em 10 meses de estoque. Com prazo de 30 dias, você vende antes de pagar.",
              },
            },
            {
              id: "c-2-5-5",
              type: "order_steps",
              icon: "listOrdered",
              instruction: "Monte a ordem de uma boa negociação com fornecedor:",
              steps: [
                { id: "f1", text: "Pesquisar o preço de pelo menos 3 fornecedores", icon: "search" },
                { id: "f2", text: "Calcular o custo máximo que cabe na sua margem", icon: "calculator" },
                { id: "f3", text: "Propor volume ou frequência em troca de desconto", icon: "handshake" },
                { id: "f4", text: "Registrar o acordo por escrito: preço, prazo e frete", icon: "fileCheck" },
              ],
              explanation: {
                correct: "Perfeito! Pesquisa, conta, proposta e tudo por escrito. Assim ninguém esquece o combinado.",
                wrong: "Primeiro pesquise e faça a conta; só depois proponha. E nunca feche sem registrar preço, prazo e frete.",
              },
            },
          ],
        },

        /* --------------------------- CHEFÃO --------------------------- */
        {
          id: "2-boss",
          code: "Chefão",
          title: "Sobrevivendo à Black Friday",
          subtitle: "Preço, estoque, anúncio e atendimento na pressão",
          icon: "crown",
          art: "/images/trilha-2-boss.webp",
          kind: "boss",
          xpReward: 150,
          estimatedMinutes: 5,
          boss: { startReputation: 50, passReputation: 70, correctDelta: 15, wrongDelta: 15 },
          reward: {
            medal: {
              id: "m2-sobrevivente-black-friday",
              name: "Sobrevivente da Black Friday",
              image: "/images/medalha-black-friday.webp",
              description: "Venceu o Chefão do Módulo 2 sem quebrar margem, estoque nem reputação",
              icon: "flame",
            },
          },
          summary: "Margem protegida, estoque no ponto, anúncio sob controle e cliente bem atendido: Black Friday vencida!",
          cards: [
            {
              id: "c-2-boss-1",
              type: "chat_pill",
              icon: "trophy",
              badge: "Desafio Final",
              title: "Black Friday: 10x mais pedidos, 10x mais armadilhas",
              message:
                "É o dia que mais vende no ano, e o que mais quebra loja despreparada. Você vai decidir **preço**, **estoque**, **anúncio** e **atendimento** com tudo acontecendo ao mesmo tempo.",
              highlight: "**Prêmio ao vencer:** +150 XP + Medalha “Sobrevivente da Black Friday”",
              image: "/images/boss-black-friday.webp",
              visual: {
                kind: "stat",
                icon: "shield",
                tone: "success",
                value: "70%",
                label: "de reputação pra vencer. Você começa com 50%: cada acerto vale +15, cada erro −15.",
              },
              cta: "Bora!",
            },
            {
              id: "c-2-boss-2",
              type: "margin_challenge",
              icon: "flame",
              question:
                "Rodada 1 · Preço: seu fone custa R$ 65 e vende a R$ 129,90 (taxas de 26% + R$ 6). Para entrar no destaque da Black Friday, o marketplace pede 30% de desconto. Qual oferta você leva?",
              product: { name: "Fone Bluetooth", art: "headphone" },
              params: { productCost: 65, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 0,
              mode: {
                kind: "choice",
                options: [
                  { price: 90.93, label: "Avulso com 30% off", units: 1 },
                  { price: 207.84, label: "Kit com 2 e 20% off", units: 2 },
                ],
              },
              explanation: {
                correct: "Jogada de mestre! Você entrou no destaque com um desconto chamativo e ainda lucrou R$ 17,80 por pedido.",
                wrong: "Com 30% off no avulso você perde R$ 3,71 em cada venda, e na Black Friday isso se multiplica. O kit salva a margem.",
              },
            },
            {
              id: "c-2-boss-3",
              type: "boss_chat",
              icon: "boxes",
              customer: { name: "Planilha de Estoque", initials: "ES", role: "Alerta · curva A acabando" },
              rounds: [
                {
                  id: "estoque",
                  title: "Estoque",
                  icon: "boxes",
                  messages: [
                    {
                      from: "customer",
                      text: "O fone (curva A) tem 40 unidades, e a previsão é vender 150 na Black Friday. O fornecedor entrega em 3 dias. O que fazemos?",
                    },
                  ],
                  options: [
                    {
                      id: "e-a",
                      text: "Deixa vender até zerar e pausa o anúncio quando acabar.",
                      correct: false,
                      reputation: -15,
                      feedback: "Ruptura no pico de vendas: mais de 100 vendas perdidas e o anúncio caiu no ranking.",
                    },
                    {
                      id: "e-b",
                      text: "Faz o pedido hoje e, até chegar, controla o estoque no anúncio para não vender o que não tem.",
                      correct: true,
                      reputation: 15,
                      feedback: "Perfeito! Reposição a caminho e nenhuma venda sem produto, que viraria cancelamento e reclamação.",
                    },
                  ],
                },
              ],
            },
            {
              id: "c-2-boss-4",
              type: "multiple_choice",
              icon: "megaphone",
              question: "Anúncio no limite: seu ACOS máximo é 20%, mas a campanha da Black Friday está em 35% e gastando rápido. O que você faz?",
              options: [
                { id: "a", text: "Dobra o orçamento, afinal é Black Friday" },
                { id: "b", text: "Pausa os termos que não convertem e concentra a verba no anúncio campeão" },
                { id: "c", text: "Desliga todos os anúncios até segunda-feira" },
              ],
              correctId: "b",
              explanation: {
                correct: "Sangue frio! Cortou o desperdício e manteve a verba onde ela vira lucro, no dia em que mais se vende.",
                wrong: "Dobrar com ACOS de 35% é dobrar o prejuízo; desligar tudo é sumir no dia mais forte. Corte o que não converte.",
              },
            },
            {
              id: "c-2-boss-5",
              type: "boss_chat",
              icon: "messageWarning",
              customer: { name: "Rafael", initials: "RA", role: "Cliente · pedido da Black Friday", avatar: "/images/cliente-rafael.webp" },
              rounds: [
                {
                  id: "atraso",
                  title: "Atendimento",
                  icon: "messageWarning",
                  messages: [{ from: "customer", text: "Comprei na Black Friday e meu pedido nem saiu ainda! Vocês são golpistas?" }],
                  options: [
                    {
                      id: "r-a",
                      text: "Calma, é Black Friday, todo mundo está atrasado.",
                      correct: false,
                      reputation: -15,
                      feedback: "O cliente se sentiu ignorado, abriu reclamação e deixou 1 estrela no anúncio.",
                    },
                    {
                      id: "r-b",
                      text: "Oi Rafael, peço desculpas pela demora! Seu pedido sai hoje e te mando o rastreio assim que postar. E fica um cupom de 10% para a próxima compra.",
                      correct: true,
                      reputation: 15,
                      feedback: "Aula de atendimento! Assumiu, deu prazo concreto e transformou a bronca em cliente fiel.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        desafioModulo2,
      ],
    },

    /* Módulo 3 (Loja Profissional): reputação, recompra, logística e números → ./ecommerce/modulo-3.ts */
    modulo3,
  ],
};
