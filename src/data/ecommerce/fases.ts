import { fromV2Phase } from "@/lib/content/v2";
import type { Phase } from "@/lib/content/types";
import { PHASE_0 } from "./v2/fase-0";

/**
 * As 5 fases da jornada (Beta 2.0). Cada uma abre com um Capítulo.
 *
 * Fase 0 = M0 · Fase 1 = M1 e M2 · Fase 2 = M3 e M4 · Fase 3 = M5, M6 e M7 · Fase 4 = M8 e M9.
 * As aulas antigas foram redistribuídas nesses módulos (Sprint 3A) sem mudar os ids:
 * o progresso de quem já jogou continua valendo.
 */
export const fasesEcommerce: Phase[] = [
  // Capítulo escrito no formato 2.0 (ver ./v2/fase-0.ts)
  fromV2Phase(PHASE_0, { id: "fase-0", icon: "sprout", heroImage: "/images/fase-0.webp" }),
  {
    id: "fase-1",
    order: 1,
    title: "Fundação e Lucro",
    subtitle: "Antes de vender o primeiro real, aprenda a não perder dinheiro",
    icon: "piggy",
    access: "free",
    moduleIds: ["m1", "m2"],
    chapter: {
      headline: "Antes de vender o primeiro real, aprenda a não perder dinheiro",
      heroImage: "/images/fase-1.webp",
      paragraphs: [
        "A maioria das lojas online não quebra por falta de vendas: quebra porque vende errado. Compra por R$ 50, anuncia por R$ 100 achando que lucra 50%, comemora as notificações e descobre no fim do mês que o dinheiro não paga nem a reposição.",
        "Primeiro, você ataca onde quase todo mundo trava: escolher produto com **procura de verdade**, achar as brechas dos concorrentes e comprar de fornecedor confiável, com compra-teste.",
        "Depois, vem a matemática que salva o caixa: preço com todas as taxas na conta, taxa fixa em produto barato, frete grátis, kits e a separação entre o dinheiro da casa e o da loja.",
      ],
      keyOutcomes: [
        "Escolher produtos com procura real e testar sem prender todo o seu dinheiro",
        "Avaliar fornecedores e achar brechas nas reclamações dos concorrentes",
        "Formar preços com lucro, sem cair no preço dobrado nem nas taxas ocultas",
      ],
      callout: {
        type: "warning",
        body: "Vender muito com margem negativa só **acelera o prejuízo**. Domine produto e preço aqui antes de pensar em anúncio pago.",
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
    moduleIds: ["m3", "m4"],
    chapter: {
      headline: "Na internet o cliente não toca no produto: ele compra o seu anúncio",
      heroImage: "/images/fase-2.webp",
      paragraphs: [
        "Com produto validado e preço no azul, o jogo muda de palco: agora você disputa a atenção de um cliente que decide em menos de três segundos se clica na sua capa ou passa reto para o concorrente.",
        "Na loja física o comprador pega a peça na mão, sente o peso e tira dúvidas no balcão. Na internet, tudo o que ele tem são suas fotos, seu título, sua ficha técnica e a confiança que o canal transmite.",
        "No Módulo 3 você aprende a montar um anúncio que vende sozinho: galeria estratégica, título buscável, ficha técnica completa, vídeo curto e kits que elevam o ticket médio.",
        "No Módulo 4 você conhece as regras reais de cada canal: Mercado Livre (10 primeiras vendas e Catálogo), Shopee (campanhas e frete grátis) e vídeo curto (TikTok Shop e Shopee Vídeo), fechando com o Desafio de Escala de 10 para 100 pedidos por mês.",
      ],
      keyOutcomes: [
        "Montar anúncios com capa limpa, título buscável e ficha técnica completa",
        "Dominar as regras do Mercado Livre, da Shopee e dos vídeos curtos",
        "Evitar cupons empilhados e planejar o salto de 10 para 100 pedidos por mês no azul",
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
    moduleIds: ["m5", "m6", "m7"],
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
    moduleIds: ["m8", "m9"],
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
