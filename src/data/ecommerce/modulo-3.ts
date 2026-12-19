import type { Module } from "@/lib/content/types";

/**
 * MÓDULO 3 — Anúncios que Vendem Sozinhos
 * ---------------------------------------------------------------
 * O anúncio é o seu vendedor: título, fotos e ficha técnica.
 * As aulas mantêm o id antigo (progresso e revisão dependem dele); só o código mudou.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo3: Module = {
  id: "m3",
  number: 3,
  title: "Anúncios que Vendem Sozinhos",
  subtitle: "Título, fotos e ficha técnica que convertem",
  icon: "megaphone",
  // Liberado de graça até a cobrança do Pro existir (Sprint 4).
  premium: false,
  comingSoon: "Mais 3 aulas e o Chefão Reforma do Anúncio chegam em breve",
  lessons: [
    /* ---------------------------- 3.1 (aula 1-3) ---------------------------- */
    {
      id: "1-3",
      code: "3.1",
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
            { id: "b", text: "Porque os filtros de busca do site só mostram seu produto se os campos estiverem preenchidos" },
            { id: "d", text: "Porque o marketplace cobra comissão menor de anúncios completos" },
            { id: "a", text: "Só para deixar o anúncio mais bonito" },
            { id: "c", text: "Porque a ficha técnica substitui a descrição do anúncio" },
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
            { id: "c", text: "A quantidade de peças do kit" },
            { id: "d", text: "A marca do produto" },
            { id: "b", text: "“Promoção Imperdível”, “Envio Já” ou “Barato”" },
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
            wrong: "Você achou os 3 erros, mas marcou pontos que estavam certos. Preço claro, fotos de detalhe a partir da 2ª e frete grátis ajudam a vender.",
            callout: { type: "takeaway", body: "Anúncio que vende sozinho = **capa limpa + título buscável + ficha técnica 100%**." },
          },
        },
      ],
    },
  ],
};
