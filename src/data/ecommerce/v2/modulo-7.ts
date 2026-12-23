/**
 * MÓDULO 7 · DEVOLUÇÕES, CDC E FIDELIZAÇÃO (Beta 2.0 · Sprint 3B)
 * Versão do phase3.ts do spec com as correções de docs/revisao-phase34.md.
 * Quem converte para o motor é src/data/ecommerce/modulo-7.ts (ids antigos mantidos).
 * No spec, toda a Fase 3 é Pro (fica para a Sprint 4).
 * Valores de taxas são EXEMPLOS didáticos.
 */
import type { V2Module } from "@/lib/content/v2";

export const MODULE_7: V2Module = {
  id: "m7",
  phaseId: "phase-3",
  order: 7,
  title: "Módulo 7 · Devoluções, CDC e Fidelização",
  subtitle: "Logística reversa sem sangrar o caixa, unboxing memorável e recompra (LTV)",
  access: "pro",
  lessons: [
    {
      id: "lesson-7-1",
      code: "7.1",
      title: "CDC na Prática: Arrependimento e Troca",
      takeaway: "Pelo CDC, o comprador online tem 7 dias corridos após receber para desistir sem custo: conhecer a regra evita multas e golpes.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m7-1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Lei sem Medo",
          headline: "Conhecer o CDC protege o cliente: e protege você também",
          paragraphs: [
            "Muita gente tem medo do Código de Defesa do Consumidor, mas as duas regras centrais do e-commerce são simples: 7 dias corridos após o recebimento para Direito de Arrependimento (compras fora da loja física) e garantia legal por defeito (30 dias não duráveis / 90 dias duráveis).",
            "O segredo profissional é tratar devoluções legítimas com leveza e documentar cada retorno para se proteger contra abusos.",
          ],
          visualCard: {
            kind: "comparison",
            title: "Os dois prazos que todo vendedor precisa saber",
            items: [
              {
                title: "Arrependimento (Art. 49)",
                subtitle: "7 dias corridos a partir da entrega, mesmo sem defeito.",
                highlight: "Sem custo pro cliente",
              },
              {
                title: "Garantia legal por defeito",
                subtitle: "30 dias (não duráveis) ou 90 dias (produtos duráveis).",
                highlight: "Reparo, troca ou estorno",
              },
            ],
          },
          callout: {
            type: "translate",
            body: "Logística Reversa é o caminho de volta do produto devolvido até sua loja: prevista no CDC e administrada de forma padronizada nos canais.",
            glossaryTermId: "logistica-reversa-cdc",
          },
        },
        {
          id: "m7-1-a2",
          type: "quiz",
          skillTag: "logistica",
          question:
            "Um cliente recebeu uma luminária há 5 dias, abriu a caixa para ver como ficava na sala e desistiu da compra sem defeito. Pela lei brasileira (Art. 49 do CDC), quem arca com o custo do frete de devolução?",
          options: [
            "O cliente, porque o produto não tem defeito de fabricação.",
            "O valor do frete é obrigatoriamente dividido 50% para cada lado.",
            "A loja (vendedor/canal), pois no direito de arrependimento em até 7 dias o consumidor não pode ter ônus financeiro.",
            "Ninguém: a loja pode recusar a devolução porque a embalagem externa foi aberta.",
          ],
          correctIndex: 2,
          feedbackCorrect:
            "Correto! No direito de arrependimento dentro de 7 dias corridos, a devolução é sem custo para o consumidor: por isso prevemos uma pequena margem de devolução no preço.",
          feedbackWrong:
            "Pelo Art. 49 do CDC, dentro de 7 dias após o recebimento o cliente pode desistir sem custo de frete reverso e receber o valor integral de volta.",
        },
        {
          id: "m7-1-a3",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "juliana",
          characterName: "Juliana",
          characterRole: "Cliente no 6º dia após a entrega",
          contextBanner: "Pedido de devolução por arrependimento dentro do prazo legal",
          rounds: [
            {
              id: "7-1-j1",
              incomingMessage: "Oi! Recebi o tapete há 6 dias, ele é lindo mas acabou não combinando com a cor do meu sofá. Posso devolver?",
              options: [
                {
                  id: "j1o2",
                  text: "Oi Juliana, claro que pode! Você está dentro dos 7 dias. Basta iniciar a devolução pelo pedido no app que a etiqueta grátis já sai na hora: só pedimos a gentileza de mandar na embalagem original sem uso. Se quiser ver outra cor nossa, me avisa!",
                  isCorrect: true,
                  characterReaction: "Que atendimento educado e sem burocracia! Vou devolver esse e já vou olhar a cor bege na loja de vocês!",
                  feedback:
                    "Perfeito! Devolução sem atrito cumpre a lei, protege a reputação e ainda abre porta para a cliente trocar por outra cor da sua loja!",
                },
                {
                  id: "j1o1",
                  text: "Infelizmente não aceitamos devolução por cor, só por defeito de fábrica.",
                  isCorrect: false,
                  characterReaction: "Mas pela lei tenho 7 dias para compras online! Vou abrir reclamação no site e no Procon!",
                  feedback: "Recusar arrependimento dentro de 7 dias viola o CDC e gera perda imediata na mediação.",
                },
                {
                  id: "j1o3",
                  text: "Pode devolver sim, mas vou descontar R$ 35 do frete de ida e volta do seu reembolso.",
                  isCorrect: false,
                  characterReaction: "Descontar R$ 35?! Isso é ilegal no prazo de 7 dias!",
                  feedback: "No arrependimento em 7 dias o reembolso deve ser integral, incluindo o frete pago na compra.",
                },
              ],
            },
          ],
        },
        {
          id: "m7-1-a4",
          type: "quiz",
          skillTag: "logistica",
          question:
            "Você recebeu um pacote devolvido, filmou a abertura e constatou que o cliente devolveu um item usado, riscado e faltando o carregador original. Qual é a conduta certa?",
          options: [
            "Recusar a devolução no chat e só reembolsar depois que o cliente explicar o que houve",
            "Liberar o reembolso total na hora para não arriscar a reputação",
            "Revender o item como novo e liberar o reembolso normalmente",
            "Filmar a abertura mostrando o estado real e a etiqueta, e abrir contestação com as provas na plataforma antes do estorno automático",
          ],
          correctIndex: 3,
          feedbackCorrect:
            "Blindagem real! Filmar a abertura de toda devolução (mostrando a etiqueta fechada antes de cortar a fita) é a prova que vence contestações de mau uso ou troca mal-intencionada.",
          feedbackWrong:
            "O CDC protege o consumidor de boa-fé, mas não cobre devolução de item danificado por mau uso ou incompleto: documente em vídeo e conteste no canal!",
        },
      ],
    },
    {
      id: "lesson-7-2",
      code: "7.2",
      title: "Logística Reversa sem Sangrar o Caixa",
      takeaway: "Devolução faz parte do jogo: filme a abertura, faça triagem rápida para revender o que voltou intacto e preveja a taxa média no seu preço.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m7-2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Processo Reverso",
          headline: "Devolução sem processo vira cemitério de caixa no canto da sala",
          paragraphs: [
            "Muita loja vai empilhando caixas devolvidas num canto sem conferir: perdendo o prazo de contestação da plataforma e deixando produtos perfeitos parados sem voltar pro estoque.",
            "Com um processo de 5 minutos na mesa de triagem, você recupera boa parte do valor das devoluções colocando itens intactos de volta à venda no mesmo dia.",
          ],
          callout: {
            type: "shortcut",
            body: "Grave um vídeo contínuo de 20 segundos ao abrir cada pacote devolvido, começando pela etiqueta fechada. Se vier tijolo, item errado ou quebrado, sua prova está pronta na hora.",
          },
        },
        {
          id: "m7-2-a2",
          type: "order_steps",
          skillTag: "logistica",
          prompt: "Ordene o processo profissional de logística reversa da sua loja:",
          correctOrder: [
            "Autorizar a devolução dentro das regras sem atrito",
            "Receber o pacote e filmar a abertura desde a etiqueta fechada",
            "Conferir estado do produto, lacres e todos os acessórios",
            "Concluir troca, reembolso ou contestação documentada",
            "Destinar a peça (volta pro estoque, reembalagem ou outlet) e registrar o motivo",
          ],
          feedbackCorrect: "Processo redondo! Assim nenhuma peça perfeita fica esquecida no canto e nenhum abuso passa sem prova.",
          feedbackWrong:
            "Lembre da ordem de proteção: autorizar → filmar abertura → conferir tudo → finalizar financeiro/contestação → dar destino ao produto e anotar motivo.",
        },
        {
          id: "m7-2-a3",
          type: "xray",
          skillTag: "logistica",
          scenarioType: "shipping",
          prompt:
            "Raio-X da Mesa de Triagem: voltou um fone Bluetooth devolvido e você tem pouco tempo para conferir antes do estorno automático do canal. Toque nos 3 pontos críticos de checagem que revelam problema!",
          headerTitle: "Triagem de Devolução · Fone Bluetooth Pro",
          headerSubtitle: "Toque nos 3 problemas encontrados na conferência",
          requiredErrors: 3,
          zones: [
            {
              id: "r72-1",
              label: "Filmagem da abertura",
              value: "Vídeo contínuo gravado mostrando etiqueta e lacre antes de abrir",
              isError: false,
              feedback: "Ótimo! Sua prova já está garantida.",
            },
            {
              id: "r72-2",
              label: "Número de série do aparelho",
              value: "Série na caixa é diferente do número gravado no fone devolvido",
              isError: true,
              feedback: "Problema 1! Possível troca por aparelho antigo/quebrado: abra contestação com foto dos dois números de série.",
            },
            {
              id: "r72-3",
              label: "Acessórios originais",
              value: "Faltam o cabo USB-C e as 2 borrachinhas reservas",
              isError: true,
              feedback: "Problema 2! Retorno incompleto impede revender como novo e precisa ser registrado no protocolo.",
            },
            {
              id: "r72-4",
              label: "Manual em português",
              value: "Presente e sem rasgos dentro da caixa",
              isError: false,
              feedback: "Manual está certinho: sem problema aqui.",
            },
            {
              id: "r72-5",
              label: "Teste funcional rápido",
              value: "Lado direito não liga nem carrega (sinal de queda forte)",
              isError: true,
              feedback: "Problema 3! Testar o funcionamento antes de voltar pro estoque evita mandar peça defeituosa para o próximo cliente!",
            },
          ],
          summaryCallout: {
            type: "warning",
            body: "Nunca devolva um item retornado direto pra prateleira sem testar e conferir acessórios: vender produto devolvido com defeito gera 2 prejuízos seguidos.",
          },
        },
        {
          id: "m7-2-a4",
          type: "quiz",
          skillTag: "precificacao",
          question:
            "Em 100 vendas de R$ 100 (R$ 10.000 faturados no mês), 6 clientes devolveram o pedido e cada devolução gerou R$ 25 de custo médio (frete reverso + reembalagem). Qual foi o custo total e quantos % do faturamento isso representa?",
          options: [
            "R$ 150 no mês (1,5% do faturamento)",
            "R$ 60 no mês (0,6% do faturamento)",
            "R$ 600 no mês (6% do faturamento)",
            "R$ 250 no mês (2,5% do faturamento)",
          ],
          correctIndex: 0,
          feedbackCorrect:
            "Conta limpa! 6 × R$ 25 = R$ 150, que equivale a 1,5% de R$ 10.000. Prever 1% a 2% na margem tira o susto das devoluções do seu mês!",
          feedbackWrong: "Multiplique 6 devoluções × R$ 25 = R$ 150. Dividindo R$ 150 por R$ 10.000, temos exatamente 1,5% do faturamento.",
        },
      ],
    },
    {
      id: "lesson-7-3",
      code: "7.3",
      title: "Unboxing que Gera 5★ e Recompra",
      takeaway:
        "O único momento em que 100% dos seus clientes olham para a sua marca é ao abrir a caixa: um cartão de cuidado + cupom sustentável multiplicam recompra.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m7-3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Experiência na Caixa",
          headline: "Nem todo e-mail é aberto; a sua caixa, sempre",
          paragraphs: [
            "Você não precisa gastar R$ 15 numa caixa luxuosa para encantar: embalagem limpa e bem protegida + um cartãozinho simpático de R$ 0,25 agradecendo pela compra já colocam sua loja acima da maioria dos concorrentes.",
            "Além de puxar avaliações 5 estrelas, um bom cartão lembra o cliente de falar com você no chat se precisar de ajuda (evitando reclamação precipitada) e convida para conhecer o resto da loja.",
          ],
          callout: {
            type: "warning",
            body: 'Atenção às regras do canal: em pedidos de marketplace, nunca coloque panfleto tentando desviar o cliente para comprar "mais barato fora da plataforma" (isso viola políticas e pode gerar punição). Foque em agradecimento, suporte e sua marca!',
          },
        },
        {
          id: "m7-3-a2",
          type: "visual_battle",
          skillTag: "atendimento",
          prompt: "Duas lojas vendem a mesma garrafa térmica pelo mesmo preço. Qual unboxing faz o cliente avaliar 5 estrelas e lembrar da marca depois?",
          optionA: {
            id: "A",
            label: "Unboxing A",
            title: "Protegida + Cartão de cuidado + Cupom",
            details: [
              "Papel kraft limpo protegendo a garrafa sem folga",
              "Cartão simpático com dica de conservação e canal de suporte",
              "Custo extra de menos de R$ 0,50 por pedido",
            ],
            highlightMetric: "Mais 5★ e recompra",
          },
          optionB: {
            id: "B",
            label: "Unboxing B",
            title: "Caixa reaproveitada amassada e vazia",
            details: [
              "Produto jogado solto em caixa velha de supermercado",
              "Nenhuma mensagem nem instrução de cuidado",
              "Cliente nem lembra o nome da loja onde comprou",
            ],
            highlightMetric: "Esquecida em 1 minuto",
          },
          correctOption: "A",
          feedbackCorrect:
            "Custo de centavos, impacto gigante! Quem recebe cuidado visível sente vontade de elogiar na avaliação e volta para comprar de novo.",
          feedbackWrong: "Caixa velha e sem cuidado derruba a percepção de valor até de um produto caro. Caprichar custa centavos e retorna em 5 estrelas.",
        },
        {
          id: "m7-3-a3",
          type: "quiz",
          skillTag: "atendimento",
          question:
            "Você quer colocar um cartão de agradecimento dentro das caixas enviadas pelo marketplace. Qual conteúdo é 100% seguro, inteligente e dentro das boas práticas?",
          options: [
            "Da próxima vez, chame no nosso WhatsApp que fazemos 20% mais barato fora do site!",
            "Agradecimento pelo pedido, dicas rápidas de uso e conservação e um recado: precisou de ajuda? Fale com a gente pelo chat do pedido!",
            "Um QR Code para seguir a loja no Instagram e comprar por lá com desconto",
            "Nada além da nota fiscal: cartão dentro da caixa é proibido nos marketplaces",
          ],
          correctIndex: 1,
          feedbackCorrect:
            "Perfeito! Agradecimento + dica de uso + convite pro chat reduzem dúvidas/devoluções, blindam contra reclamações formais e respeitam integralmente as regras do canal.",
          feedbackWrong:
            "Chamar o cliente para comprar fora do marketplace (WhatsApp ou Instagram com desconto) fere as políticas dos canais. Cartão de agradecimento é permitido: encante dentro das regras!",
        },
        {
          id: "m7-3-a4",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "A cliente Ana já comprou com você e voltou para uma recompra (zero gasto com Ads!). O produto normal custa R$ 89,90 (custo R$ 38 + caixa/cartão R$ 4 + taxa fixa R$ 6; comissão 16%, imposto 6%). Defina no slider o preço COM CUPOM DE RECOMPRA abaixo de R$ 84,90 mantendo pelo menos 15% de margem líquida!",
          productLabel: "Kit Café Especial (Preço c/ Cupom p/ Ana)",
          productCost: 38,
          commissionPct: 16,
          fixedFee: 6,
          taxPct: 6,
          packagingAndShipping: 4,
          minPrice: 60,
          maxPrice: 95,
          step: 1,
          initialPrice: 70,
          targetMarginMinPct: 15,
          maxCompetitorPrice: 84.9,
          disclaimerNote: "Na recompra você economiza o custo de anúncio: parte dessa folga financia um cupom lucrativo!",
          feedbackSuccess:
            "Conta redonda! Um preço final entre R$ 77 e R$ 84 (cupom de ~6% a 14% off sobre R$ 89,90) agrada a Ana e ainda deixa 15% a 21% limpos no bolso!",
          feedbackTooLow: "Cupom exagerado! Abaixo de R$ 77 (desconto demais) sua margem cai abaixo de 15%. Suba o preço final com cupom!",
          feedbackTooHigh: "Acima de R$ 84,90 o desconto ficou pequeno demais para incentivar a recompra (menos de 6%). Ajuste entre R$ 77 e R$ 84!",
          productArt: "mug",
        },
      ],
    },
    {
      id: "lesson-7-4",
      code: "7.4",
      title: "LTV: O Lucro Mora no Cliente que Volta",
      takeaway: "Cliente novo custa anúncio e disputa de preço; cliente que volta confia em você e multiplica o lucro ao longo do tempo (LTV).",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m7-4-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Fidelização (LTV)",
          image: "/images/pill-recompra.webp",
          headline: "Conquistar cliente novo custa caro: vender de novo dá lucro gordo",
          paragraphs: [
            "Muitos vendedores vivem na esteira rolante: pagam caro em anúncios para conquistar um cliente, vendem uma única vez e nunca mais falam com ele.",
            "Lojas inteligentes acompanham o LTV (Valor do Cliente no Tempo): quanto um cliente satisfeito deixa de lucro quando volta a comprar reposições ou itens complementares durante 1 ou 2 anos.",
          ],
          callout: {
            type: "translate",
            body: "LTV (Lifetime Value) é a soma de todo o lucro que um mesmo cliente gera para sua loja ao longo de todas as compras que faz com você.",
            glossaryTermId: "ltv",
          },
        },
        {
          id: "m7-4-a2",
          type: "quiz",
          skillTag: "gestao",
          question:
            "A cliente Ana compra produtos na sua loja a cada 4 meses, deixando R$ 15 de lucro líquido em cada pedido. Qual é o LTV (lucro acumulado) dela em 2 anos?",
          options: ["R$ 30", "R$ 60", "R$ 90", "R$ 180"],
          correctIndex: 2,
          feedbackCorrect:
            "Na mosca! Em 24 meses, comprando a cada 4 meses, são 6 compras × R$ 15 = R$ 90 de lucro sem pagar anúncio de novo. Vale ou não vale cuidar bem da Ana?",
          feedbackWrong: "Divida 24 meses por 4 meses = 6 compras em 2 anos. Multiplicando por R$ 15 de lucro por pedido → R$ 90 de LTV!",
        },
        {
          id: "m7-4-a3",
          type: "order_steps",
          skillTag: "atendimento",
          prompt: "Ordene a jornada de pós-venda que transforma uma 1ª compra comum em cliente recorrente:",
          correctOrder: [
            "Avisar que o pedido foi separado e enviado com carinho",
            "Entregar bem embalado com cartão de cuidado e instruções",
            "Confirmar se chegou tudo certinho e se precisa de ajuda",
            "Convidar gentilmente para avaliar a experiência",
            "Apresentar reposição ou item complementar no momento certo",
          ],
          feedbackCorrect: "Jornada completa e humana! Sem ser chato nem spam, você mantém sua marca viva na cabeça do cliente.",
          feedbackWrong:
            "Pense na ordem natural do cuidado: avisar envio → entregar bem → checar se chegou ok → convidar a avaliar → ofertar complemento/reposição depois.",
        },
        {
          id: "m7-4-a4",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "marta",
          characterName: "Marta",
          characterRole: "Cliente feliz pós-entrega",
          contextBanner: "Pós-venda · Marta adorou a caneca e mandou elogio",
          rounds: [
            {
              id: "7-4-m1",
              incomingMessage: "Oi! A caneca nova chegou impecável e super bem embalada! Amei demais o cuidado de vocês!",
              options: [
                {
                  id: "m74o1",
                  text: "Ok, obrigado.",
                  isCorrect: false,
                  characterReaction: "Ah… de nada então.",
                  feedback:
                    "A conversa morre ali e você perde a chance de uma avaliação 5★ e de uma recompra. Responder seco desperdiça o melhor momento emocional do cliente.",
                },
                {
                  id: "m74o3",
                  text: "COMPRE AGORA 5 ITENS EM PROMOÇÃO HOJE!! Clique aqui, aqui e aqui!!",
                  isCorrect: false,
                  characterReaction: "Nossa, que spam chato... só queria agradecer...",
                  feedback: "Panfletagem agressiva quebra o encanto construído no unboxing. Sugira complementos de forma leve e útil.",
                },
                {
                  id: "m74o2",
                  text: "Que alegria ler isso, Marta! Muito obrigado pelo carinho! Se puder deixar sua avaliação lá no pedido, ajuda demais nossa loja. E quando quiser montar o conjunto, chegaram os descansos de copo da mesma linha na nossa vitrine!",
                  isCorrect: true,
                  characterReaction: "Acabei de dar 5 estrelas com foto! Já vou olhar os descansos de copo pra pedir junto no próximo mês!",
                  feedback: "Mestre em LTV! Agradeceu com calor humano, pediu avaliação no pico de alegria e plantou a próxima compra sem pressão.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "boss-7",
      code: "Chefão",
      title: "Operação Cliente Fiel",
      takeaway: "Você conduziu uma devolução dentro do CDC, organizou a triagem, definiu um cupom lucrativo e transformou um problema em recompra!",
      xpReward: 150,
      estimatedMinutes: 5,
      kind: "boss",
      bossConfig: {
        startReputationPct: 50,
        winReputationPct: 70,
        correctDeltaPct: 15,
        wrongDeltaPct: -15,
        medalId: "medal-cliente-fiel",
        medalTitle: "Cliente Fiel",
      },
      activities: [
        {
          id: "m7-boss-a0",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Chefão do Módulo 7",
          headline: "Da devolução à recompra fiel!",
          paragraphs: [
            "Uma cliente recebeu um kit com defeito em uma peça. Como você conduz o CDC, a triagem na bancada e o cupom de recompra define se você perde essa cliente para sempre ou ganha uma compradora de R$ 150+ de LTV.",
            "Alcance 70%+ na barra para conquistar a medalha Cliente Fiel!",
          ],
          callout: {
            type: "shortcut",
            title: "Visão de LTV",
            body: "Um problema bem resolvido fideliza mais do que uma compra comum sem nenhum contato.",
          },
        },
        {
          id: "m7-boss-a1",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "marina",
          characterName: "Marina",
          characterRole: "Cliente com 1 tampa rachada no kit",
          contextBanner: "Dia 4 após a entrega · Garantia e CDC",
          rounds: [
            {
              id: "b7-c1",
              incomingMessage:
                "Oi! Comprei o kit de 3 potes e 1 tampa veio com uma rachadura na borda. Preciso embalar tudo e ir nos Correios devolver o kit inteiro?",
              options: [
                {
                  id: "b7o1",
                  text: "Sim, só resolvemos se você devolver tudo em até 48h pagando o envio.",
                  isCorrect: false,
                  characterReaction: "Pagar envio por defeito de vocês?! Nunca mais compro!",
                  feedback: "Cobrar envio por defeito viola o CDC e gera reclamação imediata.",
                },
                {
                  id: "b7o2",
                  text: "Oi Marina, sinto muito por essa tampa! Como é apenas 1 tampa, me manda uma foto rápida aqui que já te envio uma tampa nova reforçada sem custo (ou, se preferir devolver o kit completo sem custo pelo CDC, também te apoio na hora). O que fica melhor pra você?",
                  isCorrect: true,
                  characterReaction: "Nossa, se puder mandar só a tampa nova me poupa um tempão! Vou mandar a foto agora, obrigada mesmo!",
                  feedback:
                    "Solução inteligente! Respeita 100% o direito de devolução dela, mas oferece um caminho muito mais leve: economiza o frete do kit inteiro e encanta a cliente!",
                },
                {
                  id: "b7o3",
                  text: "Usa assim mesmo, um rachadinho na borda não atrapalha nada.",
                  isCorrect: false,
                  characterReaction: "Comprei produto novo hermético, não rachado! Reclamação aberta!",
                  feedback: "Minimizar defeito real quebra totalmente a confiança na loja.",
                },
              ],
            },
          ],
        },
        {
          id: "m7-boss-a2",
          type: "order_steps",
          skillTag: "logistica",
          prompt: "Em outra devolução no mesmo dia, o pacote voltou completo pra loja. Ordene os passos da conferência:",
          correctOrder: [
            "Filmar a abertura do pacote desde a etiqueta fechada",
            "Conferir estado físico, funcionamento e acessórios",
            "Registrar o motivo da devolução na planilha de qualidade",
            "Reembalar com proteção nova e retornar ao estoque disponível",
          ],
          feedbackCorrect: "Triagem rápida que transforma caixa parada em estoque vendável de novo no mesmo dia!",
          feedbackWrong: "Sempre comece filmando fechado → confira tudo → anote o motivo → reembale e volte ao estoque.",
        },
        {
          id: "m7-boss-a3",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "A Marina adorou a solução e quer comprar agora um Kit de 2 Canecas (preço normal R$ 89,90; custo R$ 32 + caixa reforçada dupla R$ 6 + taxa fixa R$ 6; comissão 16%, imposto 6%). Defina no slider o preço final com cupom de fidelidade (até R$ 81,00 = pelo menos 10% off) mantendo 18%+ de margem!",
          productLabel: "Kit 2 Canecas (Preço c/ Cupom Fidelidade)",
          productCost: 32,
          commissionPct: 16,
          fixedFee: 6,
          taxPct: 6,
          packagingAndShipping: 6,
          minPrice: 55,
          maxPrice: 95,
          step: 1,
          initialPrice: 68,
          targetMarginMinPct: 18,
          maxCompetitorPrice: 81,
          disclaimerNote: "Desconto inteligente fideliza sem nunca transformar a recompra em prejuízo.",
          feedbackSuccess:
            "Na medida certa! Entre R$ 74 e R$ 81 você entrega de 10% a 18% de desconto para a Marina e ainda coloca 18% a 24% de lucro líquido no bolso!",
          feedbackTooLow: "Abaixo de R$ 74 o cupom comeu demais da margem (ficou abaixo de 18%). Suba o slider!",
          feedbackTooHigh: "Acima de R$ 81 o desconto ficou menor que 10%. Traga entre R$ 74 e R$ 81 para um cupom atrativo e lucrativo!",
          productArt: "mug",
        },
        {
          id: "m7-boss-a4",
          type: "visual_battle",
          skillTag: "atendimento",
          prompt: "Qual estratégia de pós-venda constrói o maior LTV ao longo de 1 ano?",
          optionA: {
            id: "A",
            label: "Pós-venda A",
            title: "Zero contato + cupom desesperado de 40%",
            details: [
              "Entrega seca sem nenhum cuidado no unboxing",
              "Só lembra do cliente queimando margem com 40% off",
              "Cada recompra gera prejuízo no caixa",
            ],
            highlightMetric: "Fidelidade fraca e prejuízo",
          },
          optionB: {
            id: "B",
            label: "Pós-venda B",
            title: "Cuidado na caixa + acompanhamento leve",
            details: [
              "Cartão de cuidado + guia rápido dentro do pacote",
              "Suporte rápido no chat antes de virar reclamação",
              "Cupom sustentável no azul para itens complementares",
            ],
            highlightMetric: "Recompra orgânica alta",
          },
          correctOption: "B",
          feedbackCorrect: "Medalha Cliente Fiel conquistada! Cuidado real + margem protegida são a receita do LTV duradouro.",
          feedbackWrong: "Queimar 40% de margem não cria fidelidade: cria caçador de prejuízo. Encante na experiência e dê cupons dentro da conta!",
        },
      ],
    },
  ],
};
