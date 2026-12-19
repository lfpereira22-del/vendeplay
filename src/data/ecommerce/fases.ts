import type { Phase } from "@/lib/content/types";

/**
 * As 5 fases da jornada (Beta 2.0). Cada uma abre com um Capítulo.
 *
 * TRANSIÇÃO: enquanto os módulos novos não chegam (Sprint 3), os módulos
 * atuais ficam nas fases mais próximas do conteúdo deles:
 *   Fase 0 = Módulo 0 · Fase 1 = Módulo 1 · Fase 4 = Módulos 2 e 3.
 * As Fases 2 e 3 aparecem como "Em breve", com o capítulo para ler.
 * Os ids das aulas não mudam: o progresso de quem já jogou continua valendo.
 */
export const fasesEcommerce: Phase[] = [
  {
    id: "fase-0",
    order: 0,
    title: "Aquecimento",
    subtitle: "Falando a língua do e-commerce sem medo",
    icon: "sprout",
    access: "free",
    moduleIds: ["m0"],
    chapter: {
      headline: "Falando a língua do e-commerce sem medo",
      heroImage: "/images/fase-0.webp",
      paragraphs: [
        "Todo mundo que vende online começou sem saber o que era **SKU**, **repasse** ou **marketplace**. Não é falta de talento: é só um idioma novo.",
        "Aqui você aprende esse idioma do jeito mais simples: uma palavra de cada vez, sempre com um exemplo em reais. Nada de decorar.",
        "Em poucos minutos você entende quem vende para quem, como o dinheiro de uma venda chega na sua conta e por que nem todo real que entra é lucro.",
      ],
      keyOutcomes: [
        "Entender os termos que aparecem em qualquer painel de vendas",
        "Saber o caminho do dinheiro: da venda até a sua conta",
        "Começar a Fase 1 sem travar em nenhuma palavra",
      ],
      callout: {
        type: "takeaway",
        body: "Vender online não é sorte: é **entender os números** antes de apertar o botão de publicar.",
      },
    },
  },
  {
    id: "fase-1",
    order: 1,
    title: "Fundação e Lucro",
    subtitle: "Antes de vender o primeiro real, aprenda a não perder dinheiro",
    icon: "piggy",
    access: "free",
    moduleIds: ["m1"],
    chapter: {
      headline: "Antes de vender o primeiro real, aprenda a não perder dinheiro",
      heroImage: "/images/fase-1.webp",
      paragraphs: [
        "O erro mais comum de quem começa é vender muito e lucrar pouco. Ou pior: vender e pagar para trabalhar.",
        "Um produto que custa R$ 30 e é vendido por R$ 60 parece dar R$ 30 de lucro. Depois de comissão, taxa fixa, frete e imposto, às vezes sobram **R$ 5**.",
        "Nesta fase você aprende a escolher o produto, calcular o preço certo e enxergar cada taxa antes que ela coma a sua margem.",
      ],
      keyOutcomes: [
        "Montar um preço que cobre custos, taxas e ainda deixa lucro",
        "Enxergar as taxas escondidas de cada marketplace",
        "Fechar a primeira venda no azul, não no vermelho",
      ],
      callout: {
        type: "warning",
        body: 'Preço "dobrado" não garante lucro. Quem decide se sobra dinheiro são as **taxas**, não o custo do produto.',
      },
    },
  },
  {
    id: "fase-2",
    order: 2,
    title: "Vitrine e Conversão",
    subtitle: "Na internet o cliente compra o seu anúncio",
    icon: "megaphone",
    access: "partial",
    moduleIds: [],
    chapter: {
      headline: "Na internet, o cliente compra o seu anúncio",
      heroImage: "/images/fase-2.webp",
      paragraphs: [
        "Na loja física o cliente pega o produto na mão. Online, ele só tem a foto, o título e a descrição para decidir. Seu anúncio é o seu vendedor.",
        "Um título bem montado aparece na busca. Uma boa foto de capa faz a pessoa clicar. Uma ficha técnica completa tira a dúvida antes de virar pergunta.",
        "Nesta fase você aprende a montar anúncios que vendem sozinhos e a escolher o canal certo: Mercado Livre, Shopee ou TikTok Shop.",
      ],
      keyOutcomes: [
        "Escrever títulos que o cliente encontra na busca",
        "Usar fotos e vídeos curtos que fazem a pessoa clicar",
        "Saber em qual canal cada produto vende melhor",
      ],
      callout: {
        type: "shortcut",
        body: "Antes de escrever o título, digite o nome do produto na busca do marketplace e veja as **sugestões que aparecem**: é assim que o cliente procura.",
      },
    },
  },
  {
    id: "fase-3",
    order: 3,
    title: "Operação Blindada",
    subtitle: "O lucro de verdade se protege na expedição e no pós-venda",
    icon: "shield",
    access: "pro",
    moduleIds: [],
    chapter: {
      headline: "O lucro de verdade se protege na expedição e no pós-venda",
      heroImage: "/images/fase-3.webp",
      paragraphs: [
        'A venda não termina no "pago". Uma caixa grande demais, uma etiqueta dobrada ou um atraso de um dia podem transformar lucro em reclamação.',
        "Reputação é o que faz o marketplace mostrar o seu anúncio. Uma reclamação mal resolvida custa muito mais do que o valor do produto.",
        "Nesta fase você monta uma operação que não falha: estoque em dia, envio no prazo, atendimento que acalma e cliente que volta a comprar.",
      ],
      keyOutcomes: [
        "Embalar e despachar sem pagar frete por espaço vazio",
        "Resolver reclamações antes que derrubem a reputação",
        "Transformar quem comprou uma vez em cliente fiel",
      ],
      callout: {
        type: "warning",
        body: "Uma devolução pode custar o frete de ida, o de volta e o produto. Prevenir sai muito mais barato que remediar.",
      },
    },
  },
  {
    id: "fase-4",
    order: 4,
    title: "Tração e Escala",
    subtitle: "De vendedor sobrecarregado a dono de uma empresa escalável",
    icon: "rocket",
    access: "pro",
    moduleIds: ["m2", "m3"],
    chapter: {
      headline: "De vendedor sobrecarregado a dono de uma empresa escalável",
      heroImage: "/images/fase-4.webp",
      paragraphs: [
        "Chega uma hora em que vender mais não depende de trabalhar mais, e sim de trabalhar com método: anúncio pago, curva ABC, kits e datas fortes.",
        "Escalar sem controle é perigoso. Um anúncio que vende muito pode estar dando prejuízo em cada pedido se você não souber o seu limite.",
        "Nesta fase você aprende a crescer com os números na mão: anúncio que se paga, estoque no produto certo e o fechamento do mês como um dono de empresa.",
      ],
      keyOutcomes: [
        "Investir em anúncio sem queimar dinheiro",
        "Focar o estoque nos produtos que mais vendem",
        "Fechar o mês sabendo exatamente quanto sobrou",
      ],
      callout: {
        type: "takeaway",
        body: "Escalar é repetir o que dá lucro. **Medir vem antes de crescer.**",
      },
    },
  },
];
