/**
 * MÓDULO 9 · ERP, LOJA PRÓPRIA, DRE E IA (Beta 2.0 · Sprint 3B)
 * Versão do phase4.ts do spec com as correções de docs/revisao-phase34.md.
 * Quem converte para o motor é src/data/ecommerce/modulo-9.ts (ids antigos mantidos).
 * No spec, toda a Fase 4 é Pro (fica para a Sprint 4).
 * Valores de taxas são EXEMPLOS didáticos.
 */
import type { V2Module } from "@/lib/content/v2";

export const MODULE_9: V2Module = {
  id: "m9",
  phaseId: "phase-4",
  order: 9,
  title: "Módulo 9 · ERP, Loja Própria, DRE e IA",
  subtitle: "Profissionalize a empresa com integração, números de dono, IA e visão de time",
  access: "pro",
  lessons: [
    {
      id: "lesson-9-1",
      code: "9.1",
      title: "Vários Canais, Um Estoque Só (ERP)",
      takeaway: "Com o mesmo SKU em todos os canais, o ERP sincroniza seu estoque em tempo real, emite NF-e em lote e evita cancelamentos.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m9-1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Automação Multicanal",
          headline: "Vários balcões de venda, um único cérebro controlando o estoque",
          paragraphs: [
            "Quando você vende no Mercado Livre, Shopee, TikTok e Loja Própria ao mesmo tempo, atualizar estoque na mão vira pesadelo: basta a última unidade vender em 2 canais no mesmo minuto para um pedido virar cancelamento.",
            "É aí que entra o ERP (como Bling ou Tiny): ele reconhece o código SKU idêntico em todos os canais, baixa o estoque automaticamente em segundos e emite todas as notas fiscais e etiquetas com 1 clique.",
          ],
          callout: {
            type: "translate",
            body: "ERP é o sistema central de gestão que conecta todos os seus canais de venda ao mesmo estoque, emite NF-e em lote e organiza seu financeiro.",
            glossaryTermId: "erp",
          },
        },
        {
          id: "m9-1-a2",
          type: "quiz",
          skillTag: "logistica",
          question:
            "Por que usar exatamente o MESMO código SKU (ex.: GAR-INOX-1L-PT) no Mercado Livre, na Shopee e na Loja Própria é obrigatório para o ERP funcionar?",
          options: [
            "Porque é pelo SKU igual que o ERP reconhece o mesmo produto da prateleira e baixa o estoque em todos os canais",
            "Porque o marketplace só aceita anúncio com SKU no formato padrão",
            "Para o cliente achar o produto buscando pelo código",
            "Porque o ERP iguala o preço em todos os canais pelo SKU",
          ],
          correctIndex: 0,
          feedbackCorrect: "Na mosca! SKU igual é a ponte de conexão do ERP: vendeu 1 na Shopee, ele zera automaticamente nos outros canais segundos depois.",
          feedbackWrong: "Sem o mesmo SKU nos canais, o ERP acha que são produtos diferentes e não consegue sincronizar a baixa de estoque!",
        },
        {
          id: "m9-1-a3",
          type: "xray",
          skillTag: "gestao",
          scenarioType: "dashboard",
          prompt: "Raio-X da Integração: a loja contratou um ERP mas continuou tendo cancelamentos e prejuízo na Shopee! Toque nos 3 erros de configuração.",
          headerTitle: "Painel de Integração Multicanal · ERP",
          headerSubtitle: "Encontre os 3 erros escondidos na integração",
          requiredErrors: 3,
          zones: [
            {
              id: "e91-1",
              label: "Emissão de NF-e em lote",
              value: "Certificado digital A1 configurado e emitindo em 1 clique",
              isError: false,
              feedback: "Ótimo! NF-e automatizada economiza horas toda semana.",
            },
            {
              id: "e91-2",
              label: "Vínculo de SKU da Garrafa Preta",
              value: 'ML usa "GAR-PT-01", mas Shopee foi cadastrada como "BOTTLE-BLACK"',
              isError: true,
              feedback: "Erro 1! SKUs diferentes quebram o vínculo: o ERP não sincronizou e vendeu a última peça duas vezes!",
            },
            {
              id: "e91-3",
              label: "Tabela de preços por canal",
              value: "Configurou preço único de R$ 79,90 igual para ML, Shopee (+6% frete) e Loja Própria",
              isError: true,
              feedback: "Erro 2! Cada canal tem comissões e taxas diferentes: o ERP deve aplicar uma tabela de preço própria para cada canal!",
            },
            {
              id: "e91-4",
              label: "Anúncio de Kit 3 Unidades",
              value: "Cadastrado como item simples sem vínculo de composição com os 3 itens avulsos",
              isError: true,
              feedback: "Erro 3! Kit precisa de composição no ERP (1 kit = baixa 3 unidades do estoque mãe) para nunca dar furo.",
            },
            {
              id: "e91-5",
              label: "Impressão de etiquetas",
              value: "Integrada direto na impressora térmica da bancada",
              isError: false,
              feedback: "Perfeito! Impressão direta acelera muito a expedição.",
            },
          ],
          summaryCallout: {
            type: "shortcut",
            body: 'No ERP, cadastre sempre o produto unitário como base e crie os kits como "composição": vendeu 1 kit de 3, ele desconta 3 unidades automaticamente do seu estoque central!',
          },
        },
        {
          id: "m9-1-a4",
          type: "quiz",
          skillTag: "gestao",
          question:
            "Você vende o pote avulso e o Kit 3 Potes, cadastrado no ERP como composição. Havia 30 potes no estoque e hoje saíram 4 kits. Quantos potes avulsos o ERP deve mostrar disponíveis em todos os canais?",
          options: [
            "30 potes: kit é outro produto e tem estoque próprio",
            "26 potes: saíram 4 kits",
            "4 potes: um para cada kit",
            "18 potes: cada kit baixa 3 unidades",
          ],
          correctIndex: 3,
          feedbackCorrect:
            "Composição na veia! 4 kits × 3 = 12 potes. 30 − 12 = 18 disponíveis em todos os canais, sem risco de vender pote que já saiu no kit.",
          feedbackWrong:
            "Cada kit leva 3 potes: 4 × 3 = 12 saíram. 30 − 12 = 18. Se o kit não baixar as unidades, você vende pote que não existe e gera cancelamento.",
        },
      ],
    },
    {
      id: "lesson-9-2",
      code: "9.2",
      title: "Loja Própria, WhatsApp e CAC",
      takeaway:
        "Na loja própria você não paga comissão de marketplace: mas precisa prever o CAC (tráfego pago), ter checkout enxuto com Pix e recuperar carrinhos no WhatsApp.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m9-2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Seu Terreno Próprio",
          headline: "Marketplace é terreno alugado; Loja Própria é casa própria",
          paragraphs: [
            "Nos marketplaces você cresce rápido, mas depende das regras e do algoritmo deles: e o cliente pertence à plataforma. Quando sua operação já gira bem, construir sua Loja Própria + base de WhatsApp dá independência e margem maior na recompra.",
            "Atenção à conta: na loja própria não existe comissão de 18%, mas entram o gateway de pagamento (~3% a 5%) e o CAC (quanto você gasta em Meta Ads / Google Ads para trazer cada cliente novo).",
          ],
          callout: {
            type: "translate",
            body: "CAC (Custo de Aquisição de Cliente) é quanto você investe em anúncios externos dividido pelo número de novos clientes conquistados.",
            glossaryTermId: "cac",
          },
        },
        {
          id: "m9-2-a2",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "Precificando na sua Loja Própria! Produto custa R$ 34 + R$ 11 de embalagem/subsídio de frete. Sem comissão de marketplace: só gateway de pagamento (4%), imposto (6%) e verba de tráfego pago / CAC (14%). Encontre no slider o preço com 20%+ de margem ficando abaixo do rival de R$ 89,90!",
          productLabel: "Garrafa Marca Própria (Loja Própria + Tráfego)",
          productCost: 34,
          commissionPct: 4,
          fixedFee: 0,
          taxPct: 6,
          packagingAndShipping: 11,
          adsPct: 14,
          minPrice: 55,
          maxPrice: 105,
          step: 1,
          initialPrice: 70,
          targetMarginMinPct: 20,
          maxCompetitorPrice: 89.9,
          disclaimerNote: "Na 2ª compra desse mesmo cliente pelo WhatsApp, o tráfego de 14% cai a zero e sua margem salta para 34%+!",
          feedbackSuccess:
            "Conta perfeita de loja própria! Entre R$ 81 e R$ 89 você financia 14% de tráfego pago para atrair clientes novos, bate o rival e ainda lucra 20% a 26% já na 1ª compra!",
          feedbackTooLow:
            "Abaixo de R$ 81, mesmo sem comissão de marketplace, o tráfego de 14% + gateway + imposto reduzem a margem para menos de 20%. Suba o slider!",
          feedbackTooHigh: "Acima de R$ 89,90 você perde competitividade para o rival. Traga entre R$ 81 e R$ 89!",
          productArt: "bottle",
          adsLabel: "Tráfego (CAC)",
          commissionLabel: "Pagamento",
        },
        {
          id: "m9-2-a3",
          type: "visual_battle",
          skillTag: "anuncios",
          prompt:
            "Você investiu R$ 1.000 em anúncios no Instagram trazendo visitas pro seu site. Qual página de checkout converte MUITO mais vendas no celular?",
          optionA: {
            id: "A",
            label: "Checkout A",
            title: "Enxuto, transparente e com Pix",
            details: [
              "Checkout em 1 página (nome, CPF, CEP e pagamento)",
              "Frete transparente logo na página do produto",
              "Pix com aprovação instantânea (e 3%–5% off) + cartão",
            ],
            highlightMetric: "Muito mais vendas no celular",
          },
          optionB: {
            id: "B",
            label: "Checkout B",
            title: "Longo, lento e sem Pix",
            details: ["Exige criar senha + preencher 14 campos obrigatórios", "Só mostra o frete na última tela", "Aceita apenas cartão e boleto de 3 dias"],
            highlightMetric: "Muita gente desiste no meio",
          },
          correctOption: "A",
          feedbackCorrect:
            "Na mosca! No Brasil, Pix fácil + frete claro + poucos campos no celular multiplicam a conversão do tráfego pago sem gastar 1 real a mais em anúncio.",
          feedbackWrong:
            "Cada campo desnecessário no checkout faz você perder clientes pelos quais já pagou caro no anúncio. Facilite ao máximo fechar pelo celular!",
        },
        {
          id: "m9-2-a4",
          type: "order_steps",
          skillTag: "atendimento",
          prompt: "Um cliente colocou o produto no carrinho do site mas saiu sem pagar. Ordene o funil de recuperação no WhatsApp:",
          correctOrder: [
            "Enviar lembrete amigável em ~30 min perguntando se houve dúvida no frete ou pagamento",
            "Quebrar a objeção real com atendimento humano (foto, prazo ou garantia)",
            "Facilitar o fechamento enviando o link direto do carrinho / Pix pronto",
            "Fazer pós-venda caprichado para puxar recompra futura com CAC zero",
          ],
          feedbackCorrect: "Funil de ouro! Recuperar carrinhos abandonados pelo WhatsApp derruba seu CAC e turbina o lucro da loja própria.",
          feedbackWrong:
            "Não chegue gritando desconto: primeiro lembrete leve em 30 min → tire a dúvida real → mande link fácil de pagar → cuide do pós-venda.",
          callout: {
            type: "warning",
            body: "Só mande mensagem para quem deixou o número no checkout e **aceitou receber contato**. Mensagem sem permissão vira denúncia de spam.",
          },
        },
      ],
    },
    {
      id: "lesson-9-3",
      code: "9.3",
      title: "Números de Dono: DRE, Caixa e Simples",
      takeaway: "DRE mostra o lucro real do mês; Fluxo de Caixa mostra o dinheiro disponível hoje; e sair do MEI planejado evita multas e erro de preço.",
      xpReward: 50,
      estimatedMinutes: 5,
      kind: "lesson",
      activities: [
        {
          id: "m9-3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Finanças de Dono",
          image: "/images/pill-numeros-dono.webp",
          headline: "Faturamento é vaidade, lucro é sanidade, caixa é realidade",
          paragraphs: [
            "Uma vez por mês você precisa olhar o exame de sangue da sua empresa: a DRE (Demonstração do Resultado). Ela pega seu faturamento bruto e vai subtraindo impostos, taxas, custo dos produtos, logística, Ads e custos fixos até mostrar o lucro líquido real.",
            "E atenção à diferença: você pode ter lucro na DRE e estar sem dinheiro no Fluxo de Caixa (porque o lucro virou estoque novo ou ainda está preso nos repasses). Por isso o dono tira sempre um Pró-Labore fixo!",
          ],
          visualCard: {
            kind: "breakdown",
            title: "Exemplo de DRE Mensal Simples (R$ 20.000 faturados)",
            items: [
              {
                title: "Faturamento bruto",
                highlight: "R$ 20.000",
              },
              {
                title: "(-) Imposto 6% + Taxas 18% + CMV 42% + Logística + Ads",
                highlight: "- R$ 15.600",
              },
              {
                title: "(=) Margem de Contribuição (22%)",
                highlight: "R$ 4.400",
              },
              {
                title: "(-) Custos Fixos (ERP, internet, contador)",
                highlight: "- R$ 1.200",
              },
              {
                title: "(=) Lucro Operacional Real (16%)",
                highlight: "R$ 3.200",
                badge: "No azul!",
              },
            ],
          },
          callout: {
            type: "translate",
            body: "DRE mostra se o mês deu lucro no papel; Fluxo de Caixa mostra se tem dinheiro vivo na conta hoje para pagar boletos.",
            glossaryTermId: "dre-e-fluxo-de-caixa",
          },
        },
        {
          id: "m9-3-a2",
          type: "xray",
          skillTag: "precificacao",
          scenarioType: "statement",
          prompt:
            "Raio-X da DRE: um dono olhou para os R$ 20.000 faturados e achou que sobraram R$ 8.000: mas o lucro operacional real foi R$ 3.200! Toque nos 3 erros de leitura financeira que estavam enganando ele.",
          headerTitle: "Fechamento Mensal · DRE de R$ 20.000",
          headerSubtitle: "Encontre os 3 pontos que distorciam o lucro",
          requiredErrors: 3,
          zones: [
            {
              id: "d93-1",
              label: "Faturamento bruto registrado",
              value: "R$ 20.000,00 (soma exata das NF-es emitidas)",
              isError: false,
              feedback: "Receita bruta correta e baseada em notas fiscais.",
            },
            {
              id: "d93-2",
              label: "Custo dos produtos (CMV)",
              value: "Lançou só os boletos pagos no mês (R$ 4.900) em vez do custo real dos itens vendidos (R$ 8.400)",
              isError: true,
              feedback: "Erro 1! Na DRE entra o CMV (custo exato das peças vendidas no mês), não apenas o que venceu de boleto.",
            },
            {
              id: "d93-3",
              label: "Custos fixos da empresa",
              value: "R$ 1.200 (ERP, internet, contador, ferramentas) lançados certinho",
              isError: false,
              feedback: "Custos fixos bem controlados!",
            },
            {
              id: "d93-4",
              label: "Retirada do dono",
              value: "Sem pró-labore fixo: pegou R$ 2.800 em gastos pessoais no cartão da loja sem registrar",
              isError: true,
              feedback: "Erro 2! Retirada sem controle esvazia o caixa e esconde quanto a operação realmente gera.",
            },
            {
              id: "d93-5",
              label: "Taxa de antecipação + Ads",
              value: "R$ 1.000 de Ads + R$ 300 de antecipação ficaram fora da planilha",
              isError: true,
              feedback: "Erro 3! Esquecer Ads e taxas financeiras inflou o lucro falso em R$ 1.300 no papel.",
            },
          ],
          summaryCallout: {
            type: "translate",
            body: "Pró-Labore é o salário fixo mensal que você transfere da empresa para sua conta pessoal: separado do capital de giro e da reserva.",
            glossaryTermId: "pro-labore",
          },
        },
        {
          id: "m9-3-a3",
          type: "client_chat",
          skillTag: "gestao",
          characterId: "carla",
          characterName: "Carla",
          characterRole: "Contadora especialista em e-commerce",
          contextBanner: "Reunião de fechamento · Lucro no papel vs. Caixa zerado",
          rounds: [
            {
              id: "9-3-c1",
              incomingMessage:
                "Olha o seu fechamento: sua DRE deu R$ 6.000 de lucro líquido este mês, mas você me perguntou por que o saldo da conta bancária está quase zerado. Sabe onde foi parar esse lucro?",
              options: [
                {
                  id: "93o1",
                  text: "Significa que a DRE está errada: se o banco está zerado, a loja deu prejuízo com certeza.",
                  isCorrect: false,
                  characterReaction: "Não necessariamente! A DRE mede lucro da operação, mas o dinheiro pode estar transformado em outros ativos.",
                  feedback: "Saldo baixo no banco nem sempre significa prejuízo: pode significar lucro imobilizado em estoque e repasses futuros.",
                },
                {
                  id: "93o3",
                  text: "Então alguém lançou as vendas errado: o lucro de verdade é o saldo do banco.",
                  isCorrect: false,
                  characterReaction: "Não é bem assim! O saldo do banco não é o lucro: dinheiro vira estoque e repasse a receber.",
                  feedback: "Sempre rastreie onde o dinheiro se transformou: estoque comprado, contas a receber (repasses) ou retiradas.",
                },
                {
                  id: "93o2",
                  text: "O lucro ficou preso no estoque maior que compramos este mês e nos repasses dos marketplaces que ainda vão cair nos próximos 20 dias!",
                  isCorrect: true,
                  characterReaction:
                    "Exatamente! R$ 3.500 viraram estoque do campeão e R$ 2.500 estão em repasses a receber. Agora você entendeu por que olhamos DRE e Fluxo de Caixa juntos!",
                  feedback: "Resposta de empresário maduro! Entender essa ponte entre lucro e caixa impede decisões precipitadas de pânico.",
                },
              ],
            },
          ],
        },
        {
          id: "m9-3-a4",
          type: "order_steps",
          skillTag: "gestao",
          prompt:
            "Sua loja cresceu e o faturamento acumulado está perto de ultrapassar o teto vigente do MEI. Ordene a transição segura para ME no Simples Nacional:",
          correctOrder: [
            "Acompanhar o faturamento bruto acumulado todo mês (antes de estourar o teto)",
            "Alinhar com o contador a migração planejada para ME no Simples Nacional",
            "Atualizar regime tributário, cadastro nos marketplaces e emissão de NF-e",
            "Refazer a precificação incluindo a nova alíquota de imposto (ex.: ~4% a 6% inicial)",
          ],
          feedbackCorrect:
            "Transição limpa e sem susto! O maior erro ao sair do MEI é continuar usando o preço antigo sem incluir o imposto percentual do Simples: o que come 4% a 6% da margem na hora.",
          feedbackWrong:
            "Nunca espere estourar o limite de surpresa: monitore o acumulado → alinhe com o contador → atualize cadastro/NF-e → recalcule todos os preços!",
        },
        {
          id: "m9-3-a5",
          type: "quiz",
          skillTag: "precificacao",
          question:
            "O marketplace ofereceu antecipar R$ 10.000 dos seus repasses hoje cobrando R$ 300 de taxa (3%). Em qual cenário essa antecipação realmente faz sentido financeiro?",
          options: [
            "Sempre: quanto antes o dinheiro cair na conta, melhor, seja qual for a taxa",
            "Para pagar a fatura de Ads do mês passado, que já venceu",
            "Quando o dinheiro vai repor na hora um campeão Curva A de giro rápido com 20%+ de margem, e não para tapar prejuízo",
            "Nunca: 3% de taxa é sempre prejuízo, mesmo com o campeão zerado",
          ],
          correctIndex: 2,
          feedbackCorrect:
            "Matemática de capital de giro! Pagar 3% para girar um campeão que retorna 20% rápido faz sentido pontual; virar refém de antecipação todo mês destrói o lucro.",
          feedbackWrong:
            "Antecipação é remédio pontual de crescimento (pagar 3% para ganhar 20% num campeão sem estoque), jamais hábito mensal ou tampa-buraco de prejuízo.",
        },
      ],
    },
    {
      id: "lesson-9-4",
      code: "9.4",
      title: "IA na Rotina, Time e Marca Própria",
      takeaway:
        "Use IA como copiloto para ganhar horas toda semana, delegue primeiro tarefas operacionais com checklist e evolua seus campeões para marca própria.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m9-4-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Produtividade e Futuro",
          headline: "IA como estagiário nota 10: e o salto para delegar e criar marca",
          paragraphs: [
            "Hoje um vendedor pequeno consegue produzir como uma equipe inteira usando Inteligência Artificial no dia a dia: resumir 200 avaliações de concorrentes em 30 segundos, montar descrições escaneáveis, limpar fundos de foto e padronizar scripts de atendimento.",
            "Quando o volume passa de 30–40 pedidos por dia, o próximo salto é documentar processos simples (como um checklist de expedição) para delegar o operacional e começar a construir sua Marca Própria nos produtos que já provaram alto giro.",
          ],
          callout: {
            type: "shortcut",
            body: "IA não substitui o seu olhar de dono: sempre revise números, promessas e medidas antes de publicar um texto gerado por IA.",
          },
        },
        {
          id: "m9-4-a2",
          type: "visual_battle",
          skillTag: "anuncios",
          prompt: "Você vai usar IA para escrever a descrição escaneável da sua garrafa térmica. Qual prompt gera um texto que realmente vende?",
          optionA: {
            id: "A",
            label: "Prompt A",
            title: "Genérico e sem contexto",
            details: [
              '"Crie uma descrição bem legal para vender uma garrafa térmica."',
              "Gera texto clichê cheio de adjetivos vazios",
              "Inventa medidas ou esquece as dúvidas reais",
            ],
            highlightMetric: "Texto genérico de robô",
          },
          optionB: {
            id: "B",
            label: "Prompt B",
            title: "Operacional com dados reais do produto",
            details: [
              "Informa medidas (26×7,5 cm), 12h quente/24h gelado, inox 304",
              "Lista as 4 dúvidas mais comuns do chat dos concorrentes",
              'Pede bullets curtos para celular + bloco "O que vai na caixa"',
            ],
            highlightMetric: "Pronto para converter",
          },
          correctOption: "B",
          feedbackCorrect: "Exato! Quanto mais contexto real você entrega (medidas, material, público e objeções dos rivais), melhor a IA escreve por você.",
          feedbackWrong: "Prompt vago gera texto vago que nenhum cliente lê. Alimente a IA com especificações reais e as objeções do seu público!",
        },
        {
          id: "m9-4-a3",
          type: "quiz",
          skillTag: "gestao",
          question:
            "Sua loja bateu 30 pedidos por dia e cada pacote leva 8 minutos para separar, embalar e etiquetar: são 4 horas do seu dia, todo dia. Qual é a primeira contratação mais inteligente para destravar o crescimento?",
          options: [
            "Contratar uma agência de marketing antes de resolver a fila de caixas",
            "Delegar primeiro a separação e a expedição, com um checklist escrito, para liberar suas 4 horas para compras, anúncios e novos canais",
            "Contratar alguém para responder o chat e continuar embalando você mesmo",
            "Contratar 2 pessoas de uma vez, sem processo escrito, para já sobrar gente",
          ],
          correctIndex: 1,
          feedbackCorrect:
            "Decisão de empresário! Delegar uma tarefa repetitiva bem documentada (expedição) devolve seu tempo estratégico para atividades que multiplicam o faturamento.",
          feedbackWrong:
            "Gastar 4 horas por dia embalando impede você de negociar melhor e criar novos campeões. Documente o processo e delegue primeiro o operacional repetitivo!",
        },
        {
          id: "m9-4-a4",
          type: "order_steps",
          skillTag: "gestao",
          prompt: "Ordene o caminho mais seguro (e barato) para sair de revenda genérica e construir sua própria Marca Própria:",
          correctOrder: [
            "Validar na revenda quais produtos Curva A têm giro forte e alta margem",
            "Consultar e dar entrada no registro da marca no INPI",
            "Personalizar embalagem, manual e experiência com sua identidade",
            "Desenvolver linha exclusiva ou importação direta com fornecedor parceiro",
          ],
          feedbackCorrect:
            "Rota inteligente! Você só investe em marca própria e exclusividade em cima de produtos que o mercado já provou que ama comprar de você.",
          feedbackWrong:
            "Valide os campeões primeiro → garanta a marca no INPI antes de imprimir embalagem com ela → personalize a experiência → escale a linha exclusiva.",
        },
      ],
    },
    {
      id: "boss-9",
      code: "Chefão",
      title: "Fechamento do Mês",
      takeaway:
        "Você fechou a DRE com a Carla, recalculou preços pós-MEI no slider, negociou lote sem travar o caixa e conquistou a medalha Loja Profissional!",
      xpReward: 150,
      estimatedMinutes: 6,
      kind: "boss",
      bossConfig: {
        startReputationPct: 50,
        winReputationPct: 70,
        correctDeltaPct: 15,
        wrongDeltaPct: -15,
        medalId: "medal-loja-profissional",
        medalTitle: "Loja Profissional",
      },
      activities: [
        {
          id: "m9-boss-a0",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Chefão do Módulo 9",
          image: "/images/boss-fechamento.webp",
          headline: "A hora da verdade: dia de fechamento de empresa!",
          paragraphs: [
            "No mesmo dia chegaram a contadora Carla (virada do MEI pro Simples), a Distribuidora Real oferecendo 500 garrafas à vista e o fechamento do lucro líquido do mês.",
            "Tome decisões de dono com firmeza e chegue a 70%+ para conquistar a medalha Loja Profissional!",
          ],
          callout: {
            type: "shortcut",
            title: "Mentalidade de Dono",
            body: "Proteja o caixa, atualize os preços quando o imposto muda e divida o lucro com disciplina: pró-labore, reserva e estoque Curva A.",
          },
        },
        {
          id: "m9-boss-a1",
          type: "client_chat",
          skillTag: "gestao",
          characterId: "carla",
          characterName: "Carla",
          characterRole: "Contadora da loja",
          contextBanner: "Fechamento do Mês · Alerta de teto do MEI",
          rounds: [
            {
              id: "b9-c1",
              incomingMessage:
                "Atenção! Pelas projeções de vendas deste trimestre, sua loja vai passar o teto anual do MEI daqui a 2 meses. Qual caminho você prefere seguir?",
              options: [
                {
                  id: "b9o2",
                  text: "Ótimo sinal de crescimento, Carla! Vamos planejar agora a migração para ME no Simples Nacional, atualizar a NF-e e já recalcular nossos preços com a nova alíquota antes da virada!",
                  isCorrect: true,
                  characterReaction:
                    "Perfeito! Fazendo planejado você paga a alíquota inicial do Simples sem multa retroativa e já entra no mês seguinte com margem protegida!",
                  feedback: "Postura 100% profissional! Crescer para ME no Simples é motivo de comemoração quando planejado com antecedência.",
                },
                {
                  id: "b9o1",
                  text: "Vamos começar a vender sem nota fiscal metade dos pedidos pra não estourar o MEI.",
                  isCorrect: false,
                  characterReaction: "Jamais! Marketplaces e meios de pagamento informam as vendas para a Receita: isso gera multa pesadíssima e bloqueio!",
                  feedback: "Tentar esconder faturamento digital é risco gravíssimo: todos os recebimentos são rastreados eletronicamente.",
                },
                {
                  id: "b9o3",
                  text: "Vamos pausar todos os anúncios da loja até dezembro pra não crescer.",
                  isCorrect: false,
                  characterReaction: "Pausar uma loja lucrativa por medo de crescer joga fora todo o ranqueamento que você lutou meses para construir!",
                  feedback: "Não freie o negócio por medo do Simples: basta colocar a nova alíquota na conta do preço.",
                },
              ],
            },
          ],
        },
        {
          id: "m9-boss-a2",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "Você migrou para ME no Simples Nacional e agora entrou 6% de imposto sobre a venda! Seu produto campeão custa R$ 40 + R$ 15 de embalagem/frete coparticipado (comissão 16%, Ads 4%, imposto 6%). Recalcule o novo preço no slider para garantir 18%+ de margem líquida abaixo de R$ 109,90!",
          productLabel: "Campeão Curva A (Preço Pós-MEI · Simples 6%)",
          productCost: 40,
          commissionPct: 16,
          fixedFee: 0,
          taxPct: 6,
          packagingAndShipping: 15,
          adsPct: 4,
          minPrice: 70,
          maxPrice: 125,
          step: 1,
          initialPrice: 88,
          targetMarginMinPct: 18,
          maxCompetitorPrice: 109.9,
          disclaimerNote: "Alíquota ilustrativa inicial do Anexo I do Simples Nacional: confirme sua faixa exata com o contador.",
          feedbackSuccess:
            "Migração no azul! Entre R$ 99 e R$ 109 você absorveu os 6% do Simples Nacional mantendo 18% a 24% de margem limpa e competitivo no mercado!",
          feedbackTooLow: "Sem reajustar o preço após entrar os 6% do Simples, abaixo de R$ 99 sua margem caiu para menos de 18%. Suba o slider!",
          feedbackTooHigh: "Passou o teto de R$ 109,90. Traga entre R$ 99 e R$ 109 para não perder conversão na virada!",
          productArt: "bottle",
        },
        {
          id: "m9-boss-a3",
          type: "client_chat",
          skillTag: "gestao",
          characterId: "distribuidora",
          characterName: "Distribuidora Real",
          characterRole: "Oferta de grande lote no fechamento",
          contextBanner: "Decisão de caixa · Oferta de 500 unidades",
          rounds: [
            {
              id: "b9-d1",
              incomingMessage: "Tenho 500 garrafas disponíveis com 12% de desconto se você pagar tudo à vista hoje (R$ 14.000). Topa fechar?",
              options: [
                {
                  id: "b9do3",
                  text: "Vou pegar empréstimo pessoal a 8% ao mês pra aproveitar os 12% de desconto!",
                  isCorrect: false,
                  characterReaction: "Em 2 meses os juros do empréstimo já comeram todo o desconto e ainda sobraram parcelas!",
                  feedback: "Nunca troque capital de giro saudável por juros caros de banco para comprar lote grande.",
                },
                {
                  id: "b9do2",
                  text: "Fechado à vista! Mesmo deixando só R$ 500 no banco, 12% off não dá pra recusar!",
                  isCorrect: false,
                  characterReaction: "Pix recebido, obrigado pela preferência!",
                  feedback:
                    "Na segunda vencem ERP, embalagem e impostos, e a conta entra no cheque especial. Desconto nenhum compensa zerar o caixa operacional da empresa.",
                },
                {
                  id: "b9do1",
                  text: "Se eu pagar R$ 14.000 à vista hoje travo meu capital de giro. Consigo fechar as 500 parceladas em 30/60/90 dias, ou levo 200 unidades agora com condição justa!",
                  isCorrect: true,
                  characterReaction: "Justo! Como vocês pagam sempre em dia, vamos fechar 250 unidades com 8% off em 30/60 dias!",
                  feedback: "Decisão de CFO! Você conseguiu desconto + prazo sem sufocar o fluxo de caixa.",
                },
              ],
            },
          ],
        },
        {
          id: "m9-boss-a4",
          type: "quiz",
          skillTag: "gestao",
          question: "Fechamento concluído: sobraram R$ 4.500 de lucro líquido limpo no mês! Qual é a divisão mais profissional e sustentável desse resultado?",
          options: [
            "Transferir os R$ 4.500 inteiros para a conta pessoal e comemorar",
            "Reinvestir tudo em Ads para crescer mais rápido no mês que vem",
            "Deixar tudo na conta da loja e tirar dinheiro só quando precisar",
            "Dividir com critério: pró-labore fixo combinado, uma fatia para a reserva da empresa e o resto em estoque do campeão Curva A",
          ],
          correctIndex: 3,
          feedbackCorrect:
            "Medalha Loja Profissional conquistada! Pró-labore + reserva + reinvestimento em campeões formam o tripé de qualquer empresa sólida!",
          feedbackWrong:
            "Separar o lucro em 3 potes (pró-labore fixo, reserva da empresa e reinvestimento no Curva A) é o que faz a loja crescer ano após ano sem quebrar.",
        },
      ],
    },
  ],
};
