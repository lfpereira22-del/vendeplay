/**
 * MÓDULO 8 · ADS, CURVA ABC, LIVE E BLACK FRIDAY (Beta 2.0 · Sprint 3B)
 * Versão do phase4.ts do spec com as correções de docs/revisao-phase34.md.
 * Quem converte para o motor é src/data/ecommerce/modulo-8.ts (ids antigos mantidos).
 * No spec, toda a Fase 4 é Pro (fica para a Sprint 4).
 * Valores de taxas são EXEMPLOS didáticos.
 */
import type { V2Module } from "@/lib/content/v2";

export const MODULE_8: V2Module = {
  id: "m8",
  phaseId: "phase-4",
  order: 8,
  title: "Módulo 8 · Ads, Curva ABC, Live e Black Friday",
  subtitle: "Acelere vendas com previsibilidade sem queimar dinheiro em anúncios ou descontos",
  access: "pro",
  lessons: [
    {
      id: "lesson-8-1",
      code: "8.1",
      title: "Ads no Marketplace sem Queimar Dinheiro",
      takeaway: "Anúncio pago só acelera produto que já converte bem: e o teto absoluto do seu ACOS é a margem que você tem antes do anúncio.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m8-1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Tráfego Interno (Ads)",
          image: "/images/pill-ads.webp",
          headline: "Anúncio pago não é gasto... se você souber o teto do ACOS",
          paragraphs: [
            "Ligar Mercado Ads ou Shopee Ads em um anúncio ruim só faz você pagar caro para mais pessoas verem um anúncio que não vende. Ads é gasolina: só jogue na fogueira que já pegou fogo no orgânico.",
            "E antes de investir R$ 1, saiba sua trava de segurança: o ACOS máximo de empate é exatamente a sua margem antes de anunciar. Passou disso? Cada clique pago está tirando dinheiro do seu caixa.",
          ],
          callout: {
            type: "translate",
            body: "ACOS = (Gasto em Ads ÷ Vendas geradas pelo Ads) × 100. Quanto menor, melhor! ROAS é o inverso: quantos reais voltaram para cada R$ 1 investido.",
            glossaryTermId: "acos-e-roas",
          },
        },
        {
          id: "m8-1-a2",
          type: "quiz",
          skillTag: "ads",
          question:
            "Você investiu R$ 80 em Ads e gerou R$ 400 em vendas (ACOS de 20% / ROAS 5x). Porém, a margem desse produto antes do Ads era de 18%. O que aconteceu de verdade nessa campanha?",
          options: [
            "Você lucrou 20% em cima dos R$ 400 vendidos",
            "Você empatou: ROAS de 5x sempre cobre o custo do anúncio",
            "Você teve prejuízo disfarçado de venda: gastou 20% em anúncio num item que só deixava 18%",
            "Você lucrou 18%, porque o anúncio não entra na conta da margem",
          ],
          correctIndex: 2,
          feedbackCorrect:
            "Leitura cirúrgica! ACOS de 20% com margem pré-Ads de 18% significa perder 2% a cada venda patrocinada. Nunca olhe ROAS sem comparar com sua margem!",
          feedbackWrong:
            "Faça a subtração simples: 18% (margem antes do Ads) − 20% (ACOS gasto) = −2% de prejuízo! ACOS acima da margem é prejuízo disfarçado de venda.",
        },
        {
          id: "m8-1-a3",
          type: "margin_slider",
          skillTag: "ads",
          mode: "free_slider",
          prompt:
            "Seu fone Bluetooth custa R$ 46 + R$ 14 de embalagem e frete coparticipado (sem taxa fixa nessa faixa de preço), com 16% de comissão, 6% de imposto e 10% de ACOS previsto. Arraste o slider para manter pelo menos 15% de margem líquida FINAL abaixo de R$ 129,90!",
          productLabel: "Fone Bluetooth (Com 10% de ACOS)",
          productCost: 46,
          commissionPct: 16,
          fixedFee: 0,
          taxPct: 6,
          packagingAndShipping: 14,
          adsPct: 10,
          minPrice: 80,
          maxPrice: 145,
          step: 1,
          initialPrice: 100,
          targetMarginMinPct: 15,
          maxCompetitorPrice: 129.9,
          disclaimerNote: "Use a Calculadora do app, com o custo de anúncio, para achar o preço seguro de cada produto real.",
          feedbackSuccess:
            "Perfeito! Entre R$ 114 e R$ 129 você banca os 10% de Ads para ficar no topo da busca e ainda guarda de 15% a 22% líquidos no bolso!",
          feedbackTooLow: "Com 10% de Ads somados à comissão e imposto (32% variáveis), abaixo de R$ 114 a margem final cai abaixo de 15%. Suba o slider!",
          feedbackTooHigh: "Boa margem, mas passou o teto competitivo de R$ 129,90. Traga entre R$ 114 e R$ 129!",
          productArt: "headphone",
        },
        {
          id: "m8-1-a4",
          type: "visual_battle",
          skillTag: "ads",
          prompt: "Sua margem pré-Ads é de 22%. Você tem R$ 300 extras de verba esta semana: qual campanha merece receber mais orçamento?",
          optionA: {
            id: "A",
            label: "Campanha A",
            title: "Fatura R$ 5.000 · ACOS 28%",
            details: ["Investiu R$ 1.400 para vender R$ 5.000", "ACOS 28% ultrapassou a margem de 22% (-6%)", "Deu prejuízo de -R$ 300 com cara de sucesso"],
            highlightMetric: "- R$ 300 prejuízo real",
          },
          optionB: {
            id: "B",
            label: "Campanha B",
            title: "Fatura R$ 2.000 · ACOS 9%",
            details: ["Investiu R$ 180 e vendeu R$ 2.000 (ROAS 11,1x)", "Deixa 13% de lucro líquido limpo (R$ 260)", "Anúncio campeão com conversão de 4,5%"],
            highlightMetric: "+ R$ 260 lucro real",
          },
          correctOption: "B",
          feedbackCorrect: "Exato! Nunca escale uma campanha só porque ela fatura mais: escale a que coloca lucro líquido no bolso!",
          feedbackWrong:
            "A Campanha B faturou bonito no print, mas queimou R$ 300 do caixa porque o ACOS (28%) passou da margem (22%). Coloque verba na Campanha A!",
        },
        {
          id: "m8-1-a5",
          type: "order_steps",
          skillTag: "ads",
          prompt: "Ordene o ritual de 4 passos para rodar Ads sem queimar dinheiro:",
          correctOrder: [
            "Escolher apenas anúncios com boas fotos que já convertem no orgânico",
            "Começar com orçamento diário baixo e ACOS-alvo abaixo da margem",
            "Coletar pelo menos 7 dias de dados antes de mexer no escuro",
            "Pausar termos/itens acima do ACOS máximo e escalar os lucrativos",
          ],
          feedbackCorrect: "Ritual de gestor de tráfego! Paciência nos primeiros 7 dias + corte frio no que passa do teto de ACOS multiplicam seu retorno.",
          feedbackWrong: "Comece no anúncio já validado → verba controlada → espere 7 dias de dados → corte o que deu prejuízo e escale o vencedor.",
        },
      ],
    },
    {
      id: "lesson-8-2",
      code: "8.2",
      title: "Curva ABC e Negociação de Prazo",
      takeaway: "Curva A nunca pode faltar, Curva C não pode travar caixa; e negociar prazo com frequência de compra vale tanto quanto desconto.",
      xpReward: 50,
      estimatedMinutes: 5,
      kind: "lesson",
      activities: [
        {
          id: "m8-2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Curva ABC",
          image: "/images/pill-curva-abc.webp",
          headline: "Poucos produtos carregam quase toda a sua loja nas costas",
          paragraphs: [
            "Na regra 80/20 do e-commerce (Curva ABC), cerca de 20% dos seus SKUs geram até 80% do faturamento: esses são seus campeões Curva A. A Curva B traz os intermediários (até 95%) e a Curva C são os itens lentos que ocupam prateleira.",
            "Regra de ouro de caixa: cada real disponível para reposição vai PRIMEIRO garantir que nenhum produto Curva A falte. E na compra, negociar prazo de pagamento (30/60 dias) protege seu capital de giro tanto quanto baixar R$ 2 na peça.",
          ],
          callout: {
            type: "translate",
            body: "Curva ABC classifica seu estoque pela força nas vendas: Curva A (até 80% do faturamento: prioridade máxima), B (até 95%) e C (restante: atenção ao encalhe).",
            glossaryTermId: "curva-abc",
          },
        },
        {
          id: "m8-2-a2",
          type: "order_steps",
          skillTag: "gestao",
          prompt: "Ordene o passo a passo para classificar a Curva ABC da sua loja:",
          correctOrder: [
            "Puxar o relatório de vendas dos últimos 90 dias por SKU",
            "Ordenar os produtos do maior para o menor faturamento/lucro",
            "Calcular o percentual acumulado de cima para baixo",
            "Separar Curva A (até 80%), Curva B (até 95%) e Curva C (os 5% finais)",
          ],
          feedbackCorrect: "Simples e poderoso! Em 10 minutos no Excel ou no ERP você enxerga exatamente quais 4 ou 5 SKUs pagam as contas da empresa.",
          feedbackWrong: "Primeiro puxe 90 dias de vendas → ordene do maior pro menor → some o % acumulado → classifique A (80%), B (95%) e C.",
        },
        {
          id: "m8-2-a3",
          type: "visual_battle",
          skillTag: "gestao",
          prompt: "Você tem R$ 2.000 livres no caixa hoje para fazer uma compra de reposição. Onde colocar esse dinheiro?",
          optionA: {
            id: "A",
            label: "Compra A",
            title: "Repor o Fone Curva A (45% das vendas)",
            details: ["Gera quase metade do lucro da loja", "Restam apenas 5 dias de estoque na prateleira", "Se zerar, o anúncio perde posição no topo"],
            highlightMetric: "Prioridade absoluta",
          },
          optionB: {
            id: "B",
            label: "Compra B",
            title: "Comprar novidades + Caneca Curva C",
            details: ["Caneca vendeu só 3 unidades em 90 dias", "Novidades ainda sem nenhuma validação", "Deixa o Fone campeão zerar na semana que vem"],
            highlightMetric: "Ruptura no campeão",
          },
          correctOption: "A",
          feedbackCorrect: "Disciplina de gestor! Nunca desvie dinheiro do campeão Curva A para testar novidade enquanto ele corre risco de zerar.",
          feedbackWrong: "Zerar um Curva A derruba seu faturamento em 45% de um dia para o outro. Reponha o campeão primeiro, sempre!",
        },
        {
          id: "m8-2-a4",
          type: "visual_battle",
          skillTag: "gestao",
          prompt: "Duas propostas do fornecedor para repor seu campeão (seu caixa livre hoje é de R$ 26.000). Qual acordo é mais inteligente?",
          optionA: {
            id: "A",
            label: "Proposta A",
            title: "R$ 2 mais barato à vista (lote R$ 25.000)",
            details: [
              "Consome 96% do seu caixa hoje de uma vez",
              "Deixa apenas R$ 1.000 para imprevistos e fretes",
              "Estoque parado por 4 meses até girar tudo",
            ],
            highlightMetric: "Caixa sufocado",
          },
          optionB: {
            id: "B",
            label: "Proposta B",
            title: "R$ 2 a mais, lote menor em 30/60 dias",
            details: ["Pedido de R$ 9.000 pago em 30 e 60 dias", "Preserva R$ 26.000 de fôlego no banco", "O próprio giro das vendas paga os boletos"],
            highlightMetric: "Caixa saudável e girando",
          },
          correctOption: "B",
          feedbackCorrect:
            "Visão de CFO! Pagar R$ 2 a mais para manter R$ 26 mil livres girando no caixa e pagar com prazo de 30/60 dias evita quebrar por falta de liquidez.",
          feedbackWrong: "Desconto à vista que raspa todo o dinheiro do banco é uma das maiores armadilhas do varejo. Prazo vale ouro!",
        },
        {
          id: "m8-2-a5",
          type: "client_chat",
          skillTag: "gestao",
          characterId: "distribuidora",
          characterName: "Distribuidora Real",
          characterRole: "Gerente Comercial B2B",
          contextBanner: "Renegociação após 4 meses comprando todo mês em dia",
          rounds: [
            {
              id: "8-2-d1",
              incomingMessage: "Olá! Vi aqui seu novo pedido de 120 unidades do organizador. Vamos manter a tabela padrão à vista de R$ 32?",
              options: [
                {
                  id: "82o2",
                  text: "Já é nosso 4º mês seguido comprando em dia e subimos de 20 para 120 peças! Com essa recorrência, conseguimos baixar 5% na tabela e faturar o boleto em 30/60 dias para eu conseguir acelerar ainda mais o giro?",
                  isCorrect: true,
                  characterReaction:
                    "Vocês realmente têm histórico impecável conosco! Consigo aprovar 4% de desconto (R$ 30,72) + boleto 30/45 dias já a partir deste pedido. Fechado?",
                  feedback:
                    "Negociação de livro! Frequência comprovada + aumento real de volume + pagamento em dia são os 3 argumentos que destravam desconto e prazo no B2B.",
                },
                {
                  id: "82o1",
                  text: "Se não me der 25% de desconto hoje eu nunca mais compro com vocês!",
                  isCorrect: false,
                  characterReaction: "Com 25% eu fico abaixo do custo. Infelizmente não consigo atender assim.",
                  feedback: "Ameaça sem base estraga uma parceria estratégica: fornecedor bom é aliado de longo prazo.",
                },
                {
                  id: "82o3",
                  text: "Pode manter R$ 32 à vista mesmo, nem precisa ver nada.",
                  isCorrect: false,
                  characterReaction: "Ótimo, já gero o Pix à vista!",
                  feedback:
                    "Você deixou na mesa uns R$ 156 de desconto neste pedido e 45 dias de fôlego no caixa. Quando você já tem histórico de recompra e pontualidade, pedir revisão justa de tabela e prazo faz parte do papel de dono.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "lesson-8-3",
      code: "8.3",
      title: "Live Commerce que Vende ao Vivo",
      takeaway:
        "Live é vitrine com conversa: abra com a oferta forte, demonstre de verdade, chame o chat pelo nome e repita o cupom com prazo a cada 10 minutos.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m8-3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Live Commerce",
          headline: "Live não é palestra: é balcão de loja com urgência real",
          paragraphs: [
            'Muita gente abre uma live e fica 5 minutos esperando "a galera entrar" em silêncio: quem passa pelo feed vê uma tela parada e vai embora na hora.',
            "Como as pessoas entram e saem o tempo todo na live (Shopee Live, TikTok Live ou Instagram), você precisa começar já mostrando o produto principal e repetir a oferta + prazo do cupom a cada 10 minutos.",
          ],
          callout: {
            type: "shortcut",
            body: "Prepare a bancada antes de ligar a câmera: 3 produtos campeões separados, água, boa luz na frente do rosto e o cupom exclusivo já configurado no sistema.",
          },
        },
        {
          id: "m8-3-a2",
          type: "order_steps",
          skillTag: "anuncios",
          prompt: "Coloque em ordem o roteiro dinâmico de uma Live Commerce de 30 minutos:",
          correctOrder: [
            "Abrir já nos primeiros 10s mostrando o produto principal e a oferta exclusiva",
            "Demonstrar o produto funcionando de perto e quebrar objeções comuns",
            "Responder perguntas do chat chamando as pessoas pelo nome",
            "Repetir a oferta, o cupom exclusivo e o contador regressivo de encerramento",
          ],
          feedbackCorrect: "Ritmo de live campeã! Energia desde o segundo 1, interação pessoal pelo nome e escassez real fecham vendas ao vivo.",
          feedbackWrong: "Não espere audiência chegar para começar: oferta forte de abertura → demonstração real → chat pelo nome → repetir oferta e prazo.",
        },
        {
          id: "m8-3-a3",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "juliana",
          characterName: "Juliana",
          characterRole: "Espectadora no chat ao vivo",
          contextBanner: "Live de 30 minutos · Faltam 8 minutos para acabar o cupom LIVE10",
          rounds: [
            {
              id: "8-3-j1",
              incomingMessage: "Amei essa garrafa! Mas ela é original mesmo com NF? Acho que vou deixar pra pensar amanhã...",
              options: [
                {
                  id: "83o1",
                  text: "É sim, pensa com calma e qualquer coisa compra mês que vem!",
                  isCorrect: false,
                  characterReaction: "Tá bom, vou pensar com calma então…",
                  feedback:
                    "Ela fecha a live e esquece do produto em minutos. Na live, vou pensar quase sempre significa vou esquecer: quebre a objeção na hora com prova real e urgência!",
                },
                {
                  id: "83o3",
                  text: "Se você tá duvidando que é original, melhor nem comprar na nossa live.",
                  isCorrect: false,
                  characterReaction: "Nossa, que falta de educação ao vivo! Saindo da live agora!",
                  feedback:
                    "Dúvida de autenticidade é normal na internet: responder com calma e prova visual convence a Juliana e mais 40 pessoas assistindo em silêncio.",
                },
                {
                  id: "83o2",
                  text: "Oi Juliana! 100% original com garantia e Nota Fiscal: olha aqui na câmera o selo de autenticidade e nossa caixa lacrada! E aproveita agora que o cupom LIVE10 de 10% OFF só vale pelos próximos 8 minutos enquanto estamos ao vivo!",
                  isCorrect: true,
                  characterReaction: "Adorei você mostrar de pertinho na câmera! Acabei de usar o LIVE10 e fechei a minha!",
                  feedback: "Conversão ao vivo! Chamou pelo nome, provou autenticidade na câmera e lembrou a janela curta do cupom.",
                },
              ],
            },
          ],
        },
        {
          id: "m8-3-a4",
          type: "quiz",
          skillTag: "anuncios",
          question:
            "Sua primeira live teve 300 visualizações acumuladas, mas gerou apenas 2 vendas. Qual é o diagnóstico inteligente antes da próxima transmissão?",
          options: [
            "Trocar de plataforma: live só funciona no TikTok",
            "Fazer a próxima live com desconto maior em todos os produtos",
            "Fazer uma live mais longa, de 2 horas, para alcançar mais gente",
            "Revisar o roteiro (se abriu lento), testar um horário de pico do seu público, reforçar o gancho e repetir a chamada para o carrinho com cupom claro",
          ],
          correctIndex: 3,
          feedbackCorrect:
            "Visão de melhoria contínua! Com 300 pessoas passando pela live, o público já existe: ajustar horário, ritmo e chamada pro carrinho multiplica a conversão na 2ª tentativa!",
          feedbackWrong:
            "Trocar de canal, queimar margem ou alongar a live não resolve. Live é habilidade treinável: ajuste abertura, horário e clareza da oferta.",
        },
      ],
    },
    {
      id: "lesson-8-4",
      code: "8.4",
      title: "Calendário Comercial e Black Friday",
      takeaway: "A Black Friday se ganha 60 dias antes na negociação de estoque e na montagem de kits: nunca dando desconto desesperado na véspera.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m8-4-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Sazonalidade",
          headline: "Black Friday de verdade começa em setembro, não em novembro",
          paragraphs: [
            "As grandes datas do varejo (Consumidor, Dia das Mães, Namorados, Dia das Crianças, Black Friday e Natal) podem gerar em 1 semana o volume de 1 mês inteiro: mas só dão lucro para quem negociou estoque e preço antes.",
            "Quem deixa para a última hora cai em duas armadilhas: ou fica sem estoque do campeão Curva A logo na sexta de manhã, ou dá 30% de desconto direto num item avulso e paga para trabalhar o fim de semana inteiro.",
          ],
          callout: {
            type: "shortcut",
            body: "Na Black Friday, em vez de sangrar a margem no produto unitário, crie ofertas irresistíveis de Kits (2 ou 3 unidades) e aproveite o tráfego gigante para liquidar itens Curva C parados como combo!",
          },
        },
        {
          id: "m8-4-a2",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "Para entrar no destaque de Black Friday sem dar prejuízo, você criou um Kit com 2 Garrafas (custo negociado antes: R$ 58 + embalagem/frete R$ 18; comissão 16%, imposto 6%, Ads 6%). Encontre no slider o preço promocional abaixo de R$ 149,90 mantendo pelo menos 16% de margem líquida!",
          productLabel: "Kit 2 Garrafas · Oferta Black Friday",
          productCost: 58,
          commissionPct: 16,
          fixedFee: 0,
          taxPct: 6,
          packagingAndShipping: 18,
          adsPct: 6,
          minPrice: 95,
          maxPrice: 165,
          step: 1,
          initialPrice: 118,
          targetMarginMinPct: 16,
          maxCompetitorPrice: 149.9,
          disclaimerNote: "Negociar 8% a 10% menor no custo 60 dias antes paga parte do desconto da Black Friday!",
          feedbackSuccess:
            "Oferta de Black Friday no azul! Entre R$ 136 e R$ 149 você entrega um kit super competitivo com 16% a 21% de lucro líquido em cada pedido!",
          feedbackTooLow: "Abaixo de R$ 136 a soma de comissão + imposto + Ads (28%) derruba a margem abaixo de 16%. Suba o slider!",
          feedbackTooHigh: "Passou o teto promocional de R$ 149,90. Traga entre R$ 136 e R$ 149 para bombar nas vendas!",
          productArt: "bottle",
        },
        {
          id: "m8-4-a3",
          type: "xray",
          skillTag: "gestao",
          scenarioType: "dashboard",
          prompt:
            "Raio-X do Plano de Black Friday: falta 1 semana para a sexta-feira e essa loja vai entrar em colapso! Toque nos 3 erros fatais do planejamento.",
          headerTitle: "Checklist Black Friday · Loja Despreparada",
          headerSubtitle: "Corrija os 3 erros antes do pico de pedidos",
          requiredErrors: 3,
          zones: [
            {
              id: "bf1",
              label: "Estoque do campeão Curva A",
              value: "Apenas 35 unidades (dura 1 dia de Black Friday) e sem pedido extra",
              isError: true,
              feedback: "Erro 1! Faltar estoque do campeão no maior dia do ano joga fora todo o tráfego da data.",
            },
            {
              id: "bf2",
              label: "Kits promocionais",
              value: "3 kits novos fotografados e precificados com 18% de margem",
              isError: false,
              feedback: "Mandou super bem aqui: kits prontos e no azul!",
            },
            {
              id: "bf3",
              label: "Campanhas de Ads",
              value: "Orçamento diário sem limite de ACOS (o clique fica mais caro na BF)",
              isError: true,
              feedback: "Erro 2! Na Black Friday o clique fica muito mais caro: sem teto diário e monitoramento de ACOS, o orçamento evapora em horas.",
            },
            {
              id: "bf4",
              label: "Insumos de embalagem",
              value: "Só 40 caixas sobrando e fita adesiva no fim (previsão: 250 pedidos)",
              isError: true,
              feedback: "Erro 3! Faltar caixa ou etiqueta no fim de semana da BF trava toda a expedição e derruba o SLA na segunda-feira!",
            },
            {
              id: "bf5",
              label: "Atendimento",
              value: "Respostas rápidas configuradas para prazos e rastreio",
              isError: false,
              feedback: "Ótima preparação para absorver o volume extra de perguntas!",
            },
          ],
        },
        {
          id: "m8-4-a4",
          type: "quiz",
          skillTag: "gestao",
          question:
            "Você tem 45 unidades de um item Curva C encalhado há 6 meses ocupando prateleira e prendendo R$ 1.200 do seu caixa. Qual é o uso mais inteligente dele na Black Friday?",
          options: [
            "Usar o tráfego alto da data para liquidar no empate ou com margem baixa, ou montar combo com um Curva A, virando dinheiro no caixa",
            "Deixar guardado mais 1 ano esperando voltar à moda pelo preço cheio",
            "Esperar janeiro, quando a concorrência diminui, para vender pelo preço cheio",
            "Dar 30% de desconto só nele e anunciar com Ads pesado",
          ],
          correctIndex: 0,
          feedbackCorrect:
            "Caixa inteligente! Dinheiro parado há 6 meses na prateleira perde valor todo dia: girar na Black Friday libera capital para comprar mais do seu campeão Curva A.",
          feedbackWrong:
            "Produto Curva C parado há meses é dinheiro congelado: use combos ou queima estratégica na Black Friday para recuperar o caixa e investir nos campeões!",
        },
      ],
    },
    {
      id: "boss-8",
      code: "Chefão",
      title: "Sobrevivendo à Black Friday",
      takeaway:
        "Você segurou 10x mais pedidos em um dia, protegeu a margem no kit, controlou o ACOS, evitou ruptura e ganhou a medalha Sobrevivente da Black Friday!",
      xpReward: 150,
      estimatedMinutes: 5,
      kind: "boss",
      bossConfig: {
        startReputationPct: 50,
        winReputationPct: 70,
        correctDeltaPct: 15,
        wrongDeltaPct: -15,
        medalId: "medal-black-friday",
        medalTitle: "Sobrevivente da Black Friday",
      },
      activities: [
        {
          id: "m8-boss-a0",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Chefão do Módulo 8",
          image: "/images/boss-black-friday.webp",
          headline: "10x mais pedidos, 10x mais armadilhas!",
          paragraphs: [
            "É sexta-feira de Black Friday e o celular não para de tocar! Você precisa ajustar um kit promocional no slider, controlar uma ruptura iminente do Curva A, cortar um Ads explodindo e acalmar um cliente sob pressão.",
            "Chegue a 70%+ na barra para conquistar a medalha Sobrevivente da Black Friday!",
          ],
          callout: {
            type: "warning",
            title: "Dia de Guerra",
            body: "Na Black Friday vence quem protege margem, estoque e reputação ao mesmo tempo: não quem fatura mais no prejuízo!",
          },
        },
        {
          id: "m8-boss-a1",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "O portal pediu 30% de desconto no fone unitário (que zeraria seu lucro). Você contra-atacou com um Kit de 2 Fones (custo total R$ 72 + embalagem/frete R$ 18; comissão 16%, imposto 6%, Ads 8%). Ajuste o preço do kit abaixo de R$ 179,90 mantendo 15%+ de margem líquida!",
          productLabel: "Kit 2 Fones · Destaque Black Friday",
          productCost: 72,
          commissionPct: 16,
          fixedFee: 0,
          taxPct: 6,
          packagingAndShipping: 18,
          adsPct: 8,
          minPrice: 115,
          maxPrice: 195,
          step: 1,
          initialPrice: 145,
          targetMarginMinPct: 15,
          maxCompetitorPrice: 179.9,
          disclaimerNote: "Kit com 2 unidades mantém o desconto percebido atraente sem queimar a margem.",
          feedbackSuccess: "Jogada de veterano! Entre R$ 164 e R$ 179 você ganha destaque na Black Friday e coloca de R$ 25 a R$ 35 de lucro limpo por pacote!",
          feedbackTooLow: "Abaixo de R$ 164 sua margem cai abaixo de 15% com 8% de Ads na conta. Suba o slider!",
          feedbackTooHigh: "Passou o teto de R$ 179,90. Traga entre R$ 164 e R$ 179 para explodir em vendas no azul!",
          productArt: "headphone",
        },
        {
          id: "m8-boss-a2",
          type: "client_chat",
          skillTag: "gestao",
          characterId: "bia",
          characterName: "Bia",
          characterRole: "Alerta na prateleira · 11h da manhã",
          contextBanner: "Black Friday · Ruptura iminente no produto Curva A",
          rounds: [
            {
              id: "b8-c1",
              incomingMessage:
                "Alerta! Nosso kit Curva A disparou: só restam 40 unidades físicas na prateleira e nesse ritmo vão entrar 150 pedidos até domingo! O que a gente faz?",
              options: [
                {
                  id: "b8o1",
                  text: "Deixa vender os 150 mesmo sem ter estoque e semana que vem a gente vê se o fornecedor entrega.",
                  isCorrect: false,
                  characterReaction: "110 vendas sem estoque?! Vai atrasar tudo, gerar cancelamentos em massa e destruir nossa conta!",
                  feedback: "Vender sem estoque garantido na Black Friday é suicídio de reputação.",
                },
                {
                  id: "b8o3",
                  text: "Aumenta o orçamento de Ads desse kit para esgotar as 40 peças em 20 minutos.",
                  isCorrect: false,
                  characterReaction: "Mas gastar Ads para esgotar mais rápido um item que já vende sozinho é queimar dinheiro à toa!",
                  feedback: "Nunca pague Ads num item prestes a acabar: deixe girar no orgânico e preserve a margem!",
                },
                {
                  id: "b8o2",
                  text: "Trava o estoque anunciado nas exatas 40 unidades reais AGORA, liga pra Distribuidora Real confirmar reposição expressa ainda hoje e redireciona o Ads pro 2º campeão que tem estoque sobrando!",
                  isCorrect: true,
                  characterReaction:
                    "Feito! Estoque travado em 40, consegui retirada extra de 80 peças hoje à tarde e passei a verba de Ads pro segundo campeão!",
                  feedback: "Controle absoluto! Zero cancelamento, estoque real respeitado e verba de anúncio redirecionada para quem pode faturar.",
                },
              ],
            },
          ],
        },
        {
          id: "m8-boss-a3",
          type: "quiz",
          skillTag: "ads",
          question:
            "Às 16h da Black Friday você abre o painel de Ads: uma campanha está com ACOS de 35%, enquanto o seu limite máximo de margem é 20%. Qual a ação imediata?",
          options: [
            "Deixar rodando até segunda-feira porque na Black Friday o importante é aparecer.",
            "Pausar imediatamente os termos/anúncios que não estão convertendo e concentrar a verba nos anúncios campeões com ACOS abaixo de 20%.",
            "Dobrar o lance por clique para tentar vencer os grandes varejistas.",
            "Baixar o preço em 15% para melhorar a conversão da campanha.",
          ],
          correctIndex: 1,
          feedbackCorrect: "Sangue frio! Monitorar ACOS de 3 em 3 horas na Black Friday evita acordar no sábado com R$ 1.500 queimados em cliques caros.",
          feedbackWrong: "ACOS de 35% com limite de 20% significa perder 15% em cada venda! Corte os termos ruins na hora e realoque no campeão.",
        },
        {
          id: "m8-boss-a4",
          type: "client_chat",
          skillTag: "atendimento",
          characterId: "rafael",
          characterName: "Rafael",
          characterRole: "Cliente impaciente no fim do dia",
          contextBanner: "Chat da Black Friday · Volume 10x maior",
          rounds: [
            {
              id: "b8-c2",
              incomingMessage: "Comprei às 8h da manhã na promoção e até 18h não vi o rastreio atualizar! Vocês estão dando golpe de Black Friday?!",
              options: [
                {
                  id: "b8r2",
                  text: "Olá Rafael! Pode ficar 100% tranquilo: seu pedido já foi separado e coletado hoje! Como o volume da Black Friday é grande, a transportadora atualiza o bip do rastreio no sistema ainda esta noite. Vou acompanhar e te confirmar assim que aparecer!",
                  isCorrect: true,
                  characterReaction: "Show, obrigado por responder mesmo na correria de hoje! Fico bem mais tranquilo agora!",
                  feedback: "Medalha Sobrevivente da Black Friday conquistada! Você fechou o maior dia do ano no azul e com reputação intacta!",
                },
                {
                  id: "b8r1",
                  text: "Rafael, hoje é Black Friday, todo mundo tá ocupado, espera aí igual todo mundo!",
                  isCorrect: false,
                  characterReaction: "Que atendimento horrível! Vou cancelar e avisar todo mundo nos comentários!",
                  feedback: "Descontar o cansaço do dia no cliente destrói a reputação construída o ano todo.",
                },
                {
                  id: "b8r3",
                  text: "Aguarde o prazo do rastreio, por favor.",
                  isCorrect: false,
                  characterReaction: "Só isso?! Vou abrir reclamação agora mesmo!",
                  feedback: "Na Black Friday a ansiedade do comprador dobra: uma resposta pronta educada evita dezenas de reclamações.",
                },
              ],
            },
          ],
          callout: {
            type: "takeaway",
            title: "Módulo 8 Concluído!",
            body: "Você conquistou a medalha Sobrevivente da Black Friday! Agora chegamos ao módulo final: ERP, Loja Própria, DRE, transição MEI → Simples e IA no Módulo 9!",
          },
        },
      ],
    },
  ],
};
