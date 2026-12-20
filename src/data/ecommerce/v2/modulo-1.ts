/**
 * MÓDULO 1 · PRODUTO, DEMANDA E FORNECEDORES (Beta 2.0 · Sprint 3B)
 * Escrito no formato 2.0 (ver src/lib/content/v2.ts). Junta o rascunho do
 * Claude com o phase1.ts do spec, já com as correções da revisão
 * (docs/revisao-phase1.md). Quem converte para o motor é
 * src/data/ecommerce/modulo-1.ts, que também encaixa a aula antiga
 * "Negociando com Fornecedor" (id 2-5) como aula 1.4.
 * Valores são EXEMPLOS didáticos.
 */
import type { V2Module } from "@/lib/content/v2";

export const MODULE_1: V2Module = {
  id: "m1",
  phaseId: "phase-1",
  order: 1,
  title: "Módulo 1 · Produto, Demanda e Fornecedores",
  subtitle: "Escolha o que vende de verdade e compre bem sem travar seu caixa",
  access: "free",
  lessons: [
    // ------------------------------------------------------------------ 1.1
    {
      id: "lesson-1-1",
      code: "1.1",
      title: "Produto Certo e Demanda Real",
      takeaway: "Produto bom pra começar passa nos 4 testes e tem gente procurando o ano inteiro, longe da guerra de preço.",
      xpReward: 50,
      estimatedMinutes: 5,
      kind: "lesson",
      activities: [
        {
          id: "m1-1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Escolha de Produto",
          headline: "O produto certo facilita todo o resto",
          paragraphs: [
            "Antes de pensar em anúncio ou preço, vem a pergunta: **o que vender?** Um produto mal escolhido dá prejuízo mesmo com a melhor foto do mundo.",
            "Pra começar, procure um produto que passe em **4 testes**. Se falhar em um, pense duas vezes.",
          ],
          visualCard: {
            kind: "checklist",
            title: "Os 4 testes do produto iniciante",
            items: [
              { title: "Leve e pequeno", subtitle: "Frete barato e embalagem simples" },
              { title: "Resistente", subtitle: "Não quebra nem estraga no caminho" },
              { title: "Sem burocracia", subtitle: "Não exige registro na Anvisa, selo do Inmetro nem homologação da Anatel" },
              { title: "Margem de sobra", subtitle: "Dá pra vender por pelo menos 2,5 vezes o custo" },
            ],
          },
          callout: {
            type: "shortcut",
            body: "Comece com produtos de **R$ 40 a R$ 150**. Muito baratos, a taxa fixa come o lucro; muito caros, prendem dinheiro demais em estoque.",
          },
        },
        {
          id: "m1-1-a2",
          type: "visual_battle",
          skillTag: "basico",
          prompt: "Você tem R$ 1.500 pra começar. Qual produto passa nos 4 testes?",
          optionA: {
            id: "A",
            label: "Produto A",
            title: "Luminária de vidro",
            details: ["Custa R$ 60 e vende por R$ 129", "Pesa 2,5 kg numa caixa grande", "Vidro: quebra fácil no transporte"],
            highlightMetric: "Frete alto + risco de quebra",
          },
          optionB: {
            id: "B",
            label: "Produto B",
            title: "Garrafa térmica de inox",
            details: ["Custa R$ 25 e vende por R$ 69,90", "Pesa 400 g", "Inox: aguenta queda e calor"],
            highlightMetric: "Frete baixo + zero quebra",
          },
          correctOption: "B",
          feedbackCorrect: "Isso! Leve, resistente e vendida por quase 3 vezes o custo: a garrafa deixa margem e não volta quebrada.",
          feedbackWrong: "A luminária até tem um preço bom, mas pesa, ocupa espaço e quebra. Frete caro e devolução por avaria comem a margem que sobraria.",
        },
        {
          id: "m1-1-a3",
          type: "quiz",
          skillTag: "basico",
          question: "Qual destes produtos precisa de uma autorização antes de ir pro marketplace?",
          options: ["Capinha de celular de silicone", "Organizador de gaveta", "Carregador de celular turbo", "Ecobag de algodão"],
          correctIndex: 2,
          feedbackCorrect: "Isso! Carregador precisa de homologação da Anatel. Sem o código no anúncio, o marketplace pode derrubar a venda.",
          feedbackWrong:
            "Carregadores e aparelhos com Bluetooth ou Wi-Fi precisam de homologação da Anatel. Capinha, organizador e ecobag não pedem autorização especial.",
          callout: {
            type: "warning",
            body: "Cosméticos (Anvisa), brinquedos (Inmetro) e eletrônicos com rádio ou carregador (Anatel) têm regras próprias. **Comece pelo simples** e deixe esses para quando tiver estrutura.",
          },
        },
        {
          id: "m1-1-a4",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Demanda",
          headline: "Venda o que o cliente já procura",
          paragraphs: [
            "Um dos maiores erros de quem começa é escolher produto pelo gosto pessoal, ou copiar o item mais barato do momento, onde 400 vendedores brigam por R$ 1 de lucro.",
            "Produto bom tem **procura o ano inteiro**, resolve um problema claro e deixa margem depois das taxas.",
          ],
          visualCard: {
            kind: "comparison",
            title: "Armadilha × Produto saudável",
            items: [
              { title: "Guerra de preço", subtitle: "Item genérico barato, centenas de anúncios iguais e margem abaixo de 5%", highlight: "Fuja daqui" },
              { title: "Demanda saudável", subtitle: "Busca frequente, concorrência moderada e preço que aguenta a taxa fixa", highlight: "Caminho certo" },
            ],
          },
          callout: {
            type: "warning",
            body: "Entrar num produto em que o líder já vende quase pelo custo só faz você **empatar dinheiro** e perder tempo embalando pacote.",
          },
        },
        {
          id: "m1-1-a5",
          type: "quiz",
          skillTag: "basico",
          question: "Antes de investir, qual destes sinais mostra que um produto tem procura de verdade?",
          options: [
            "Vendas recentes em vários anúncios e clientes fazendo perguntas",
            "Nenhum concorrente vendendo: um mercado inteiro só pra você",
            "Um vídeo que viralizou ontem, sem histórico de busca antes",
            "Um campeão com milhares de vendas, mas a R$ 14,90",
          ],
          correctIndex: 0,
          feedbackCorrect: "Exato! Vendas recentes e perguntas ativas provam que existe comprador disposto a pagar hoje, sem você precisar inventar moda.",
          feedbackWrong:
            "Sem ninguém vendendo, muitas vezes não é oportunidade, é falta de procura. Viral de um dia some rápido, e a R$ 14,90 a taxa fixa come o lucro. Procure vendas recentes e perguntas ativas.",
        },
        {
          id: "m1-1-a6",
          type: "quiz",
          skillTag: "basico",
          question: "Março, logo depois do Carnaval. Um fornecedor oferece 200 fantasias com 50% de desconto. O que você deve pensar primeiro?",
          options: [
            "Que é uma pechincha e vale comprar tudo",
            "Que dá pra vender bem no Dia das Mães",
            "Que fantasia vende igual o ano inteiro",
            "Que a procura despencou e só volta perto do próximo Carnaval",
          ],
          correctIndex: 3,
          feedbackCorrect:
            "Exato! Produto sazonal tem hora pra vender. Pra começar, prefira produtos **perenes**, que giram todo mês e não prendem seu dinheiro.",
          feedbackWrong:
            "Fantasia é produto sazonal: a procura explode antes do Carnaval e some depois. O desconto existe porque o fornecedor também quer se livrar do estoque parado.",
          callout: {
            type: "shortcut",
            body: "No **Google Trends** (gratuito) você vê em quais meses a procura por um produto sobe e desce.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 1.2
    {
      id: "lesson-1-2",
      code: "1.2",
      title: "Espionando a Concorrência",
      takeaway: "As avaliações de 1 a 3 estrelas do concorrente são um mapa gratuito do que melhorar para vender mais sem baixar o preço.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m1-2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Pesquisa Inteligente",
          headline: "O ouro está nas notas de 1 a 3 estrelas do rival",
          paragraphs: [
            "Você não precisa adivinhar o que o cliente quer: abra os 3 anúncios mais vendidos do seu nicho e leia as **avaliações negativas** e as **perguntas**.",
            "Cada reclamação repetida do concorrente (manual confuso, caixa amassada, falta de medida nas fotos) é uma oportunidade pronta para o seu anúncio brilhar.",
          ],
          visualCard: {
            kind: "checklist",
            title: "O que investigar no anúncio líder",
            items: [
              { title: "Notas de 1 a 3 estrelas", subtitle: "Mostram defeitos de embalagem, de qualidade ou expectativa quebrada" },
              { title: "Perguntas repetidas", subtitle: "Revelam informações que faltam nas fotos e na descrição" },
              { title: "Kit ou variação faltando", subtitle: "Clientes pedindo “tem com 2 unidades?” ou “tem na cor preta?”" },
            ],
          },
          callout: {
            type: "shortcut",
            body: "Ler 20 avaliações negativas do concorrente em 5 minutos vale mais do que semanas tentando adivinhar como se diferenciar.",
          },
        },
        {
          id: "m1-2-a2",
          type: "xray",
          skillTag: "anuncios",
          scenarioType: "listing",
          prompt:
            "Raio-X do Concorrente: você abriu o anúncio líder de uma luminária de mesa. Toque nas 3 brechas que você pode resolver para conquistar os clientes dele!",
          headerTitle: "Anúncio Líder · Luminária LED Touch",
          headerSubtitle: "Toque nos 3 pontos fracos deixados pelo concorrente",
          requiredErrors: 3,
          zones: [
            {
              id: "c1",
              label: "Avaliação 5★ (Ana)",
              value: "“Luz forte e carregamento USB bem prático!”",
              isError: false,
              feedback: "Isso é ponto forte do produto: confirma que a demanda é boa, mas não é uma brecha.",
            },
            {
              id: "c2",
              label: "8 avaliações de 2★",
              value: "“Veio só num saquinho fino e chegou trincada”",
              isError: true,
              feedback: "Brecha 1! Embalar com proteção reforçada (plástico-bolha + caixa firme) e avisar isso no anúncio já gera confiança.",
            },
            {
              id: "c3",
              label: "Avaliação 5★ (Bruno)",
              value: "“Entrega rápida, chegou em 2 dias.”",
              isError: false,
              feedback: "Ponto positivo da logística do rival, não é falha para explorar.",
            },
            {
              id: "c4",
              label: "12 perguntas no anúncio",
              value: "“Qual a altura exata? Cabe na escrivaninha?”",
              isError: true,
              feedback: "Brecha 2! Faltou foto com as medidas em centímetros. Uma foto técnica clara tira a dúvida e aumenta a conversão.",
            },
            {
              id: "c5",
              label: "6 avaliações de 3★",
              value: "“Manual só em chinês, demorei pra achar o botão de cor”",
              isError: true,
              feedback: "Brecha 3! Um mini guia em português (ou um QR code com vídeo) transforma reclamação em avaliação 5 estrelas.",
            },
            {
              id: "c6",
              label: "Preço do líder",
              value: "R$ 79,90 · +400 vendas no mês",
              isError: false,
              feedback: "Bom sinal: mercado aquecido e faixa de preço viável. Não é problema do anúncio.",
            },
          ],
          summaryCallout: {
            type: "takeaway",
            body: "Você não vence o líder sendo mais barato: vence **resolvendo as dores** que ele deixou escapar nas avaliações.",
          },
        },
        {
          id: "m1-2-a3",
          type: "visual_battle",
          skillTag: "precificacao",
          prompt:
            "O líder vende essa luminária a R$ 79,90 e a reclamação nº 1 é que ela chega trincada. Seu custo é R$ 34, e o canal cobra 16% + R$ 6 de taxa fixa, mais 6% de imposto. Como você entra na disputa?",
          optionA: {
            id: "A",
            label: "Estratégia A",
            title: "Kit Chega Inteiro a R$ 89,90",
            details: ["Caixa reforçada + plástico-bolha (+R$ 4)", "Foto com medidas e guia em português", "Resolve as 3 brechas do líder"],
            highlightMetric: "R$ 89,90 · 26% de margem",
          },
          optionB: {
            id: "B",
            label: "Estratégia B",
            title: "Cortar o preço para R$ 59,90",
            details: ["Mesma embalagem fraca do líder", "Sobram só R$ 3,72 por venda", "Uma devolução apaga o lucro de várias vendas"],
            highlightMetric: "R$ 59,90 · 6% de margem",
          },
          correctOption: "A",
          feedbackCorrect:
            "Jogada de mestre! Você gastou R$ 4 em proteção, cobrou R$ 10 a mais que o líder e saiu da guerra de preço resolvendo a dor que os clientes dele reclamam.",
          feedbackWrong:
            "Cortar R$ 20 no preço derruba a margem para 6% e mantém o problema da luminária trincada. Resolver a reclamação nº 1 deixa você cobrar até mais que o líder.",
        },
        {
          id: "m1-2-a4",
          type: "quiz",
          skillTag: "basico",
          question:
            "Você pesquisou um liquidificador de marca famosa: a própria fábrica vende 600 unidades por mês, quase pelo preço que você pagaria no atacado. Qual a decisão inteligente?",
          options: [
            "Comprar 50 unidades e vender no zero a zero até ganhar avaliações",
            "Vender R$ 5 abaixo da fábrica para aparecer primeiro na busca",
            "Partir para outro produto, ou vender um acessório que a fábrica não oferece",
            "Comprar um lote maior para chegar num custo parecido com o da fábrica",
          ],
          correctIndex: 2,
          feedbackCorrect: "Exato! Saber dizer “não” para um produto sem espaço de margem é uma das maiores habilidades do vendedor profissional.",
          feedbackWrong:
            "Ninguém vence a fábrica vendendo o mesmo item idêntico: ela sempre vai ter custo menor que o seu. Escolha batalhas em que dá pra se diferenciar e lucrar.",
        },
        {
          id: "m1-2-a5",
          type: "order_steps",
          skillTag: "basico",
          prompt: "Coloque na ordem certa o roteiro de validação antes de gastar seu dinheiro em estoque:",
          correctOrder: [
            "Pesquisar produtos com buscas e vendas reais",
            "Analisar concorrentes e reclamações dos clientes",
            "Simular o preço com todas as taxas e a margem",
            "Fazer uma compra-teste pequena para validar",
          ],
          feedbackCorrect: "Perfeito! Validar a procura e fazer a conta no papel antes de abrir a carteira evita a maioria dos encalhes.",
          feedbackWrong:
            "Pense na proteção do caixa: primeiro você confirma a procura e analisa os rivais, depois faz a conta da margem e só por último compra o lote-teste.",
        },
      ],
    },

    // ------------------------------------------------------------------ 1.3
    {
      id: "lesson-1-3",
      code: "1.3",
      title: "Fornecedor Confiável",
      takeaway: "Fornecedor bom tem CNPJ ativo, emite nota fiscal, repõe rápido e troca peça com defeito. Preço baixo demais é sinal de alerta.",
      xpReward: 50,
      estimatedMinutes: 5,
      kind: "lesson",
      activities: [
        {
          id: "m1-3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Fornecedores",
          headline: "Onde comprar para revender",
          paragraphs: [
            "Quanto mais perto da origem você compra (atacado → distribuidora → importadora ou fábrica), melhor fica o seu custo. Mas o **pedido mínimo**, a menor quantidade que eles aceitam vender, também sobe.",
            "No começo, você não precisa importar um contêiner: atacadistas e distribuidoras nacionais aceitam pedidos menores para você validar seus campeões.",
          ],
          visualCard: {
            kind: "breakdown",
            title: "A escada de fornecedores",
            items: [
              { title: "1. Atacado local e polos comerciais", highlight: "Lote pequeno", subtitle: "Bom para os primeiros testes (exija sempre nota)" },
              { title: "2. Distribuidoras oficiais", highlight: "Melhor equilíbrio", subtitle: "Nota fiscal, reposição previsível e garantia" },
              { title: "3. Importadoras e fábricas", highlight: "Menor custo", subtitle: "Pedido mínimo alto: ideal quando o produto já gira forte" },
            ],
          },
          callout: {
            type: "translate",
            glossaryTermId: "b2c-b2b-d2c",
            body: "Comprar de atacado ou distribuidora com o seu CNPJ é uma compra **B2B** (de empresa para empresa). É o que libera tabela de revenda e nota fiscal.",
          },
        },
        {
          id: "m1-3-a2",
          type: "xray",
          skillTag: "gestao",
          scenarioType: "listing",
          prompt: "Raio-X do Fornecedor: você achou esta oferta numa rede social. Toque nos 3 sinais de golpe ou de dor de cabeça.",
          headerTitle: "Oferta · Fones e Acessórios Atacado",
          headerSubtitle: "Encontre os 3 sinais de alerta",
          requiredErrors: 3,
          zones: [
            {
              id: "preco",
              label: "Preço",
              value: "Fone Bluetooth a R$ 9 (no atacado sai por R$ 35)",
              isError: true,
              feedback: "Erro 1! Preço quatro vezes abaixo do mercado é o sinal clássico de golpe ou de produto falsificado.",
            },
            {
              id: "pedido",
              label: "Pedido mínimo",
              value: "A partir de 20 unidades",
              isError: false,
              feedback: "Esse está ok: pedido mínimo baixo é normal no atacado e ótimo pra uma compra-teste.",
            },
            {
              id: "pagamento",
              label: "Pagamento",
              value: "Só PIX adiantado, numa conta de pessoa física",
              isError: true,
              feedback: "Erro 2! Empresa séria recebe na conta da empresa (CNPJ). PIX adiantado pra pessoa física é o risco de pagar e não receber nada.",
            },
            {
              id: "amostra",
              label: "Amostra",
              value: "Envia 1 amostra antes do pedido",
              isError: false,
              feedback: "Esse está ok, e é um ótimo sinal: amostra deixa você conferir a qualidade antes de comprar o lote.",
            },
            {
              id: "nota",
              label: "Nota fiscal",
              value: "“Sem nota sai mais barato”",
              isError: true,
              feedback: "Erro 3! Sem nota você não prova a origem da mercadoria, e o marketplace pode exigir. Produto sem nota é problema garantido.",
            },
            {
              id: "prazo",
              label: "Prazo de envio",
              value: "Despacha em até 3 dias úteis",
              isError: false,
              feedback: "Esse está ok: prazo claro e curto ajuda você a repor o estoque sem ficar sem produto.",
            },
          ],
          summaryCallout: {
            type: "warning",
            body: "Antes de pagar, consulte o **CNPJ** do fornecedor no site da Receita Federal (precisa estar ativo) e procure o nome dele no **Reclame Aqui**.",
          },
        },
        {
          id: "m1-3-a3",
          type: "visual_battle",
          skillTag: "gestao",
          prompt: "Você recebeu duas cotações para o mesmo organizador (vendido a R$ 89,90). Qual fornecedor protege de verdade a sua loja?",
          optionA: {
            id: "A",
            label: "Fornecedor A",
            title: "R$ 32,00 por unidade",
            details: ["Emite nota fiscal no seu CNPJ", "Troca na hora peça que chega avariada", "Reposição garantida em 5 dias úteis"],
            highlightMetric: "R$ 32 · Com nota",
          },
          optionB: {
            id: "B",
            label: "Fornecedor B",
            title: "R$ 30,00 por unidade",
            details: ["Não emite nota fiscal", "Não aceita troca de item com defeito", "Reposição demora 25 dias úteis"],
            highlightMetric: "R$ 30 · Sem nota",
          },
          correctOption: "A",
          feedbackCorrect:
            "Decisão profissional! R$ 2 de diferença não pagam um envio travado por falta de nota, nem 20 dias de anúncio parado esperando reposição.",
          feedbackWrong:
            "O barato sai caro: sem nota você trava o crescimento e pode ter envios bloqueados, e 25 dias de reposição derrubam o anúncio campeão.",
        },
        {
          id: "m1-3-a4",
          type: "client_chat",
          skillTag: "gestao",
          characterId: "distribuidora",
          characterName: "Distribuidora Real",
          characterRole: "Fornecedora · atacado de casa e acessórios",
          contextBanner: "Primeiro contato com um fornecedor novo. Faça as perguntas certas para ser levado a sério e fechar uma compra segura.",
          rounds: [
            {
              id: "contato",
              incomingMessage: "Olá! Aqui é da Distribuidora Real. Trabalhamos com linha casa e organização no atacado. Como posso ajudar?",
              options: [
                {
                  id: "contato-a",
                  text: "Oi, quanto custa tudo? Me manda foto de tudo que vocês têm aí.",
                  isCorrect: false,
                  characterReaction: "Temos mais de 4.000 itens no catálogo... fica difícil passar preço assim. Qual linha você procura?",
                  feedback: "Mensagem genérica demais faz o vendedor achar que você é só curioso, e o seu atendimento fica pra depois.",
                },
                {
                  id: "contato-b",
                  text: "Olá! Tenho CNPJ e vendo em marketplaces. Busco organizadores de geladeira: pode mandar a tabela, o pedido mínimo e o prazo de entrega?",
                  isCorrect: true,
                  characterReaction: "Perfeito! Já envio nossa tabela de revenda: pedido mínimo de R$ 600, nota fiscal inclusa e entrega em 4 dias úteis.",
                  feedback: "Abordagem profissional! Ir direto ao produto, informar o CNPJ e perguntar pedido mínimo e prazo abre portas no atacado.",
                },
                {
                  id: "contato-c",
                  text: "Vocês vendem 1 unidade só, sem nota, pra eu ver se consigo vender primeiro?",
                  isCorrect: false,
                  characterReaction: "Desculpa, aqui só atendemos atacado com nota fiscal.",
                  feedback: "Distribuidora trabalha com pedido mínimo e nota fiscal. Pedir 1 peça sem nota queima seu filme logo no primeiro contato.",
                },
              ],
            },
            {
              id: "garantias",
              incomingMessage: "O kit organizador sai a R$ 32 na caixa com 20 unidades (R$ 640). Posso gerar o pedido?",
              options: [
                {
                  id: "garantias-a",
                  text: "Pode gerar! Só antes: se alguma peça chegar trincada, como funciona a troca? E vocês têm esse item sempre em estoque?",
                  isCorrect: true,
                  characterReaction: "Avaria avisada em até 7 dias a gente repõe na hora! E esse item é de linha fixa, temos estoque o ano todo.",
                  feedback: "Brilhante! Combinar troca de avarias e reposição antes de pagar evita surpresa depois que a caixa chega.",
                },
                {
                  id: "garantias-b",
                  text: "Fechado, manda a chave PIX que eu pago agora, sem precisar de nada por escrito.",
                  isCorrect: false,
                  characterReaction: "Certo, gerando a cobrança!",
                  feedback: "Antes de pagar, confirme a troca de peças com defeito e a reposição, e guarde o pedido por escrito.",
                },
                {
                  id: "garantias-c",
                  text: "R$ 32 tá caro demais. Faz por R$ 15 que semana que vem eu compro mil.",
                  isCorrect: false,
                  characterReaction: "Impossível, R$ 15 é abaixo do nosso custo. Quando tiver volume de verdade, podemos rever de 3% a 5%.",
                  feedback: "Promessa exagerada de volume na 1ª compra tira sua credibilidade. Desconto maior se negocia com histórico real de recompra.",
                },
              ],
            },
          ],
          callout: {
            type: "takeaway",
            body: "Fornecedor bom: **CNPJ ativo, nota fiscal, reposição rápida e troca de avarias combinada**. Se faltar um desses, desconfie.",
          },
        },
        {
          id: "m1-3-a5",
          type: "quiz",
          skillTag: "precificacao",
          question:
            "Num outro fornecedor, você comprou 20 garrafas a R$ 27 e pagou R$ 60 de frete pra elas chegarem até você. Quanto custa, de verdade, cada garrafa?",
          options: ["R$ 27", "R$ 30", "R$ 33", "R$ 87"],
          correctIndex: 1,
          feedbackCorrect: "Na conta! R$ 60 ÷ 20 = R$ 3 de frete por garrafa. O custo real é R$ 30, e é ele que entra na conta do preço.",
          feedbackWrong:
            "O frete do fornecedor também é custo, dividido pelas unidades: R$ 60 ÷ 20 garrafas = R$ 3 por unidade. Custo real: R$ 27 + R$ 3 = R$ 30.",
          callout: {
            type: "takeaway",
            body: "**Custo real** = preço da peça + frete do fornecedor dividido pelas unidades. É esse número que vai pro cálculo do preço de venda.",
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 1.5 (a 1.4 é a aula antiga 2-5)
    {
      id: "lesson-1-5",
      code: "1.5",
      title: "Compra-Teste e Estoque Inicial",
      takeaway: "Divida o capital inicial em 3 a 5 produtos-teste e guarde reserva para repor rápido o campeão que girar primeiro.",
      xpReward: 50,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m1-5-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Capital Inteligente",
          headline: "Nunca coloque todas as fichas num produto só",
          paragraphs: [
            "Mesmo com a pesquisa bem feita, quem decide qual produto vira campeão é o mercado. Por isso, vendedores experientes começam com uma **compra-teste**.",
            "Você testa poucos lotes de 3 a 5 produtos e guarda de **20% a 30% do caixa** para repor na hora o primeiro que decolar.",
          ],
          visualCard: {
            kind: "breakdown",
            title: "Exemplo com R$ 1.500 iniciais",
            items: [
              { title: "4 produtos-teste em lotes pequenos", highlight: "R$ 1.000" },
              { title: "Caixas, fita, plástico-bolha e etiquetas", highlight: "R$ 150" },
              { title: "Reserva para repor o campeão", highlight: "R$ 350", badge: "Caixa estratégico" },
            ],
          },
          callout: {
            type: "translate",
            glossaryTermId: "compra-teste",
            body: "**Compra-teste** é comprar lotes pequenos de poucos produtos para descobrir na prática qual gira mais rápido, antes de comprar grande.",
          },
        },
        {
          id: "m1-5-a2",
          type: "visual_battle",
          skillTag: "gestao",
          prompt: "Você juntou R$ 1.500 para começar. Qual divisão do dinheiro dá muito mais chance de acerto?",
          optionA: {
            id: "A",
            label: "Divisão A",
            title: "Tudo num único item",
            details: ["100 unidades de 1 produto nunca testado", "R$ 0 para embalagens ou reposição", "Se não girar, o caixa inteiro fica travado"],
            highlightMetric: "Risco máximo",
          },
          optionB: {
            id: "B",
            label: "Divisão B",
            title: "Compra-teste + reserva",
            details: ["4 produtos pesquisados, em lotes pequenos", "Embalagens já previstas na conta", "Caixa pronto para repor o primeiro campeão"],
            highlightMetric: "Risco controlado",
          },
          correctOption: "B",
          feedbackCorrect: "Perfeito! Se 1 ou 2 dos 4 produtos virarem campeões, você usa a reserva para dobrar a aposta no que já provou que vende.",
          feedbackWrong: "Apostar tudo num item sem teste é roleta com o seu caixa. Espalhar em 3 a 5 testes reduz muito o risco de encalhe.",
        },
        {
          id: "m1-5-a3",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "Antes de fechar a compra-teste de um moedor de café (custo R$ 35), veja se a conta fecha: canal com 16% de comissão, R$ 6 de taxa fixa, 6% de imposto e R$ 3 de embalagem. Chegue a pelo menos 20% de margem sem passar o líder (R$ 89,90).",
          productLabel: "Moedor de Café Manual",
          productArt: "grinder",
          productCost: 35,
          commissionPct: 16,
          fixedFee: 6,
          taxPct: 6,
          packagingAndShipping: 3,
          minPrice: 50,
          maxPrice: 110,
          step: 1,
          initialPrice: 65,
          targetMarginMinPct: 20,
          maxCompetitorPrice: 89.9,
          competitorLabel: "Preço do líder",
          disclaimerNote: "Taxas de exemplo: sempre confira a tabela atual do seu canal.",
          feedbackSuccess: "Aprovado para a compra-teste! Entre R$ 76 e R$ 89 você passa de 20% de margem e ainda fica abaixo do líder.",
          feedbackTooLow: "Nesse preço a margem fica abaixo de 20%. A conta só fecha a partir de uns R$ 76.",
          feedbackTooHigh: "A margem ficou ótima, mas você passou o preço do líder (R$ 89,90). Fique entre R$ 76 e R$ 89 para continuar competitivo.",
        },
        {
          id: "m1-5-a4",
          type: "quiz",
          skillTag: "gestao",
          question:
            "Duas semanas depois da compra-teste: o Produto 1 esgotou (12 vendas!), o Produto 2 vendeu 4 e os Produtos 3 e 4 não saíram. O que fazer com a reserva de R$ 350?",
          options: [
            "Repor já o Produto 1 e melhorar foto e título dos Produtos 3 e 4",
            "Comprar mais dos Produtos 3 e 4, pra terem estoque e aparecerem mais",
            "Dividir a reserva igualmente entre os 4 produtos, pra ser justo",
            "Guardar a reserva e esperar os Produtos 3 e 4 venderem primeiro",
          ],
          correctIndex: 0,
          feedbackCorrect: "Visão de negócio! Nunca deixe o campeão zerar: é ele que paga as contas e financia os próximos testes.",
          feedbackWrong: "No e-commerce, o dinheiro vai onde já existe tração: reponha o Produto 1 na hora, antes que ele zere e perca posição na busca.",
          callout: {
            type: "takeaway",
            body: "A compra-teste mostra rápido o que o mercado ama. Esgotou? **Reponha antes de zerar!**",
          },
        },
      ],
    },

    // ------------------------------------------------------------ CHEFÃO
    {
      id: "boss-1",
      code: "Chefão",
      title: "Primeira Compra sem Enrosco",
      takeaway: "Você escolheu o produto, achou as brechas do concorrente, negociou com a Distribuidora Real e validou a margem antes de comprar.",
      xpReward: 150,
      estimatedMinutes: 5,
      kind: "boss",
      bossConfig: {
        startReputationPct: 50,
        winReputationPct: 70,
        correctDeltaPct: 15,
        wrongDeltaPct: -15,
        medalId: "m1-compra-certeira",
        medalTitle: "Compra Certeira",
      },
      activities: [
        {
          id: "m1-boss-a0",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Chefão do Módulo 1",
          headline: "Hora de fechar sua primeira compra com R$ 2.000!",
          paragraphs: [
            "Você separou **R$ 2.000** para o primeiro estoque. O teste é completo: escolher o produto, achar as brechas do concorrente, negociar com a Distribuidora Real e validar o preço.",
            "Cada decisão certa sobe a reputação da loja em +15%; cada erro tira 15%. Você começa com 50% e precisa chegar a 70% para ganhar a medalha **Compra Certeira**.",
          ],
          callout: {
            type: "shortcut",
            body: "Lembre: **4 testes do produto**, brechas reais no concorrente, nota fiscal e reposição, margem validada e nunca 100% do caixa num item só.",
          },
        },
        {
          id: "m1-boss-a1",
          type: "quiz",
          skillTag: "basico",
          question: "Rodada 1 · Produto: qual destes você escolhe pra estrear?",
          options: [
            "Kit de taças de cristal: lindo, e vende por 2 vezes o custo",
            "Kit organizador de geladeira em acrílico: leve, resistente, vendido por 2,5 vezes o custo",
            "Perfume importado sem registro na Anvisa, com margem enorme",
            "Bicicleta ergométrica, com ticket alto de R$ 900",
          ],
          correctIndex: 1,
          feedbackCorrect: "Passou nos 4 testes: leve, resistente, sem burocracia e com margem. Estreia segura!",
          feedbackWrong:
            "Taça quebra, perfume sem registro é irregular e a bicicleta prende R$ 900 por unidade e custa uma fortuna de frete. O organizador passa nos 4 testes.",
        },
        {
          id: "m1-boss-a2",
          type: "xray",
          skillTag: "anuncios",
          scenarioType: "listing",
          prompt: "Rodada 2 · Concorrência: antes de comprar o kit organizador, faça o Raio-X do anúncio líder e toque nas 3 brechas reais.",
          headerTitle: "Concorrente · Kit 2 Organizadores de Geladeira",
          headerSubtitle: "Encontre os 3 pontos fracos exploráveis",
          requiredErrors: 3,
          zones: [
            {
              id: "b1z1",
              label: "Volume de vendas",
              value: "+300 vendas nos últimos 30 dias",
              isError: false,
              feedback: "Ótimo sinal de demanda aquecida, não é falha.",
            },
            {
              id: "b1z2",
              label: "11 avaliações de 2★",
              value: "“Veio solto na caixa, sem plástico-bolha, e chegou rachado”",
              isError: true,
              feedback: "Brecha 1! Proteção extra na embalagem elimina a maior reclamação do rival.",
            },
            {
              id: "b1z3",
              label: "9 perguntas repetidas",
              value: "“Serve em geladeira duplex pequena? Qual a medida?”",
              isError: true,
              feedback: "Brecha 2! Uma foto com largura, altura e profundidade em centímetros resolve essa dúvida na hora.",
            },
            {
              id: "b1z4",
              label: "Material",
              value: "Acrílico transparente lavável, livre de BPA",
              isError: false,
              feedback: "Característica positiva, padrão da categoria.",
            },
            {
              id: "b1z5",
              label: "7 clientes pedindo",
              value: "“Vocês têm o kit com tampa, pra não pegar cheiro?”",
              isError: true,
              feedback: "Brecha 3! Trazer a versão com tampa diferencia a sua oferta sem guerra de preço.",
            },
            {
              id: "b1z6",
              label: "Preço do líder",
              value: "R$ 84,90, com boas fotos de uso",
              isError: false,
              feedback: "Boa referência de preço teto para validar a sua margem.",
            },
          ],
        },
        {
          id: "m1-boss-a3",
          type: "client_chat",
          skillTag: "gestao",
          characterId: "distribuidora",
          characterName: "Distribuidora Real",
          characterRole: "Fornecedora · atacado de casa e acessórios",
          contextBanner: "Rodada 3 · Fornecedor: hora de fechar a compra-teste com segurança.",
          rounds: [
            {
              id: "lote",
              incomingMessage:
                "O kit organizador com tampa sai a R$ 32 na caixa com 20 (R$ 640). Mas se levar 60 hoje (R$ 1.800), faço R$ 30 cada! Qual você prefere?",
              options: [
                {
                  id: "lote-a",
                  text: "Levo as 60 por R$ 1.800! R$ 2 de desconto é imperdível, mesmo usando quase todo o meu caixa.",
                  isCorrect: false,
                  characterReaction: "Fechado! Só aviso: se demorar a girar, não aceitamos devolução de lote.",
                  feedback:
                    "Armadilha! Economizar R$ 2 travando R$ 1.800 num produto que você nem testou deixa você sem caixa para outros testes ou reposição.",
                },
                {
                  id: "lote-b",
                  text: "Pode mandar as 20 sem nota fiscal mesmo, pra sair mais barato.",
                  isCorrect: false,
                  characterReaction: "Não trabalhamos sem nota fiscal, e os marketplaces vão exigir assim que você crescer.",
                  feedback: "Nunca abra mão da nota para economizar trocados: isso trava envios e o crescimento da loja.",
                },
                {
                  id: "lote-c",
                  text: "Vamos fechar a caixa-teste de 20 a R$ 32, com nota fiscal. Se girar rápido, na próxima a gente fala de volume.",
                  isCorrect: true,
                  characterReaction: "Excelente! Pedido de 20 com nota fiscal, frete por nossa conta, entrega em 4 dias úteis e troca de avarias garantida.",
                  feedback: "Decisão de gestor! Você preservou R$ 1.360 do caixa para testar outros produtos, comprar embalagens e repor rápido.",
                },
              ],
            },
          ],
        },
        {
          id: "m1-boss-a4",
          type: "margin_slider",
          skillTag: "precificacao",
          mode: "free_slider",
          prompt:
            "Rodada 4 · Preço: kit a R$ 32 (frete pago pelo fornecedor) + R$ 3 de embalagem reforçada, num canal com 16% de comissão, R$ 6 de taxa fixa e 6% de imposto. Chegue a pelo menos 22% de margem sem passar o concorrente (R$ 84,90)!",
          productLabel: "Kit Organizador com Tampa",
          productArt: "organizer",
          productCost: 32,
          commissionPct: 16,
          fixedFee: 6,
          taxPct: 6,
          packagingAndShipping: 3,
          minPrice: 45,
          maxPrice: 105,
          step: 1,
          initialPrice: 60,
          targetMarginMinPct: 22,
          maxCompetitorPrice: 84.9,
          disclaimerNote: "Taxas de exemplo: sempre confira a tabela atual do seu canal.",
          feedbackSuccess: "Conta redonda! Entre R$ 74 e R$ 84 você entrega um produto melhor (com tampa e caixa reforçada) com 22% ou mais de lucro.",
          feedbackTooLow: "Ainda abaixo da meta de 22%. A conta só fecha a partir de uns R$ 74.",
          feedbackTooHigh: "Passou o preço do concorrente (R$ 84,90). Fique entre R$ 74 e R$ 84 para unir margem boa e venda rápida.",
        },
        {
          id: "m1-boss-a5",
          type: "quiz",
          skillTag: "gestao",
          question: "Rodada final · Caixa: você usou R$ 640 no kit e ainda tem R$ 1.360 dos R$ 2.000. Qual o destino mais inteligente para esse saldo?",
          options: [
            "Comprar mais 40 kits antes da primeira venda, pra pegar desconto de volume",
            "Investir tudo em logo profissional e caixas personalizadas, pra parecer grande",
            "Testar mais 1 produto com R$ 1.300 e deixar R$ 60 para embalagens",
            "Testar mais 2 produtos com R$ 750, separar R$ 200 de embalagens e guardar R$ 410",
          ],
          correctIndex: 3,
          feedbackCorrect: "Medalha merecida! Testes diversificados, embalagem garantida e reserva para acelerar o primeiro campeão.",
          feedbackWrong: "Lembre da compra-teste: espalhe em 3 a 4 produtos, preveja as embalagens e guarde reserva para repor quem vender primeiro.",
          callout: {
            type: "takeaway",
            title: "Módulo 1 concluído!",
            body: "Você conquistou a medalha **Compra Certeira**. No Módulo 2, você domina a formação de preço, as taxas ocultas e os kits.",
          },
        },
      ],
    },
  ],
};
