import type { Module } from "@/lib/content/types";
import { desafioModulo3 } from "./desafios";

/**
 * MÓDULO 3 — Loja Profissional
 * ---------------------------------------------------------------
 * Depois de vender (M1) e escalar (M2), virar uma empresa que se
 * sustenta: reputação, recompra, logística, vários canais e os
 * números de dono. 5 lições + Chefão + Desafio de Escala.
 * Valores de taxas e prazos são EXEMPLOS didáticos.
 */
export const modulo3: Module = {
  id: "m3",
  number: 3,
  title: "Loja Profissional",
  subtitle: "Reputação, recompra, logística e números de dono",
  icon: "building",
  cover: "/images/modulo-3-capa.webp",
  premium: false,
  lessons: [
    /* ---------------------------- 3.1 ---------------------------- */
    {
      id: "3-1",
      code: "3.1",
      title: "Reputação 5 Estrelas",
      subtitle: "O termômetro que decide quem aparece primeiro",
      icon: "star",
      art: "/images/trilha-3-1.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "Reputação se constrói com envio no prazo, quase nenhum cancelamento e reclamação resolvida rápido, à vista de todo mundo.",
      cards: [
        {
          id: "c-3-1-1",
          type: "chat_pill",
          icon: "star",
          badge: "Papo Reto",
          title: "Reputação é o seu “score” no marketplace",
          message:
            "O marketplace dá uma **nota pra sua loja** (o famoso termômetro). Com ela no verde, seus anúncios aparecem mais e vendem mais. Três coisas derrubam essa nota: **atraso no envio, cancelamento e reclamação**.",
          highlight: "Avaliação do produto convence o cliente. **Reputação da loja** convence o marketplace a te mostrar.",
          image: "/images/pill-reputacao.webp",
          visual: {
            kind: "stat",
            icon: "shieldAlert",
            tone: "danger",
            value: "3 vilões",
            label: "Atraso no envio, cancelamento e reclamação derrubam o termômetro",
          },
        },
        {
          id: "c-3-1-2",
          type: "multiple_choice",
          icon: "alert",
          question: "Qual destas situações mais derruba a reputação da sua loja?",
          options: [
            { id: "b", text: "Responder uma pergunta 2 horas depois" },
            { id: "c", text: "Vender um pouco mais caro que o concorrente" },
            { id: "a", text: "Cancelar uma venda porque o produto acabou no estoque" },
            { id: "d", text: "Ter poucas avaliações nos primeiros meses" },
          ],
          correctId: "a",
          explanation: {
            correct: "Isso! Cancelamento por falta de estoque é dos piores: o cliente pagou, esperou e ficou sem nada. Estoque em dia protege a nota.",
            wrong: "Preço e resposta demorada pesam na venda, mas cancelar porque o produto acabou é o que mais derruba a nota da loja.",
          },
        },
        {
          id: "c-3-1-3",
          type: "visual_battle",
          icon: "messageWarning",
          question: "A Marta deu 1 estrela. Qual resposta pública protege mais a sua loja?",
          a: {
            label: "Resposta A",
            reveal: "Culpa os outros: quem lê acha que vai ficar sem solução",
            visual: {
              kind: "review",
              stars: 1,
              author: "Marta S.",
              product: "Comprou: Caneca de Cerâmica",
              text: "Chegou quebrada e ninguém me respondeu.",
              reply: "Nosso produto sai perfeito daqui. O problema foi da transportadora.",
            },
          },
          b: {
            label: "Resposta B",
            reveal: "Quem lê vê que aqui problema se resolve",
            visual: {
              kind: "review",
              stars: 1,
              author: "Marta S.",
              product: "Comprou: Caneca de Cerâmica",
              text: "Chegou quebrada e ninguém me respondeu.",
              reply: "Sentimos muito, Marta! Já te chamamos no chat e uma caneca nova sai hoje. Reforçamos a embalagem.",
            },
          },
          correct: "b",
          explanation: {
            correct: "Mandou bem! A resposta não é só pra Marta: é pra todos os próximos clientes que vão ler. Desculpa + solução + melhoria vende.",
            wrong: "Jogar a culpa na transportadora não resolve nada e assusta quem lê. Peça desculpas, mostre a solução e o que você melhorou.",
          },
        },
        {
          id: "c-3-1-4",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "Chegou uma reclamação de produto com defeito. Monte a ordem certa:",
          steps: [
            { id: "r1", text: "Responder rápido e pedir desculpas", icon: "message" },
            { id: "r2", text: "Entender o problema (pedir foto e detalhes)", icon: "search" },
            { id: "r3", text: "Oferecer a solução: troca ou reembolso", icon: "handshake" },
            { id: "r4", text: "Resolver tudo dentro da plataforma, sem levar o cliente pra fora", icon: "shield" },
            { id: "r5", text: "Anotar a causa e corrigir no anúncio ou na embalagem", icon: "clipboardCheck" },
          ],
          explanation: {
            correct: "Atendimento de loja grande! Acolhe, entende, resolve pela plataforma e ainda corrige a causa pra não acontecer de novo.",
            wrong: "Primeiro acolha e entenda, depois resolva, sempre dentro da plataforma (combinar por fora é contra as regras). E corrija a causa no fim.",
          },
        },
        {
          id: "c-3-1-5",
          type: "multiple_choice",
          icon: "thumbsUp",
          question: "Qual o jeito certo de conseguir mais avaliações 5 estrelas?",
          options: [
            { id: "d", text: "Mandar mensagem pedindo 5 estrelas assim que o pagamento é aprovado" },
            { id: "b", text: "Entregar rápido, caprichar na embalagem e lembrar o cliente de avaliar quando o pedido chega" },
            { id: "a", text: "Dar desconto pra quem avaliar com 5 estrelas" },
            { id: "c", text: "Pedir pra amigos comprarem e avaliarem" },
          ],
          correctId: "b",
          explanation: {
            correct: "É isso! Avaliação boa é consequência de entrega boa. Um lembrete simples na hora certa faz o resto.",
            wrong: "Trocar avaliação por desconto ou fazer avaliação “de amigo” é contra as regras dos marketplaces e pode até suspender a conta.",
          },
        },
      ],
    },

    /* ---------------------------- 3.2 ---------------------------- */
    {
      id: "3-2",
      code: "3.2",
      title: "Cliente que Volta",
      subtitle: "Recompra: o lucro que não paga anúncio",
      icon: "heart",
      art: "/images/trilha-3-2.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "Cliente novo custa anúncio; cliente que volta dá lucro. Experiência caprichada + cupom certo = recompra.",
      cards: [
        {
          id: "c-3-2-1",
          type: "chat_pill",
          icon: "heart",
          badge: "Visão de Dono",
          title: "Cliente novo custa caro. Cliente que volta dá lucro.",
          message:
            "Pra conquistar um cliente novo você paga **anúncio, desconto e comissão**. Quem já comprou e gostou volta **sem custo de anúncio**. Lojas que duram vivem de recompra.",
          highlight: "**LTV** é quanto um cliente deixa de lucro com você ao longo do tempo, não só na primeira compra.",
          image: "/images/pill-recompra.webp",
          visual: { kind: "stat", icon: "megaphone", tone: "success", value: "R$ 0", label: "de anúncio pra vender de novo a quem já é seu cliente" },
        },
        {
          id: "c-3-2-2",
          type: "multiple_choice",
          icon: "calculator",
          question: "A Ana compra uma garrafa a cada 4 meses e cada compra te dá R$ 15 de lucro. Em 2 anos, quanto ela deixa de lucro?",
          options: [
            { id: "a", text: "R$ 15" },
            { id: "b", text: "R$ 60" },
            { id: "c", text: "R$ 90" },
            { id: "d", text: "R$ 360" },
          ],
          correctId: "c",
          explanation: {
            correct: "Na mosca! 24 meses ÷ 4 = 6 compras × R$ 15 = R$ 90. É por isso que vale cuidar da Ana muito além da primeira venda.",
            wrong: "Em 24 meses ela compra 6 vezes (uma a cada 4 meses). 6 × R$ 15 = R$ 90 de lucro: esse é o LTV dela.",
          },
        },
        {
          id: "c-3-2-3",
          type: "visual_battle",
          icon: "gift",
          question: "Qual caixa tem mais chance de trazer o cliente de volta?",
          a: {
            label: "Caixa A",
            reveal: "Produto solto, sem um “obrigado”",
            visual: { kind: "box", fit: "oversized", dims: "30 × 20 × 15 cm", label: "Produto solto, sem nada", protectedItem: false },
          },
          b: {
            label: "Caixa B",
            reveal: "Protegido + cartão de obrigado + cupom da próxima compra",
            visual: { kind: "box", fit: "tight", dims: "20 × 12 × 12 cm", label: "Protegido, com cartão e cupom", protectedItem: true },
          },
          correct: "b",
          explanation: {
            correct: "Isso! Chegar inteiro é o mínimo. O cartãozinho e o cupom transformam a entrega numa lembrança, e lembrança vira recompra.",
            wrong: "Produto solto chega batido e sem nenhum motivo pra voltar. Proteção + cartão de obrigado + cupom é a receita da recompra.",
          },
        },
        {
          id: "c-3-2-4",
          type: "margin_challenge",
          icon: "badgePercent",
          question:
            "A Ana voltou! A garrafa sai a R$ 89,90: custo R$ 28 + R$ 2 de embalagem, comissão 16%, imposto 6% e R$ 18 de frete grátis. Na recompra ela veio pelo cupom, sem anúncio. Arraste até o preço com cupom que ainda mantém 15% de margem:",
          product: { name: "Garrafa Térmica Inox", art: "bottle", image: "/images/produto-garrafa.webp" },
          params: { productCost: 28, commissionPct: 16, fixedFee: 0, taxPct: 6, shipping: 18, packaging: 2 },
          targetMarginPct: 15,
          competitorPrice: 89.9,
          competitorLabel: "Preço cheio",
          mode: { kind: "slider", min: 60, max: 95, step: 0.5, start: 67.5 },
          explanation: {
            correct:
              "Visão de dono! Até uns R$ 76,50 (cupom de cerca de 15%) você mantém 15% de margem, porque na recompra não paga anúncio. Na primeira venda, com 10% de anúncio, a margem a preço cheio era só 14,6%.",
            wrong:
              "Desconto demais: abaixo de uns R$ 76,50 a margem cai para menos de 15%. Como na recompra não tem anúncio, dá para dar cupom de até uns 15% com folga.",
          },
        },
        {
          id: "c-3-2-5",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "Monte o pós-venda que faz o cliente voltar:",
          steps: [
            { id: "p1", text: "Avisar que o pedido foi enviado, com o rastreio", icon: "truck" },
            { id: "p2", text: "Entregar bem embalado, com cartão de obrigado e cupom", icon: "gift" },
            { id: "p3", text: "Perguntar se chegou tudo certo", icon: "message" },
            { id: "p4", text: "Convidar pra avaliar o produto", icon: "star" },
          ],
          explanation: {
            correct: "Perfeito! Cada mensagem tem um motivo e chega na hora certa. Só use as mensagens que o marketplace permite.",
            wrong: "Primeiro o rastreio, depois a entrega caprichada, a conferência e só então o convite pra avaliar, quando o cliente já está feliz.",
          },
        },
      ],
    },

    /* ---------------------------- 3.3 ---------------------------- */
    {
      id: "3-3",
      code: "3.3",
      title: "Logística Profissional",
      subtitle: "Full, coleta, frete por região e devolução",
      icon: "truck",
      art: "/images/trilha-3-3.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "Logística profissional é rotina: estoque certo no Full, pedido pronto antes da coleta, frete que cabe na margem e devolução com processo.",
      cards: [
        {
          id: "c-3-3-1",
          type: "chat_pill",
          speaker: "creator",
          icon: "truck",
          badge: "Do dia a dia do criador",
          title: "A reputação se ganha na expedição",
          message:
            "Trabalho com **logística para e-commerce** todo dia, e te garanto: o cliente esquece o preço que pagou, mas não esquece o **atraso** nem a **caixa amassada**. Prazo prometido é prazo cumprido.",
          highlight: "Logística boa não aparece. Logística ruim vira **reclamação, devolução e nota baixa**.",
          mentorFallback: {
            badge: "Papo Reto",
            message:
              "Na logística, o cliente esquece o preço que pagou, mas não esquece o **atraso** nem a **caixa amassada**. Prazo prometido é prazo cumprido.",
          },
          image: "/images/pill-logistica.webp",
          cta: "Bora!",
        },
        {
          id: "c-3-3-2",
          type: "multiple_choice",
          icon: "boxes",
          question: "Qual produto faz mais sentido mandar pro fulfillment do marketplace (o Full, em que ele guarda e envia por você)?",
          options: [
            { id: "b", text: "Um produto que vende 2 unidades por mês" },
            { id: "a", text: "O campeão, que vende todo dia" },
            { id: "c", text: "Um item grande e pesado que quase não sai" },
            { id: "d", text: "Um lançamento que você ainda não sabe se vai vender" },
          ],
          correctId: "a",
          explanation: {
            correct: "Exato! Produto que gira rápido aproveita a entrega veloz e o destaque do Full, e quase não paga armazenagem.",
            wrong: "No fulfillment você paga pra guardar. Produto parado ou grande e com pouca venda só gera custo. Mande o campeão, que gira rápido.",
          },
        },
        {
          id: "c-3-3-3",
          type: "multiple_choice",
          icon: "clock",
          question: "A coleta passa às 14h e os pedidos aprovados até 13h precisam sair nela. Qual rotina evita atraso?",
          options: [
            { id: "a", text: "Embalar tudo de uma vez às 13h50" },
            { id: "d", text: "Mandar na coleta só o que estiver pronto e postar o resto amanhã" },
            { id: "b", text: "Separar e embalar em lotes durante a manhã, com tudo pronto até 13h30" },
            { id: "c", text: "Embalar quando der tempo, o prazo é de vários dias" },
          ],
          correctId: "b",
          explanation: {
            correct: "Rotina de profissional! Lotes ao longo da manhã evitam a correria e a troca de etiqueta, e nada perde a coleta.",
            wrong: "Deixar pra última hora gera erro e pedido perdido. Postar depois do prazo conta como atraso, mesmo que o cliente receba a tempo.",
          },
        },
        {
          id: "c-3-3-4",
          type: "multiple_choice",
          icon: "globe",
          question: "Na sua loja própria, o frete grátis pro Norte custa o triplo do frete pro Sudeste e está comendo a margem. Qual a saída mais inteligente?",
          options: [
            { id: "b", text: "Frete grátis a partir de um valor mínimo, e só onde ele cabe na margem" },
            { id: "a", text: "Frete grátis pra todo o Brasil em qualquer pedido" },
            { id: "d", text: "Parar de entregar na região Norte" },
            { id: "c", text: "Cobrar frete caro de todo mundo pra compensar" },
          ],
          correctId: "b",
          explanation: {
            correct: "Isso! Um valor mínimo aumenta o ticket e paga o frete. Nas regiões mais caras, um frete subsidiado ainda vende sem dar prejuízo.",
            wrong: "Frete grátis pra tudo vira prejuízo nas regiões distantes, e frete caro pra todos espanta cliente. Use valor mínimo e regra por região.",
          },
        },
        {
          id: "c-3-3-5",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "O cliente pediu devolução. Monte o processo de logística reversa:",
          steps: [
            { id: "d1", text: "Autorizar a devolução e gerar a etiqueta de retorno", icon: "fileCheck" },
            { id: "d2", text: "Receber e conferir o produto", icon: "packageCheck" },
            { id: "d3", text: "Fazer a troca ou o reembolso", icon: "handshake" },
            { id: "d4", text: "Dar destino ao produto: estoque, outlet ou perda", icon: "boxes" },
            { id: "d5", text: "Registrar o motivo pra corrigir a causa", icon: "clipboardCheck" },
          ],
          explanation: {
            correct: "Processo redondo! Devolução resolvida rápido mantém a nota, e o motivo registrado evita a próxima.",
            wrong: "Primeiro autorize e receba, depois troque ou reembolse. Só então decida o destino do produto e registre o motivo pra não repetir.",
          },
        },
      ],
    },

    /* ---------------------------- 3.4 ---------------------------- */
    {
      id: "3-4",
      code: "3.4",
      title: "Vários Canais, Um Estoque",
      subtitle: "ERP, SKU padrão e preço por canal",
      icon: "layers",
      art: "/images/trilha-3-4.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "Mais canais são mais vitrines para o mesmo estoque: integre tudo num ERP, use o mesmo SKU e dê a cada canal o preço que cabe nas taxas dele.",
      cards: [
        {
          id: "c-3-4-1",
          type: "chat_pill",
          icon: "layers",
          badge: "Papo Reto",
          title: "Vários balcões, um estoque só",
          message:
            "Vender no **Mercado Livre, na Shopee e na loja própria** multiplica as vitrines, mas o estoque continua sendo um só. Sem integração, você vende a **mesma unidade duas vezes**.",
          highlight: "Um **ERP** (ou hub de integração) liga os canais: vendeu num, o estoque baixa em todos.",
          image: "/images/pill-multicanal.webp",
          visual: { kind: "stat", icon: "layers", tone: "primary", value: "1 estoque", label: "para 3 canais: vendeu num, baixa em todos na hora" },
        },
        {
          id: "c-3-4-2",
          type: "multiple_choice",
          icon: "alert",
          question: "Sobrou 1 unidade e ela vendeu no Mercado Livre e na Shopee no mesmo minuto. Sem ERP, o que acontece?",
          options: [
            { id: "b", text: "O marketplace resolve sozinho" },
            { id: "d", text: "O segundo pedido fica esperando até você repor o estoque" },
            { id: "c", text: "Os dois clientes recebem normalmente" },
            { id: "a", text: "Um dos pedidos vira cancelamento e derruba a sua reputação" },
          ],
          correctId: "a",
          explanation: {
            correct: "Exato. Um cliente fica sem produto e a sua nota leva um cancelamento. O ERP baixa o estoque em todos os canais na hora.",
            wrong: "Ninguém resolve por você: um dos pedidos vai ser cancelado e a culpa cai na sua reputação. Integrar o estoque evita isso.",
          },
        },
        {
          id: "c-3-4-3",
          type: "multiple_choice",
          icon: "barcode",
          question: "Por que usar o mesmo SKU para o mesmo produto em todos os canais?",
          options: [
            { id: "c", text: "Não importa, cada canal pode ter um código diferente" },
            { id: "a", text: "Pro ERP saber que é o mesmo item e baixar o estoque certo" },
            { id: "b", text: "Porque o marketplace exige SKU igual ao do concorrente" },
            { id: "d", text: "Pra aparecer mais alto na busca dos marketplaces" },
          ],
          correctId: "a",
          explanation: {
            correct: "Isso! O SKU é o “RG” do produto. Com o mesmo código em todo lugar, o ERP soma vendas e baixa o estoque certinho.",
            wrong: "O SKU é seu, não do concorrente. Usar o mesmo código em todos os canais é o que deixa o ERP juntar o estoque.",
          },
        },
        {
          id: "c-3-4-4",
          type: "margin_challenge",
          icon: "sliders",
          question:
            "Na loja própria não tem comissão de marketplace, mas tem: pagamento 5%, tráfego pago 12%, imposto 6% e R$ 20 de frete grátis. A garrafa custa R$ 28 + R$ 2 de embalagem. Ache um preço com 15% de margem sem passar da concorrente:",
          product: { name: "Garrafa Térmica Inox", art: "bottle", image: "/images/produto-garrafa.webp" },
          params: { productCost: 28, commissionPct: 5, fixedFee: 0, taxPct: 6, shipping: 20, packaging: 2, adsPct: 12 },
          targetMarginPct: 15,
          competitorPrice: 89.9,
          mode: { kind: "slider", min: 60, max: 110, step: 1, start: 70 },
          explanation: {
            correct: "Mandou bem! Entre R$ 81 e R$ 89 você paga tráfego, frete e pagamento e ainda fica com 15% ou mais.",
            wrong: "Loja própria não é “sem taxa”: tráfego pago e frete pesam. A margem de 15% começa em R$ 81, e acima de R$ 89,90 você passa da concorrente.",
          },
        },
        {
          id: "c-3-4-5",
          type: "multiple_choice",
          icon: "tag",
          question: "O preço do mesmo produto precisa ser igual em todos os canais?",
          options: [
            { id: "a", text: "Sim, sempre o mesmo preço em todo lugar" },
            { id: "c", text: "Não: o mais barato possível em todos, pra vender mais" },
            { id: "d", text: "Não: na loja própria sempre mais barato, porque lá não tem custo nenhum" },
            { id: "b", text: "Não necessariamente: cada canal tem taxas diferentes, e o preço acompanha o custo de cada um" },
          ],
          correctId: "b",
          explanation: {
            correct: "Visão de gestor! Comissão, frete e anúncio mudam de canal pra canal. O preço certo é o que garante a sua margem em cada um.",
            wrong: "Cada canal cobra diferente. Preço igual pode dar lucro num e prejuízo no outro, e o mais barato possível só queima margem.",
          },
        },
      ],
    },

    /* ---------------------------- 3.5 ---------------------------- */
    {
      id: "3-5",
      code: "3.5",
      title: "Números de Dono",
      subtitle: "DRE, caixa, pró-labore e PF × PJ",
      icon: "chart",
      art: "/images/trilha-3-5.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "A DRE mostra se o mês deu lucro, o caixa mostra se tem dinheiro na conta. Dono de verdade olha os dois e tira um salário fixo.",
      cards: [
        {
          id: "c-3-5-1",
          type: "chat_pill",
          icon: "chart",
          badge: "Visão de Dono",
          title: "Faturamento é vaidade, lucro é sanidade, caixa é realidade",
          message:
            "Vender R$ 30 mil não quer dizer ganhar R$ 30 mil. A **DRE** (demonstração do resultado) mostra o que sobra depois de todos os custos. E o **fluxo de caixa** mostra se esse dinheiro já está na conta.",
          highlight: "Todo mês: **quanto vendi, quanto custou, quanto sobrou e onde está o dinheiro**.",
          image: "/images/pill-numeros-dono.webp",
          visual: {
            kind: "breakdown",
            title: "DRE simples de outubro",
            total: 30000,
            rows: [
              { label: "Custo dos produtos", value: 12000, icon: "box" },
              { label: "Comissões e taxas", value: 5400, icon: "percent" },
              { label: "Frete e embalagem", value: 3600, icon: "truck" },
              { label: "Anúncios", value: 2400, icon: "megaphone" },
              { label: "Impostos e despesas fixas", value: 3600, icon: "receipt" },
            ],
            resultLabel: "Lucro do mês",
          },
        },
        {
          id: "c-3-5-2",
          type: "multiple_choice",
          icon: "calculator",
          question:
            "Sua loja faturou R$ 20 mil. Custos: produtos R$ 8 mil, taxas R$ 3,6 mil, frete R$ 2,4 mil, anúncio R$ 1,6 mil e impostos R$ 1,2 mil. Qual foi o lucro?",
          options: [
            { id: "a", text: "R$ 12.000" },
            { id: "b", text: "R$ 3.200" },
            { id: "c", text: "R$ 8.000" },
            { id: "d", text: "R$ 20.000" },
          ],
          correctId: "b",
          explanation: {
            correct: "Isso! R$ 20 mil − R$ 16,8 mil de custos = R$ 3.200 de lucro, 16% do faturamento. Esse é o número que importa.",
            wrong: "Some todos os custos: 8 + 3,6 + 2,4 + 1,6 + 1,2 = R$ 16,8 mil. Sobram R$ 3.200. Tirar só o custo do produto engana.",
          },
        },
        {
          id: "c-3-5-3",
          type: "multiple_choice",
          icon: "wallet",
          question: "Qual o jeito certo de tirar o seu salário da loja?",
          options: [
            { id: "d", text: "Pagar as contas de casa direto no cartão da loja" },
            { id: "b", text: "Combinar um pró-labore fixo por mês e transferir da conta da empresa pra sua" },
            { id: "a", text: "Pegar da conta da loja sempre que precisar" },
            { id: "c", text: "Não tirar nada, tudo volta pra loja" },
          ],
          correctId: "b",
          explanation: {
            correct: "Isso é separar PF de PJ! Salário fixo deixa claro quanto a loja lucra de verdade e não bagunça o caixa.",
            wrong: "Tirar “quando precisa” mistura as contas e esconde se a loja dá lucro. Sem salário nenhum, você desanima. Pró-labore fixo é o caminho.",
          },
        },
        {
          id: "c-3-5-4",
          type: "multiple_choice",
          icon: "banknote",
          question: "O marketplace oferece antecipar R$ 10 mil de repasses por R$ 300. Quando isso faz sentido?",
          options: [
            { id: "b", text: "Todo mês, pra sempre ter dinheiro na conta" },
            { id: "c", text: "Para pagar contas pessoais" },
            { id: "a", text: "Para repor o estoque do campeão, que está acabando e gira rápido" },
            { id: "d", text: "Para pagar o anúncio de um produto que ainda não vendeu nada" },
          ],
          correctId: "a",
          explanation: {
            correct: "Boa! Antecipar tem custo, então só vale quando o dinheiro volta com lucro rápido, como estoque do campeão que não pode zerar.",
            wrong: "Antecipar todo mês vira um custo fixo que come a margem, e conta pessoal não devolve o dinheiro. Use só pra algo que gira rápido.",
          },
        },
        {
          id: "c-3-5-5",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "Monte a rotina de fechamento do mês:",
          steps: [
            { id: "m1", text: "Conferir o faturamento de cada canal", icon: "store" },
            { id: "m2", text: "Somar todos os custos: produto, taxas, frete, anúncio e imposto", icon: "calculator" },
            { id: "m3", text: "Calcular o lucro do mês (DRE)", icon: "chart" },
            { id: "m4", text: "Comparar com o que entrou e saiu da conta (caixa)", icon: "wallet" },
            { id: "m5", text: "Separar pró-labore e reserva antes de reinvestir", icon: "piggy" },
          ],
          explanation: {
            correct: "Fechamento de empresa de verdade! Com isso você sabe se cresceu, quanto pode tirar e quanto pode reinvestir.",
            wrong: "Primeiro os números (vendas, custos, lucro), depois o caixa. Reinvestir só depois de separar o seu salário e a reserva.",
          },
        },
      ],
    },

    /* --------------------------- CHEFÃO --------------------------- */
    {
      id: "3-boss",
      code: "Chefão",
      title: "Fechamento do Mês",
      subtitle: "Contadora, cliente e fornecedor no mesmo dia",
      icon: "crown",
      art: "/images/trilha-3-boss.webp",
      kind: "boss",
      xpReward: 150,
      estimatedMinutes: 5,
      boss: { startReputation: 50, passReputation: 70, correctDelta: 15, wrongDelta: 15 },
      reward: {
        medal: {
          id: "m3-loja-profissional",
          name: "Loja Profissional",
          image: "/images/medalha-loja-profissional.webp",
          description: "Venceu o Chefão do Módulo 3 com números, reputação e caixa em ordem",
          icon: "building",
        },
      },
      summary: "Lucro entendido, caixa protegido, cliente bem atendido e empresa pronta pra crescer: isso é loja profissional!",
      cards: [
        {
          id: "c-3-boss-1",
          type: "chat_pill",
          icon: "trophy",
          badge: "Desafio Final",
          title: "Fechamento do mês: a hora da verdade",
          message:
            "Último dia do mês. A **contadora** quer fechar os números, uma **cliente** deixou 1 estrela e o **fornecedor** está com uma oferta tentadora. Decida como dono.",
          highlight: "**Prêmio ao vencer:** +150 XP + Medalha “Loja Profissional”",
          image: "/images/boss-fechamento.webp",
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
          id: "c-3-boss-2",
          type: "boss_chat",
          icon: "chart",
          customer: { name: "Carla", initials: "CA", role: "Contadora · fechamento de outubro", avatar: "/images/contadora-carla.webp" },
          rounds: [
            {
              id: "lucro-caixa",
              title: "Lucro × caixa",
              icon: "chart",
              messages: [
                {
                  from: "customer",
                  text: "Fechei a DRE: outubro deu R$ 6 mil de lucro! 🎉 Mas a conta da loja está negativa em R$ 2 mil. Você sabe explicar?",
                },
              ],
              options: [
                {
                  id: "c-a",
                  text: "Deve ter erro na DRE. Refaz aí que lucro e conta negativa não combinam.",
                  correct: false,
                  reputation: -15,
                  feedback: "A DRE estava certa. Lucro e caixa são coisas diferentes, e não entender isso é o que quebra loja que vende bem.",
                },
                {
                  id: "c-b",
                  text: "O lucro ficou preso: comprei estoque à vista e parte dos repasses do marketplace só cai mês que vem.",
                  correct: true,
                  reputation: 15,
                  feedback: "Visão de dono! O lucro existe, só não virou dinheiro ainda. Agora é planejar o caixa pra não faltar.",
                },
              ],
            },
          ],
        },
        {
          id: "c-3-boss-3",
          type: "multiple_choice",
          icon: "building",
          question: "A Carla avisa: no ritmo atual, seu faturamento passa do teto do MEI antes do fim do ano. O que fazer?",
          options: [
            { id: "c", text: "Planejar com ela a mudança pra ME no Simples Nacional e recalcular os preços com o novo imposto" },
            { id: "a", text: "Segurar as vendas pra não passar do teto" },
            { id: "d", text: "Continuar como MEI e acertar a diferença só no fim do ano" },
            { id: "b", text: "Abrir um segundo MEI no nome de um parente" },
          ],
          correctId: "c",
          explanation: {
            correct: "Decisão de empresa! Crescer é bom: com planejamento, você muda de enquadramento sem multa e já ajusta o preço ao novo imposto.",
            wrong:
              "Frear as vendas trava o crescimento, MEI no nome de outra pessoa é irregular e passar do teto sem planejar vira imposto atrasado com multa. O caminho é planejar a mudança pra ME com a contadora.",
          },
        },
        {
          id: "c-3-boss-4",
          type: "boss_chat",
          icon: "messageWarning",
          customer: { name: "Marta", initials: "MA", role: "Cliente · avaliação de 1 estrela", avatar: "/images/cliente-marta.webp" },
          rounds: [
            {
              id: "avaliacao",
              title: "Avaliação",
              icon: "star",
              messages: [
                { from: "system", text: "Nova avaliação: ★☆☆☆☆" },
                { from: "customer", text: "Demorou 12 dias e a caneca chegou trincada. Não compro mais." },
              ],
              options: [
                {
                  id: "m-a",
                  text: "Resposta pública: “O atraso foi culpa da transportadora, não nossa.”",
                  correct: false,
                  reputation: -15,
                  feedback: "Quem lê a avaliação vê uma loja que não assume nada. A Marta não volta, e outros clientes desistem.",
                },
                {
                  id: "m-b",
                  text: "Responde em público com desculpas e solução, chama no chat pra mandar outra caneca e reforça a embalagem.",
                  correct: true,
                  reputation: 15,
                  feedback: "Aula de reputação! A Marta recebeu a caneca nova, e quem lê vê que na sua loja problema se resolve.",
                },
              ],
            },
          ],
        },
        {
          id: "c-3-boss-5",
          type: "boss_chat",
          icon: "briefcase",
          customer: { name: "Distribuidora Real", initials: "DR", role: "Fornecedor · oferta relâmpago" },
          rounds: [
            {
              id: "fornecedor",
              title: "Fornecedor",
              icon: "handshake",
              messages: [
                {
                  from: "customer",
                  text: "Fecha 500 garrafas à vista com 12% de desconto? Só até sexta! (Você vende umas 100 por mês, e o caixa tá negativo.)",
                },
              ],
              options: [
                {
                  id: "f-a",
                  text: "Fecho agora! Desconto bom não se perde.",
                  correct: false,
                  reputation: -15,
                  feedback: "Com o caixa negativo, você travou 5 meses de estoque à vista e ficou sem dinheiro pra repor os outros campeões.",
                },
                {
                  id: "f-b",
                  text: "Topo o desconto se for em 3 parcelas. Se não der, levo 200 à vista agora.",
                  correct: true,
                  reputation: 15,
                  feedback: "Negociação de dono! Você ficou com o desconto sem sufocar o caixa. Prazo vale tanto quanto preço.",
                },
              ],
            },
          ],
        },
        {
          id: "c-3-boss-6",
          type: "multiple_choice",
          icon: "piggy",
          question: "Fechamento feito: sobraram R$ 3 mil de lucro no caixa este mês. Qual a melhor divisão?",
          options: [
            { id: "a", text: "Tudo em anúncio pra vender mais no mês que vem" },
            { id: "d", text: "Tudo na reserva, sem mexer em nada por 6 meses" },
            { id: "c", text: "Pró-labore combinado, uma parte pra reserva e o resto no estoque do campeão" },
            { id: "b", text: "Tudo pra sua conta pessoal, você merece" },
          ],
          correctId: "c",
          explanation: {
            correct: "Fechamento de mestre! Você recebe, a loja fica protegida pra imprevistos e o crescimento vem do que já dá lucro.",
            wrong: "Tudo num lugar só deixa a loja frágil. Dono profissional divide: salário, reserva e reinvestimento no que gira.",
          },
        },
      ],
    },
    desafioModulo3,
  ],
};
