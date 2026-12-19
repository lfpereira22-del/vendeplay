import type { Module } from "@/lib/content/types";

/**
 * MÓDULO 2 — Precificação Lucrativa e Finanças
 * ---------------------------------------------------------------
 * Preço certo, taxas na conta e kits. Chefão: Conta no Azul.
 * As aulas mantêm o id antigo (progresso e revisão dependem dele); só o código mudou.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo2: Module = {
  id: "m2",
  number: 2,
  title: "Precificação Lucrativa e Finanças",
  subtitle: "Preço que cobre as taxas e kits que salvam a margem",
  icon: "calculator",
  cover: "/images/modulo-1-capa.webp",
  // Liberado de graça até a cobrança do Pro existir (Sprint 4).
  premium: false,
  comingSoon: "Mais 1 aula chega em breve",
  lessons: [
    /* ---------------------------- 2.1 (aula 1-1) ---------------------------- */
    {
      id: "1-1",
      code: "2.1",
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
            "Seu produto custou R$ 50. O marketplace cobra 20% de comissão + R$ 6 de taxa fixa, e seu imposto é 6%. O concorrente vende a R$ 129,90. Comece pelo “dobro” (R$ 100) e arraste até um preço com pelo menos 25% de lucro líquido:",
          product: { name: "Fone Bluetooth", art: "headphone" },
          params: { productCost: 50, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
          targetMarginPct: 25,
          competitorPrice: 129.9,
          mode: { kind: "slider", min: 70, max: 150, step: 0.5, start: 100 },
          explanation: {
            correct:
              "Mandou bem! Entre uns R$ 115 e R$ 129,90 você bate a meta de 25% sem ficar mais caro que o concorrente, e ainda sobra folga para cupom ou anúncio.",
            wrong: "O “dobro” engana: a R$ 100 sobram só R$ 18 (18%). A margem de 25% começa perto de R$ 115, e acima de R$ 129,90 o concorrente leva a venda.",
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
            { id: "c", text: "Igualar os R$ 49,90 e compensar no volume de vendas" },
            { id: "d", text: "Cortar a embalagem de proteção para economizar e chegar no preço dele" },
            { id: "b", text: "Montar um kit com 2 unidades para diluir a taxa fixa e fugir da guerra de preço" },
          ],
          correctId: "b",
          explanation: {
            correct: "É isso! Guerra de preço só enriquece o marketplace. Criar kits e melhorar o anúncio protege seu lucro.",
            wrong: "Cuidado: com 2% de margem, 1 devolução apaga o lucro de 50 vendas, e volume não conserta margem ruim. Montar kits é a melhor saída!",
          },
        },
      ],
    },

    /* ---------------------------- 2.2 (aula 1-2) ---------------------------- */
    {
      id: "1-2",
      code: "2.2",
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
            { id: "b", text: "A comissão padrão do marketplace" },
            { id: "c", text: "O valor pago ao fornecedor" },
            { id: "a", text: "Caixa, fita, etiqueta térmica e plástico-bolha" },
            { id: "d", text: "O frete que o cliente paga no checkout" },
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
            correct: "Acertou em cheio! Em itens baratos, a taxa fixa devora uma fatia gigante do preço. Por isso, vender kits é obrigatório em ticket baixo.",
            wrong: "Olhe a proporção: R$ 6 em uma venda de R$ 20 equivale a 30% do preço! Em R$ 150, são só 4%.",
          },
        },
        {
          id: "c-1-2-4",
          type: "margin_challenge",
          icon: "boxes",
          question:
            "Sua caneca custa R$ 12 (comissão 20%, imposto 6%, taxa fixa R$ 6 por pedido). O concorrente vende a R$ 29,90 a unidade. Monte a oferta (avulsa ou kit com 3) e ache um preço com 15% de margem:",
          product: { name: "Caneca de Cerâmica", art: "mug", image: "/images/produto-caneca.webp", kitImage: "/images/produto-caneca-kit3.webp" },
          params: { productCost: 12, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
          targetMarginPct: 15,
          competitorPrice: 29.9,
          mode: {
            kind: "slider",
            min: 15,
            max: 35,
            step: 0.5,
            start: 25,
            offers: [
              { label: "1 unidade", units: 1 },
              { label: "Kit com 3", units: 3 },
            ],
          },
          explanation: {
            correct: "Baita sacada! No kit, a taxa fixa de R$ 6 é cobrada uma vez só: com preço por unidade abaixo do concorrente, a margem passa de 15%.",
            wrong:
              "Avulsa, a caneca não fecha a conta: a R$ 25 sobram só 50 centavos, e os 15% só viriam acima de R$ 30, mais caro que o concorrente. No kit com 3, a partir de uns R$ 24 por unidade (R$ 72 o kit), a margem passa de 15%.",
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
            { id: "d", text: "Aceito e compenso cortando a verba dos anúncios" },
            { id: "c", text: "Ativo só nos produtos mais baratos, que vendem mais" },
          ],
          correctId: "b",
          explanation: {
            correct: "Perfeito! Frete grátis aumenta muito as vendas, mas os 6% precisam estar na conta do preço para não sair do seu lucro.",
            wrong: "Frete grátis vende mais, sim — mas nunca ative sem antes ajustar a precificação para cobrir a taxa extra.",
          },
        },
      ],
    },

    /* ---------------------------- 2.3 (aula 2-3) ---------------------------- */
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

    /* ---------------------------- CHEFÃO (aula 1-boss) ---------------------------- */
    {
      id: "1-boss",
      code: "Chefão",
      title: "Conta no Azul",
      subtitle: "Negocie, precifique e decida as taxas sem sair do azul",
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
          description: "Venceu o Chefão do Módulo 2 sem nenhuma decisão no vermelho",
          icon: "medal",
        },
      },
      summary: "Campanha com lucro, fornecedor bem negociado e taxa extra na conta: a loja fechou no azul!",
      cards: [
        {
          id: "c-boss-1",
          type: "chat_pill",
          icon: "trophy",
          badge: "Desafio Final",
          title: "Hora do teste real: Conta no Azul",
          message:
            "Chegou a hora de juntar tudo! Nas próximas rodadas você vai decidir **preço de campanha**, **compra com o fornecedor** e **taxa extra do marketplace**. Mantenha a conta no azul para conquistar a medalha do Módulo 2.",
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
            "Rodada 1 · Preço: seu relógio custa R$ 45 e vende a R$ 80 (taxas de 26% + R$ 6 fixos). Para entrar na campanha, o marketplace exige no máximo R$ 68 por unidade (15% off). Monte uma oferta que entre na campanha sem prejuízo:",
          product: { name: "Relógio Smartwatch", art: "watch" },
          params: { productCost: 45, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
          targetMarginPct: 0,
          competitorPrice: 68,
          competitorLabel: "Teto da campanha",
          mode: {
            kind: "slider",
            min: 55,
            max: 85,
            step: 0.5,
            start: 68,
            offers: [
              { label: "Avulso", units: 1 },
              { label: "Kit com 2", units: 2 },
            ],
          },
          explanation: {
            correct: "Jogada de mestre! No avulso você pagaria para trabalhar; no kit com 2 a taxa fixa é paga uma vez só e você entra na campanha no lucro.",
            wrong:
              "Cuidado! Avulso a R$ 68 você toma prejuízo de R$ 0,68 por venda (R$ 45 de custo + R$ 17,68 de taxas + R$ 6 fixos), e acima de R$ 68 você fica fora da campanha. O kit com 2, entre R$ 65 e R$ 68 a unidade, salva a margem.",
          },
        },
        {
          id: "c-boss-fornecedor",
          type: "boss_chat",
          icon: "briefcase",
          customer: { name: "Distribuidora Real", initials: "DR", role: "Fornecedora · atacado de casa e acessórios" },
          rounds: [
            {
              id: "fornecedor",
              title: "Fornecedor",
              icon: "briefcase",
              messages: [
                { from: "customer", text: "Fechamos? Se você levar 500 relógios à vista, faço 8% de desconto. Mas a proposta vale só até hoje!" },
                { from: "system", text: "Você vende uns 60 relógios por mês e tem R$ 6 mil no caixa." },
              ],
              options: [
                {
                  id: "bf-a",
                  text: "Fecho os 500 à vista: 8% de desconto é lucro garantido.",
                  correct: false,
                  reputation: -15,
                  feedback:
                    "Conta que não fecha! 500 relógios passam de R$ 20 mil, o seu caixa nem cobre, e vendendo 60 por mês seriam 8 meses de dinheiro parado.",
                  reaction: "Ótimo! Já mando a nota de R$ 20.700.",
                },
                {
                  id: "bf-b",
                  text: "Levo 120 (dois meses de venda) com pagamento em 30 dias, e peço 5% porque vou comprar todo mês com você.",
                  correct: true,
                  reputation: 15,
                  feedback: "Negociação de dono! Você trocou previsibilidade por desconto e prazo: o estoque gira e a própria venda paga o fornecedor.",
                  reaction: "Fechado! Cliente que compra todo mês eu seguro com 5%.",
                },
              ],
            },
          ],
        },
        {
          id: "c-boss-frete",
          type: "boss_chat",
          icon: "truck",
          customer: { name: "Central do Vendedor", initials: "CV", role: "Convite do marketplace" },
          rounds: [
            {
              id: "frete-gratis",
              title: "Taxa extra",
              icon: "truck",
              messages: [
                {
                  from: "customer",
                  text: "Ative hoje o Programa de Frete Grátis: seus anúncios ganham selo e destaque na busca. Custo: +6% de comissão em cada venda.",
                },
                { from: "system", text: "Seu relógio vende a R$ 80 e hoje deixa R$ 8,20 de lucro por venda." },
              ],
              options: [
                {
                  id: "bt-a",
                  text: "Ativo agora e mantenho o preço: o destaque traz volume e compensa.",
                  correct: false,
                  reputation: -15,
                  feedback:
                    "Os 6% saíram do seu bolso: o lucro caiu de R$ 8,20 para R$ 3,40 por venda. Para ganhar o mesmo, você precisaria vender mais que o dobro.",
                },
                {
                  id: "bt-b",
                  text: "Recalculo o preço com os 6% embutidos, confiro se continuo competitivo e só então ativo.",
                  correct: true,
                  reputation: 15,
                  feedback: "Isso é precificar de verdade! Com os 6% na conta, o frete grátis traz venda nova sem roubar a sua margem.",
                },
              ],
            },
          ],
        },
        {
          id: "c-boss-5",
          type: "multiple_choice",
          icon: "award",
          question: "Última checagem do Chefão: suas primeiras vendas fecharam no azul. Qual é o próximo passo inteligente para crescer?",
          options: [
            { id: "d", text: "Baixar o preço pela metade para vender 10 vezes mais" },
            { id: "c", text: "Abrir 10 anúncios de produtos diferentes de uma vez" },
            { id: "a", text: "Reinvestir parte do lucro em estoque, refazer a conta de preço em cada produto novo e monitorar a margem toda semana" },
            { id: "b", text: "Gastar todo o dinheiro que entrou na conta como se fosse lucro líquido" },
          ],
          correctId: "a",
          explanation: {
            correct: "Mentalidade de vendedor profissional! Reinvestir no estoque e vigiar a margem toda semana é o que transforma vendas em uma loja.",
            wrong: "Lembre-se: faturamento não é lucro! Reinvestir no estoque e manter o controle da margem é o que faz a loja crescer.",
          },
        },
      ],
    },
  ],
};
