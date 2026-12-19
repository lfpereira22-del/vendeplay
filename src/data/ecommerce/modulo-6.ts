import type { Module } from "@/lib/content/types";

/**
 * MÓDULO 6 — Reputação, Atendimento e Crises
 * ---------------------------------------------------------------
 * Atendimento que converte e reputação que protege as vendas.
 * As aulas mantêm o id antigo (progresso e revisão dependem dele); só o código mudou.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo6: Module = {
  id: "m6",
  number: 6,
  title: "Reputação, Atendimento e Crises",
  subtitle: "Termômetro verde e cliente que vira fã",
  icon: "shield",
  // Liberado de graça até a cobrança do Pro existir (Sprint 4).
  premium: false,
  comingSoon: "Mais 2 aulas e o Chefão Último Dia do Mês chegam em breve",
  lessons: [
    /* ---------------------------- 6.1 (aula 1-5) ---------------------------- */
    {
      id: "1-5",
      code: "6.1",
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
            { id: "d", text: "Oferecer um cupom para a próxima compra e encerrar a conversa" },
            { id: "a", text: "Pedir para ele abrir uma reclamação formal no marketplace" },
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
            { id: "b", text: "Responder um por um, colando sempre a mesma resposta" },
            { id: "d", text: "Criar um anúncio novo só para explicar essa dúvida" },
            { id: "c", text: "Pausar o anúncio até reescrever tudo" },
          ],
          correctId: "a",
          explanation: {
            correct: "Visão de profissional! Pergunta repetida é ouro: ela mostra exatamente o que faltou explicar nas fotos do anúncio.",
            wrong: "Se vários clientes perguntam a mesma coisa, o anúncio não está claro. Coloque a resposta direto na 2ª ou 3ª foto!",
          },
        },
      ],
    },

    /* ---------------------------- 6.2 (aula 3-1) ---------------------------- */
    {
      id: "3-1",
      code: "6.2",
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
  ],
};
