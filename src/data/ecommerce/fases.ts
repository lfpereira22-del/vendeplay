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
    moduleIds: ["m3", "m4", "mlive"],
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
      headline: "Vender é só metade do trabalho: o lucro se protege nos bastidores",
      heroImage: "/images/fase-3.webp",
      paragraphs: [
        "Existe um momento perigoso na vida de toda loja online: a hora em que os pedidos começam a cair todo dia. Sem processo, o sucesso vira caos: caixa sai com item errado, produto chega trincado, etiqueta não lê e a postagem atrasa.",
        "Uma única semana de bagunça pode derrubar o termômetro da conta do verde para o amarelo e custar meses de posição na busca.",
        "Nesta fase você blinda os bastidores: bancada de embalagem rápida, frete sem surpresa de peso cubado, prazo de postagem no automático, o momento certo do Full e crises de atendimento resolvidas sem perder a calma.",
        "E fecha transformando prejuízo em lealdade: devoluções dentro do Código de Defesa do Consumidor sem sangrar o caixa e um pós-venda que traz o cliente de volta sem pagar anúncio de novo.",
      ],
      keyOutcomes: [
        "Despachar rápido, sem erro de caixa, etiqueta ou prazo, e saber quando usar o Full",
        "Proteger o termômetro da loja revertendo clientes irritados e avaliações ruins",
        "Resolver devoluções dentro do CDC e lucrar com o cliente que volta (LTV)",
      ],
      callout: {
        type: "warning",
        body: "Uma única venda cancelada por falta de estoque ou atraso na postagem pode derrubar a exposição da loja inteira por semanas.",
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
        "Chega um ponto em que trabalhar mais horas não faz a loja crescer, só cansa. Dá para tocar 100 pedidos por mês na raça; 500 ou 1.000 exigem método, números, automação e visão de dono.",
        "Sem isso, o crescimento vira armadilha: as vendas dobram, o dinheiro some em anúncio com ACOS fora de controle, o campeão falta na Black Friday e a conta fica negativa mesmo com lucro no papel.",
        "No Módulo 8 você domina os aceleradores: anúncio pago guiado por ACOS e ROAS, Curva ABC, negociação de prazo com fornecedor, live e preparação de verdade para a Black Friday.",
        "No Módulo 9 você senta na cadeira de dono: vários canais num estoque só com ERP, loja própria, DRE e fluxo de caixa, a saída do MEI para o Simples e IA e processos para delegar.",
      ],
      keyOutcomes: [
        "Escalar com anúncio que se paga, Curva ABC, live e Black Friday no azul",
        "Integrar canais com ERP, montar a loja própria e ler DRE e fluxo de caixa",
        "Usar IA na rotina e preparar processos para contratar e criar marca própria",
      ],
      callout: {
        type: "takeaway",
        body: "Faturamento é vaidade, lucro é sanidade e caixa é realidade. Nesta fase você aprende a cuidar dos três **como dono de empresa**.",
      },
    },
  },
];
