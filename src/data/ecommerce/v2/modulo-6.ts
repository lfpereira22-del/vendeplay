/**
 * MÓDULO 6 · REPUTAÇÃO, ATENDIMENTO E CRISES (Beta 2.0 · Sprint 3B)
 * Versão do phase3.ts do spec com as correções de docs/revisao-phase34.md.
 * Quem converte para o motor é src/data/ecommerce/modulo-6.ts (ids antigos mantidos).
 * No spec, toda a Fase 3 é Pro (fica para a Sprint 4).
 * Valores de taxas são EXEMPLOS didáticos.
 */
import type { V2Module } from "@/lib/content/v2";

export const MODULE_6: V2Module = {
  id: "m6",
  phaseId: "phase-3",
  order: 6,
  title: "Módulo 6 · Reputação, Atendimento e Crises",
  subtitle: "Mantenha o termômetro no verde, converta no pré-venda e reverta crises reais",
  access: "pro",
  lessons: [
    {
      id: "lesson-6-1",
      code: "6.1",
      title: "Pré-Venda que Converte (Vendedor 24h)",
      takeaway: "Quem responde em minutos vende primeiro: e cada resposta pública completa vira um vendedor trabalhando 24h no seu anúncio.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m6-1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Atendimento que Vende",
          image: "/images/pill-atendimento.webp",
          headline: "Quem responde primeiro, vende primeiro",
          paragraphs: [
            'Quando um cliente faz uma pergunta no anúncio, ele está com o dedo em cima do botão "Comprar": e muitas vezes perguntou para você e para mais 2 concorrentes ao mesmo tempo.',
            "Responder em poucos minutos, com clareza e um detalhe extra útil (pronta entrega, postagem hoje, NF-e), fecha a venda antes mesmo do rival abrir o celular.",
          ],
          callout: {
            type: "shortcut",
            body: "Salve atalhos de texto no celular/computador para as 5 perguntas mais comuns: você responde em 20 segundos com cara de atendimento personalizado.",
          },
        },
        {
          id: "m6-1-a2",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "carlos",
          characterName: "Carlos",
          characterRole: "Comprador no campo de perguntas",
          contextBanner: "Pergunta pública no anúncio · Parafusadeira Sem Fio",
          rounds: [
            {
              id: "6-1-c1",
              incomingMessage: "Olá, o carregador dela serve em tomada 220V? Se eu comprar agora de manhã, vocês conseguem postar hoje?",
              options: [
                {
                  id: "61o2",
                  text: "Olá Carlos! Sim, o carregador é bivolt automático (110V/220V) e temos a pronta entrega com NF-e. Comprando até as 13h, postamos hoje mesmo! Qualquer outra dúvida, estamos à disposição.",
                  isCorrect: true,
                  characterReaction: "Perfeito, era exatamente o que eu precisava saber! Acabei de fechar o pedido aqui!",
                  feedback:
                    "Resposta padrão ouro! Respondeu às duas dúvidas, deu gatilho de urgência (até 13h sai hoje) e ainda ajuda os próximos 50 visitantes que lerem.",
                },
                {
                  id: "61o1",
                  text: "Sim.",
                  isCorrect: false,
                  characterReaction: "Sim o quê? Serve em 220V ou posta hoje? Vou comprar no anúncio de baixo que explicou direito...",
                  feedback: "Resposta monossilábica não responde às duas dúvidas e passa frieza: o cliente fecha no concorrente.",
                },
                {
                  id: "61o3",
                  text: "Está tudo escrito na descrição, dá uma lida lá por favor.",
                  isCorrect: false,
                  characterReaction: "Nossa, que grosseria! Se trata assim antes de vender, imagina se der problema depois...",
                  feedback: 'Mandar o cliente "ler a descrição" é a forma mais rápida de perder a venda e espantar quem lê as perguntas públicas.',
                },
              ],
            },
          ],
        },
        {
          id: "m6-1-a3",
          type: "visual_battle",
          skillTag: "atendimento",
          prompt: 'Um cliente perguntou: "A garrafa mantém água gelada na academia?". Qual resposta pública vende mais para quem ler depois?',
          optionA: {
            id: "A",
            label: "Resposta A",
            title: "Completa e vendedora 24h",
            details: [
              '"Sim! Parede dupla em aço inox: mantém gelada por até 24h sem suar por fora na mochila."',
              '"Pronta entrega com envio rápido e nota fiscal!"',
              "Convence automaticamente os próximos 100 visitantes",
            ],
            highlightMetric: "Vendedor 24h no anúncio",
          },
          optionB: {
            id: "B",
            label: "Resposta B",
            title: "Seca e sem informação",
            details: ['"Mantém sim, pode comprar."', "Não diz quantas horas nem se transpira por fora", "Não cria confiança nos próximos visitantes"],
            highlightMetric: "Baixa conversão",
          },
          correctOption: "A",
          feedbackCorrect: "Excelente! Lembre que a resposta pública fica visível para todo mundo que abrir seu anúncio nos meses seguintes.",
          feedbackWrong: "Cada pergunta pública é um palco grátis para quebrar objeções e mostrar profissionalismo para dezenas de futuros clientes.",
        },
        {
          id: "m6-1-a4",
          type: "quiz",
          skillTag: "atendimento",
          question:
            "Um cliente abriu o chat pós-venda avisando que a tampa chegou com um pequeno trinco, mas ainda NÃO abriu reclamação formal na plataforma. O que fazer imediatamente?",
          options: [
            "Pedir que ele abra uma reclamação formal primeiro, para ficar registrado",
            "Explicar que a culpa foi da transportadora e orientar a procurar os Correios",
            "Pedir que ele devolva a garrafa inteira antes de qualquer solução",
            "Acolher, pedir uma foto rápida e já oferecer a tampa nova, a troca ou o reembolso, antes de virar reclamação formal",
          ],
          correctIndex: 3,
          feedbackCorrect:
            "Jogada que salva o termômetro! Resolvido rápido no chat, o caso não vira reclamação formal (que é o que pesa na reputação) e muitas vezes vira avaliação 5 estrelas!",
          feedbackWrong: "Jamais empurre o cliente para abrir reclamação formal: resolva com agilidade no chat para proteger o termômetro da conta.",
        },
      ],
    },
    {
      id: "lesson-6-2",
      code: "6.2",
      title: "Como Funciona o Termômetro da Conta",
      takeaway: "A avaliação convence o cliente; o termômetro convence o algoritmo. Cancelamento por falta de estoque é o erro que mais derruba a conta.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m6-2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Saúde da Conta",
          image: "/images/pill-reputacao.webp",
          headline: 'O "score de crédito" da sua loja no marketplace',
          paragraphs: [
            "Muita gente confunde as duas notas: as estrelinhas do produto convencem o COMPRADOR; já o Termômetro (saúde da conta) convence o ALGORITMO a mostrar ou esconder sua loja.",
            "Os 3 pilares que o termômetro vigia todo dia são: taxa de cancelamentos por culpa do vendedor, atrasos na postagem e percentual de reclamações/mediações.",
          ],
          callout: {
            type: "translate",
            body: "Termômetro / Reputação é o indicador oficial que mede seus atrasos, cancelamentos e reclamações: cair do verde para o amarelo derruba as vendas na hora.",
            glossaryTermId: "termometro-reputacao",
          },
        },
        {
          id: "m6-2-a2",
          type: "quiz",
          skillTag: "atendimento",
          question: "Entre as situações abaixo, qual costuma ter o peso MAIS severo para derrubar o termômetro de uma conta de marketplace?",
          options: [
            "Receber uma avaliação de 4 estrelas dizendo que a caixa era simples.",
            "Demorar 15 minutos para responder uma pergunta no pré-venda.",
            "Cancelar uma venda já paga porque o produto acabou na prateleira e você esqueceu de atualizar o estoque.",
            "Alterar o preço de um anúncio durante a madrugada.",
          ],
          correctIndex: 2,
          feedbackCorrect: "Acertou! Cancelar pedido por falta de estoque frustra o cliente no pior momento e tem um dos limites mais baixos nos marketplaces.",
          feedbackWrong:
            "Cancelamento por culpa do vendedor (furo de estoque) é veneno puro para o termômetro: mantenha sempre margem de segurança no estoque anunciado!",
        },
        {
          id: "m6-2-a3",
          type: "xray",
          skillTag: "gestao",
          scenarioType: "dashboard",
          prompt:
            "Raio-X do Painel de Saúde: sua conta está a um passo de cair do verde para o amarelo! Toque nos 3 indicadores vermelhos que exigem ação hoje.",
          headerTitle: "Painel de Reputação · Últimos 60 dias",
          headerSubtitle: "Encontre os 3 alertas críticos",
          requiredErrors: 3,
          zones: [
            {
              id: "t1",
              label: "Nota média dos produtos",
              value: "4,8 ★ (180 avaliações positivas)",
              isError: false,
              feedback: "Ótima nota dos clientes: não é o risco aqui.",
            },
            {
              id: "t2",
              label: "Cancelamentos por falta de estoque",
              value: "2,4%, acima do limite da cor verde",
              isError: true,
              feedback: "Alerta 1! Furo de estoque está estourando o teto: audite suas prateleiras hoje e pause itens no limite.",
            },
            {
              id: "t3",
              label: "Reclamações sem resposta",
              value: "3 reclamações abertas há mais de 36 horas",
              isError: true,
              feedback: "Alerta 2! Reclamação parada vira mediação automática e pesa pesado contra o vendedor. Responda em horas, não dias!",
            },
            {
              id: "t4",
              label: "Tempo médio de resposta pré-venda",
              value: "14 minutos (meta: abaixo de 1 hora)",
              isError: false,
              feedback: "Excelente velocidade no pré-venda!",
            },
            {
              id: "t5",
              label: "Atrasos de postagem (SLA)",
              value: "4,8% de pedidos postados depois do corte",
              isError: true,
              feedback: "Alerta 3! Atrasar quase 5% dos envios joga a conta no amarelo: antecipe os lotes de embalagem para a manhã.",
            },
          ],
          summaryCallout: {
            type: "warning",
            body: "Olhe o Painel de Saúde toda segunda-feira por 2 minutos. Corrigir um indicador em alerta antes de cair de cor é muito mais fácil do que recuperar uma conta amarela.",
          },
        },
        {
          id: "m6-2-a4",
          type: "order_steps",
          skillTag: "atendimento",
          prompt: "Chegou uma reclamação formal de defeito. Coloque em ordem o protocolo profissional de 5 etapas:",
          correctOrder: [
            "Responder rápido com calma e empatia (sem culpar o cliente)",
            "Entender o problema exato pedindo foto ou vídeo curto",
            "Oferecer solução clara e ágil (troca, peça nova ou reembolso)",
            "Concluir e encerrar a resolução formalmente na plataforma",
            "Corrigir a causa raiz (embalagem, anúncio ou lote) para não repetir",
          ],
          feedbackCorrect: "Protocolo completo! Resolver a ponta salva a venda; corrigir a causa raiz impede o mesmo prejuízo semana que vem.",
          feedbackWrong: "Primeiro acalme e entenda o caso → proponha solução → feche formalmente na plataforma → ataque a causa raiz nos bastidores.",
        },
      ],
    },
    {
      id: "lesson-6-3",
      code: "6.3",
      title: "Gestão de Crises Reais no Chat",
      takeaway: "Nunca discuta com cliente no calor da raiva: quem lê a resposta pública não julga o erro, julga como você resolveu.",
      xpReward: 50,
      estimatedMinutes: 5,
      kind: "lesson",
      activities: [
        {
          id: "m6-3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Sangue Frio",
          headline: "Você não responde só para o cliente bravo: responde para os próximos 500",
          paragraphs: [
            "Imprevistos acontecem até nas maiores lojas do mundo: transportadora atrasa, uma caixa amassa no caminho ou o cliente fica nervoso achando que caiu em golpe.",
            "A regra de ouro das crises é desarmar a emoção com empatia + ação concreta imediata. Briga de ego no chat nunca deu lucro para nenhum vendedor.",
          ],
          callout: {
            type: "takeaway",
            body: "Fórmula anti-crise em 3 partes: 1) Reconheça e peça desculpas sem desculpa esfarrapada · 2) Mostre a ação imediata · 3) Dê um prazo claro de acompanhamento.",
          },
        },
        {
          id: "m6-3-a2",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "marina",
          characterName: "Marina",
          characterRole: "Cliente ansiosa com atraso",
          contextBanner: "Chat Pós-Venda · Rastreio parado há 2 dias na transportadora",
          rounds: [
            {
              id: "6-3-m1",
              incomingMessage: "Meu pedido era pra chegar ontem e o rastreio travou na cidade vizinha! Se não resolverem vou abrir reclamação agora mesmo!",
              options: [
                {
                  id: "m1o1",
                  text: "A gente postou no prazo certinho, a culpa é da transportadora. Não podemos fazer nada, tem que esperar.",
                  isCorrect: false,
                  characterReaction: "Ótimo, então vou abrir reclamação pro marketplace resolver já que vocês não se importam!",
                  feedback: 'Mesmo quando o atraso é da transportadora, dizer "não posso fazer nada" empurra o cliente direto para a reclamação.',
                },
                {
                  id: "m1o3",
                  text: "Calma moça, só atrasou 1 dia, não precisa fazer escândalo por causa disso.",
                  isCorrect: false,
                  characterReaction: "Escândalo?! Vou tirar print dessa falta de educação e colocar na avaliação 1 estrela!",
                  feedback: "Minimizar a dor do cliente ou usar tom irônico transforma um atraso simples em crise pública grave.",
                },
                {
                  id: "m1o2",
                  text: "Oi Marina, entendo totalmente sua frustração! Acabei de abrir um chamado prioritário na transportadora pelo seu código e vou acompanhar pessoalmente até o entregador bater aí. Se não atualizar até amanhã às 14h, eu te chamo aqui para resolver na hora.",
                  isCorrect: true,
                  characterReaction: "Nossa, obrigada por verificar rápido e acompanhar! Vou aguardar até amanhã então, obrigada pela atenção!",
                  feedback: "Desarmou a crise na primeira mensagem! Proatividade + prazo exato de retorno seguram a reclamação e conquistam confiança.",
                },
              ],
            },
          ],
        },
        {
          id: "m6-3-a3",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "rafael",
          characterName: "Rafael",
          characterRole: "Cliente furioso nos comentários",
          contextBanner: 'Comentário público · Cliente chamando a loja de "golpista"',
          rounds: [
            {
              id: "6-3-r1",
              incomingMessage: "NÃO COMPREM! Loja GOLPISTA, comprei na terça e até sexta não chegou nada, quero meu dinheiro de volta!!",
              options: [
                {
                  id: "r1o1",
                  text: "Golpista é você que não leu o prazo de 5 dias úteis no anúncio! Vamos acionar nosso advogado por calúnia!",
                  isCorrect: false,
                  characterReaction: "Além de atrasar ainda ameaçam cliente! Olha o nível dessa loja!",
                  feedback: "Ameaçar cliente em público afasta qualquer comprador que ler os comentários depois.",
                },
                {
                  id: "r1o2",
                  text: "Olá Rafael! Sentimos muito pelo susto: pode ficar tranquilo que sua compra está 100% segura. Seu pedido já foi postado com NF-e e está em rota (previsão de entrega na segunda). Te enviamos o rastreio detalhado no privado e acompanharemos até você receber tudo certinho!",
                  isCorrect: true,
                  characterReaction:
                    "Recebi o link do rastreio no privado e vi que já está na minha cidade. Peço desculpas pelo nervosismo, obrigado pelo retorno rápido!",
                  feedback:
                    "Aula de gestão de crise! Resposta serena, factual e transparente neutraliza o ataque e mostra seriedade para todos os outros compradores.",
                },
                {
                  id: "r1o3",
                  text: "Vamos verificar.",
                  isCorrect: false,
                  characterReaction: "Verificar o quê? Já são 4 dias sem nada!",
                  feedback: "Resposta vaga em público parece descaso: quem lê o comentário acha que a loja some depois que vende.",
                },
              ],
            },
          ],
        },
        {
          id: "m6-3-a4",
          type: "visual_battle",
          skillTag: "atendimento",
          prompt: "A cliente Marta deu 1 estrela porque a caneca chegou trincada. Qual resposta pública converte futuros visitantes em compradores confiantes?",
          optionA: {
            id: "A",
            label: "Resposta A",
            title: "Defensiva e seca",
            details: [
              '"Saiu perfeita daqui, os Correios que jogaram a caixa."',
              '"Deveria ter chamado no chat antes de dar 1 estrela."',
              "Passa insegurança para quem está pensando em comprar",
            ],
            highlightMetric: "Assusta novos clientes",
          },
          optionB: {
            id: "B",
            label: "Resposta B",
            title: "Desculpa + solução + melhoria",
            details: [
              '"Oi Marta, sentimos muito! Já enviamos uma caneca nova hoje sem custo."',
              '"Também reforçamos nossa embalagem com proteção dupla."',
              "Prova que se algo der errado, a loja resolve de verdade",
            ],
            highlightMetric: "Gera confiança imediata",
          },
          correctOption: "B",
          feedbackCorrect:
            "Na mosca! Compradores experientes sabem que acidentes acontecem: o que decide a compra é ver que a loja resolve com respeito e agilidade.",
          feedbackWrong: "Transferir culpa e dar bronca na cliente em público faz novos compradores fecharem seu anúncio com medo de ficar na mão.",
        },
      ],
    },
    {
      id: "lesson-6-4",
      code: "6.4",
      title: "Reclamação como Consultoria Grátis",
      takeaway: "Toda reclamação repetida mostra exatamente onde você está perdendo margem: corrija a causa raiz uma vez e pare de pagar pelo mesmo erro.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m6-4-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Melhoria Contínua",
          headline: "Uma reclamação isolada é acidente; três iguais são alerta de processo",
          paragraphs: [
            'Em vez de só "apagar incêndio" devolvendo dinheiro toda semana, anote o motivo de cada reclamação ou devolução numa lista simples.',
            "Se 5 clientes reclamaram da mesma coisa no mês, corrigir a foto, a tabela de medidas ou a embalagem estanca o prejuízo para sempre.",
          ],
          callout: {
            type: "shortcut",
            body: "Reservar 20 minutos no fim do mês para listar os 3 maiores motivos de devolução costuma reduzir bem as trocas já no mês seguinte.",
          },
        },
        {
          id: "m6-4-a2",
          type: "quiz",
          skillTag: "anuncios",
          question:
            'Neste mês, 6 clientes devolveram sua camiseta básica dizendo que "a modelagem ficou pequena". Qual ação na raiz reduz drasticamente essas devoluções?',
          options: [
            "Colocar na galeria uma tabela de medidas em cm (peito e comprimento) e o aviso: modelagem justa, na dúvida peça 1 tamanho acima.",
            "Escrever no fim da descrição que não aceita troca por tamanho.",
            "Trocar por um tecido mais elástico e manter as fotos como estão.",
            "Oferecer cupom de 10% na próxima compra para quem não devolver.",
          ],
          correctIndex: 0,
          feedbackCorrect: "Solução definitiva! Em moda, foto clara com tabela de medidas em centímetros + dica de caimento derruba muito as devoluções.",
          feedbackWrong:
            "Recusar troca dentro dos 7 dias vai contra o CDC, e tecido ou cupom não resolvem a dúvida de tamanho. O antídoto real é transparência visual na tabela de medidas!",
        },
        {
          id: "m6-4-a3",
          type: "order_steps",
          skillTag: "gestao",
          prompt: "Coloque em ordem o ciclo mensal de auditoria de qualidade da sua operação:",
          correctOrder: [
            "Registrar todos os motivos de devoluções e reclamações do mês",
            "Agrupar e identificar os 3 problemas que mais se repetiram",
            "Corrigir a causa raiz (foto, tabela, embalagem ou fornecedor)",
            "Medir a queda da taxa de devolução no mês seguinte",
          ],
          feedbackCorrect: "Ciclo limpo de melhoria contínua! É assim que grandes operações mantêm nota 4,9★ mesmo vendendo milhares de pedidos.",
          feedbackWrong: "Sem registrar e agrupar, você só apaga incêndio: registre → agrupe os 3 maiores → corrija a raiz → meça a melhora.",
        },
        {
          id: "m6-4-a4",
          type: "quiz",
          skillTag: "atendimento",
          question: "Qual é o jeito mais eficaz e 100% dentro das regras dos marketplaces para conquistar muito mais avaliações 5 estrelas?",
          options: [
            "Oferecer um brinde no próximo pedido para quem deixar 5 estrelas",
            "Entregar no prazo, com embalagem caprichada e produto fiel às fotos, e mandar uma mensagem simpática lembrando de avaliar se gostou",
            "Pedir para amigos e parentes comprarem e avaliarem os produtos",
            "Mandar mensagem todo dia cobrando a avaliação até o cliente responder",
          ],
          correctIndex: 1,
          feedbackCorrect: "Perfeito! Experiência acima do esperado + lembrete gentil geram 5 estrelas reais sem nenhum risco de punição por manipulação.",
          feedbackWrong:
            "Trocar avaliação por brinde ou pedir para conhecidos avaliarem é manipulação e pode suspender a conta, e cobrar todo dia irrita o cliente. A fórmula segura é entrega impecável + convite leve.",
        },
      ],
    },
    {
      id: "boss-6",
      code: "Chefão",
      title: "O Último Dia do Mês",
      takeaway: "Você manteve a calma com a conta a 0,2% de cair de cor, reverteu a Marta e o Rafael e conquistou a medalha Reputação Blindada!",
      xpReward: 150,
      estimatedMinutes: 5,
      kind: "boss",
      bossConfig: {
        startReputationPct: 50,
        winReputationPct: 70,
        correctDeltaPct: 15,
        wrongDeltaPct: -15,
        medalId: "medal-reputacao-blindada",
        medalTitle: "Reputação Blindada",
      },
      activities: [
        {
          id: "m6-boss-a0",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Chefão do Módulo 6",
          headline: "Dia 30 do mês: termômetro por um fio!",
          paragraphs: [
            "Sua conta fecha a avaliação mensal hoje à meia-noite e está a 0,2% de cair do verde para o amarelo! Bem hoje chegaram a Marta com a caneca trincada, o Rafael reclamando de atraso e alertas no painel.",
            "Mantenha o sangue frio, resolva cada crise com profissionalismo e garanta a medalha Reputação Blindada!",
          ],
          callout: {
            type: "warning",
            title: "Pressão Real",
            body: "Nada de defensiva, nada de cancelar à toa e nada de ignorar alertas. Resolva rápido e proteja o verde!",
          },
        },
        {
          id: "m6-boss-a1",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "marta",
          characterName: "Marta",
          characterRole: "Cliente com caneca trincada",
          contextBanner: "Chat Urgente · Marta prestes a abrir mediação",
          rounds: [
            {
              id: "b6-m1",
              incomingMessage:
                "Esperei 12 dias pela caneca pra dar de presente amanhã e ela chegou com a alça TRINCADA! Que decepção, vou abrir mediação agora!",
              options: [
                {
                  id: "b6mo1",
                  text: "Marta, o prazo de 12 dias foi dos Correios e embalagens quebram às vezes. Envia de volta pelos Correios que em 15 dias analisamos.",
                  isCorrect: false,
                  characterReaction: "Ainda vou ter que perder meu tempo indo nos Correios por um caco de cerâmica?! Mediação aberta!",
                  feedback: "Burocracia com produto quebrado de baixo custo gera mediação garantida e 1 estrela eterna.",
                },
                {
                  id: "b6mo3",
                  text: "Tem certeza que não foi você quem derrubou na hora de abrir a caixa?",
                  isCorrect: false,
                  characterReaction: "Absurdo me acusar disso! Nunca mais compro e vou denunciar a loja!",
                  feedback: "Acusar o cliente sem prova incendeia a crise e garante derrota na mediação.",
                },
                {
                  id: "b6mo2",
                  text: "Oi Marta, que chato isso acontecer justo num presente: sinto muito mesmo! Não precisa nem se dar o trabalho de devolver a trincada: me manda 1 foto rápida aqui que já te devolvo o valor agora ou despacho uma nova reforçada hoje, como você preferir!",
                  isCorrect: true,
                  characterReaction:
                    "Uau, que atendimento incrível! Pode reembolsar pra eu comprar algo hoje pro aniversário, e semana que vem peço outra caneca pra mim: vou até dar 5 estrelas pelo cuidado!",
                  feedback:
                    "Mestre em retenção! Dispensar o frete reverso de um caco quebrado economiza dinheiro do frete de volta, evita mediação e transforma raiva em fã!",
                },
              ],
            },
          ],
        },
        {
          id: "m6-boss-a2",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "rafael",
          characterName: "Rafael",
          characterRole: "Cliente cobrando pedido em atraso",
          contextBanner: "Chat Urgente · Segundo atendimento do dia 30",
          rounds: [
            {
              id: "b6-r1",
              incomingMessage: "Cadê meu fone?! O prazo venceu ontem e não recebi nada. Se não responderem em 10 minutos vou negativar tudo!",
              options: [
                {
                  id: "b6ro1",
                  text: "Oi Rafael! Já verifiquei agora: seu pacote está na unidade da sua cidade saindo para entrega hoje. Abri prioridade na transportadora, vou te atualizar ainda hoje e deixei um cupom de 10% para sua próxima compra pelo transtorno.",
                  isCorrect: true,
                  characterReaction: 'Show, obrigado por olhar na hora! Acabou de atualizar "saiu para entrega" aqui mesmo!',
                  feedback: "Rápido, objetivo e proativo: você segurou a reclamação e fechou o cliente sorrindo.",
                },
                {
                  id: "b6ro2",
                  text: "Acompanha pelo link que o aplicativo mandou, eu vejo a mesma coisa que você.",
                  isCorrect: false,
                  characterReaction: "Se é pra não ajudar em nada, abro reclamação já!",
                  feedback: "Resposta fria valida a frustração do cliente e dispara a reclamação.",
                },
                {
                  id: "b6ro3",
                  text: "Vou cancelar sua compra agora mesmo pra acabar com essa conversa.",
                  isCorrect: false,
                  characterReaction: "Você cancelou com o produto já na minha cidade?! Que loucura!",
                  feedback: "Cancelar um pedido já em trânsito gera prejuízo do produto + queda na reputação.",
                },
              ],
            },
          ],
        },
        {
          id: "m6-boss-a3",
          type: "visual_battle",
          skillTag: "atendimento",
          prompt: "Restou uma avaliação antiga de 1 estrela de um cliente que não respondeu no chat. Como responder publicamente?",
          optionA: {
            id: "A",
            label: "Resposta Pública A",
            title: "Serena, prestativa e de porta aberta",
            details: [
              '"Sentimos muito pela experiência! Tentamos contato no chat para resolver."',
              '"Nossa equipe segue à disposição no privado para troca ou reembolso imediato."',
              "Mostra maturidade para todo novo visitante",
            ],
            highlightMetric: "Transmite segurança",
          },
          optionB: {
            id: "B",
            label: "Resposta Pública B",
            title: "Rebatendo o cliente em público",
            details: [
              '"Cliente mal-educado que deu 1 estrela sem nem responder a gente."',
              '"Nosso produto é ótimo, leia os outros comentários."',
              "Assusta quem está prestes a clicar em comprar",
            ],
            highlightMetric: "Derruba a conversão",
          },
          correctOption: "A",
          feedbackCorrect: "Classe total! Quem lê avaliações negativas olha como a loja se comporta quando algo sai errado.",
          feedbackWrong: "Atacar o cliente no espaço público faz a loja parecer amadora e sem suporte pós-venda.",
        },
        {
          id: "m6-boss-a4",
          type: "xray",
          skillTag: "gestao",
          scenarioType: "dashboard",
          prompt: "Faltam 2 horas para fechar o mês! Faça o Raio-X final do painel e toque nos 3 pontos que ainda ameaçam seu termômetro:",
          headerTitle: "Fechamento de Saúde · 22h do Dia 30",
          headerSubtitle: "Toque nos 3 riscos finais para blindar o verde",
          requiredErrors: 3,
          zones: [
            {
              id: "b6z1",
              label: "Anúncio de Garrafa Verde",
              value: 'Mostra "3 em estoque", mas prateleira física está ZERADA',
              isError: true,
              feedback: "Risco 1! Pausar agora evita venda sem estoque de madrugada e cancelamento amanhã.",
            },
            {
              id: "b6z2",
              label: "Chat com a Marta e o Rafael",
              value: "Ambos resolvidos sem abertura de mediação",
              isError: false,
              feedback: "Missão cumprida aqui: esses dois já estão resolvidos!",
            },
            {
              id: "b6z3",
              label: "Lote de Canecas de Cerâmica",
              value: "3 quebras na mesma semana usando só 1 volta de papel fino",
              isError: true,
              feedback: "Risco 2! Trocar o padrão para proteção dupla amanhã cedo corta o vazamento na raiz.",
            },
            {
              id: "b6z4",
              label: "Perguntas pré-venda",
              value: "4 perguntas esperando resposta há 5 horas",
              isError: true,
              feedback: "Risco 3! Responder antes de dormir evita perder vendas quentes e melhora o tempo de resposta da conta.",
            },
            {
              id: "b6z5",
              label: "Envios do dia",
              value: "100% coletados no prazo com romaneio assinado",
              isError: false,
              feedback: "Expedição impecável no verde!",
            },
          ],
          summaryCallout: {
            type: "takeaway",
            title: "Módulo 6 Concluído!",
            body: "Você conquistou a medalha Reputação Blindada! Agora vamos dominar devoluções dentro da lei (CDC) e transformar compradores em fãs recorrentes no Módulo 7.",
          },
        },
      ],
    },
  ],
};
