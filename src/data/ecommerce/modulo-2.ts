import type { Module } from "@/lib/content/types";
import { desafioModulo2 } from "./desafios";

/**
 * MÓDULO 2 — Escalando suas Vendas
 * ---------------------------------------------------------------
 * Ads, curva ABC, kits, live commerce e fornecedor: 5 lições + Chefão + Desafio de Escala.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo2: Module = {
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
            "Seu fone custa R$ 50 (comissão 20%, imposto 6%, taxa fixa R$ 6) e o anúncio roda com ACOS de 10%. O líder vende a R$ 129,90. Ache um preço que mantenha 15% de margem mesmo pagando o anúncio:",
          product: { name: "Fone Bluetooth", art: "headphone" },
          params: { productCost: 50, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0, adsPct: 10 },
          targetMarginPct: 15,
          competitorPrice: 129.9,
          mode: { kind: "slider", min: 70, max: 150, step: 0.5, start: 100 },
          explanation: {
            correct: "Isso aí! Entre uns R$ 115 e R$ 129,90 sobram 15% ou mais, mesmo com o anúncio levando 10% de cada venda.",
            wrong:
              "O anúncio também sai do preço! A R$ 100 sobram só R$ 8 (8%). A margem de 15% começa perto de R$ 115, e acima de R$ 129,90 você fica mais caro que o líder.",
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
            items: ["Curva A: poucos itens, ~80% do faturamento", "Curva B: itens do meio, ~15% do faturamento", "Curva C: muitos itens, ~5% do faturamento"],
          },
        },
        {
          id: "c-2-2-2",
          type: "multiple_choice",
          icon: "alert",
          question: "Seu fone Bluetooth faz 45% do faturamento da loja e só tem estoque para 5 dias. O que fazer?",
          options: [
            { id: "b", text: "Repor já: ele é curva A e não pode faltar" },
            { id: "d", text: "Pausar o anúncio dele até o estoque chegar" },
            { id: "c", text: "Esperar uma promoção do fornecedor para comprar" },
            { id: "a", text: "Nada, deixa acabar e depois repõe" },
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
            { id: "c", text: "Deixar guardado até alguém procurar" },
            { id: "d", text: "Investir mais em anúncio até ele virar curva A" },
            { id: "b", text: "Montar kit com um curva A ou fazer uma queima para liberar o caixa" },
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
            { id: "c", text: "Garrafa térmica + fone Bluetooth + carregador" },
            { id: "a", text: "Garrafa térmica + escova de dente + caderno" },
            { id: "b", text: "Garrafa térmica + bolsa térmica + gelo reutilizável" },
            { id: "d", text: "Garrafa térmica + caneca de cerâmica + pano de prato" },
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
            "A garrafa custa R$ 25. Comissão 20%, imposto 6%, taxa fixa R$ 6 e R$ 18 de frete grátis por pedido. A concorrente vende a R$ 64,90 a unidade. Monte a oferta que bate 18% de margem sem passar dela:",
          product: { name: "Garrafa Térmica", art: "bottle" },
          params: { productCost: 25, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 18 },
          targetMarginPct: 18,
          competitorPrice: 64.9,
          mode: {
            kind: "slider",
            min: 45,
            max: 80,
            step: 0.5,
            start: 60,
            offers: [
              { label: "1 garrafa", units: 1 },
              { label: "Kit com 2", units: 2 },
              { label: "Kit com 3", units: 3 },
            ],
          },
          explanation: {
            correct: "Baita jogada! No kit com 3, frete e taxa fixa são pagos uma vez só e a margem passa de 18% com preço por unidade abaixo da concorrente.",
            wrong:
              "Repare no frete: com 1 garrafa ele come todo o lucro, e no kit com 2 a margem não chega a 18% sem passar da concorrente. No kit com 3, a partir de uns R$ 59 por unidade (R$ 177 o kit), frete e taxa se diluem e a margem passa de 18%.",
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
            { id: "d", text: "Ler todos os comentários e cumprimentar cada pessoa pelo nome" },
            { id: "b", text: "Mostrar o produto principal e a oferta exclusiva da live logo nos primeiros segundos" },
            { id: "a", text: "Esperar 15 minutos até ter bastante gente assistindo" },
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
            { id: "b", text: "Rever o roteiro: oferta mais clara, outro horário e chamada para a compra mais frequente" },
            { id: "c", text: "Fazer uma live por dia, sempre igual, até engrenar" },
            { id: "d", text: "Dar um desconto maior na próxima e manter o mesmo roteiro" },
            { id: "a", text: "Desistir de live, isso não funciona" },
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
            { id: "b", text: "Dizer que o concorrente dele é mais barato, sem provar" },
            { id: "c", text: "Pedir desconto sem explicar nada" },
            { id: "d", text: "Ameaçar parar de comprar se ele não baixar o preço" },
            { id: "a", text: "Mostrar que você compra todo mês e quer aumentar o volume" },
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
            "Rodada 1 · Preço: seu fone custa R$ 65 e vende a R$ 129,90 (taxas de 26% + R$ 6). O destaque da Black Friday só aceita até R$ 103,90 (20% off), e muita gente vai entrar com 30% off (R$ 91). Ache um preço que entre no destaque sem prejuízo:",
          product: { name: "Fone Bluetooth", art: "headphone" },
          params: { productCost: 65, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
          targetMarginPct: 0,
          competitorPrice: 103.9,
          competitorLabel: "Teto do destaque",
          mode: { kind: "slider", min: 80, max: 130, step: 0.5, start: 91 },
          explanation: {
            correct:
              "Jogada de mestre! Entre R$ 96 e R$ 103,90 você aparece no destaque e não paga para vender. Na Black Friday, cada real de prejuízo se multiplica pelo volume.",
            wrong:
              "Abaixo de R$ 96 o custo e as taxas passam do preço: com 30% off (R$ 91) você perde R$ 3,66 a cada venda. E acima de R$ 103,90 você fica fora do destaque.",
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
            { id: "d", text: "Aumenta o preço do produto para o ACOS de 35% caber na margem" },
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
};
