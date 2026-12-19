/**
 * MÓDULO 1 · PRODUTO, DEMANDA E FORNECEDORES (Beta 2.0 · Sprint 3B)
 * Escrito no formato 2.0 (ver src/lib/content/v2.ts). Quem converte para o
 * motor é src/data/ecommerce/modulo-1.ts, que também encaixa a aula antiga
 * "Negociando com Fornecedor" (id 2-5) como aula 1.4.
 * Valores são EXEMPLOS didáticos.
 */
import type { V2Module } from "@/lib/content/v2";

export const MODULE_1: V2Module = {
  id: "m1",
  phaseId: "phase-1",
  order: 1,
  title: "Módulo 1 · Produto, Demanda e Fornecedores",
  subtitle: "Escolher o que vender, provar a procura e comprar bem",
  access: "free",
  lessons: [
    // ------------------------------------------------------------------ 1.1
    {
      id: "lesson-1-1",
      code: "1.1",
      title: "Escolhendo o Produto Certo",
      takeaway: "Produto bom pra começar é leve, resistente, sem burocracia e com margem pra pagar as taxas.",
      xpReward: 30,
      estimatedMinutes: 4,
      kind: "lesson",
      activities: [
        {
          id: "m1-1-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Produto",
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
          badge: "Concorrência",
          headline: "Fuja da guerra de preço",
          paragraphs: [
            "Se o mesmo produto, da mesma marca, aparece em 300 anúncios iguais, quem vende é o mais barato. E o mais barato quase nunca lucra.",
            "Prefira produtos em que dá pra **se diferenciar**: um kit, uma cor que falta, uma foto melhor, um brinde útil. É a diferença que deixa você cobrar o preço certo.",
          ],
        },
        {
          id: "m1-1-a5",
          type: "quiz",
          skillTag: "basico",
          question: "Você achou um produto que passa nos 4 testes, mas já existem 300 anúncios idênticos. Qual é a jogada?",
          options: [
            "Vender R$ 1 mais barato que todo mundo",
            "Copiar as fotos do anúncio que mais vende",
            "Montar uma versão diferente, como um kit ou uma cor que falta, e cobrar o preço certo",
            "Desistir e escolher outro produto qualquer",
          ],
          correctIndex: 2,
          feedbackCorrect: "Visão de vendedor! Com uma oferta diferente você sai da comparação direta de preço.",
          feedbackWrong:
            "Brigar por R$ 1 derruba a sua margem, e copiar fotos pode derrubar o anúncio por denúncia. Diferencie a oferta: kit, cor, tamanho ou brinde.",
        },
      ],
    },

    // ------------------------------------------------------------------ 1.2
    {
      id: "lesson-1-2",
      code: "1.2",
      title: "Demanda: o Produto Vende?",
      takeaway: "Antes de comprar estoque, prove que existe gente procurando, e teste com pouco.",
      xpReward: 30,
      estimatedMinutes: 5,
      kind: "lesson",
      activities: [
        {
          id: "m1-2-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Demanda",
          headline: "Gostar do produto não prova que ele vende",
          paragraphs: [
            "O erro mais caro de quem começa é comprar o que **você** acha lindo. O cliente não compra o seu gosto: compra o que está procurando.",
            "Demanda é isso, **gente procurando** o produto. E dá pra medir antes de gastar um real em estoque.",
          ],
          visualCard: {
            kind: "checklist",
            title: "3 lugares pra medir a demanda",
            items: [
              { title: "Barra de busca do marketplace", subtitle: "Digite o produto e veja as sugestões: elas mostram o que o povo procura" },
              { title: "Lista de mais vendidos", subtitle: "Mostra o que já está girando na categoria" },
              { title: "Vendas dos concorrentes", subtitle: "Muitos anúncios mostram quantas unidades já saíram" },
            ],
          },
        },
        {
          id: "m1-2-a2",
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
          feedbackCorrect: "Exato! Produto sazonal tem hora pra vender. Comprar fora de época prende o seu dinheiro por quase um ano.",
          feedbackWrong:
            "Fantasia é produto sazonal: a procura explode antes do Carnaval e some depois. O desconto existe porque o fornecedor também quer se livrar do estoque parado.",
          callout: {
            type: "shortcut",
            body: "No **Google Trends** (gratuito) você vê em quais meses a procura por um produto sobe e desce.",
          },
        },
        {
          id: "m1-2-a3",
          type: "visual_battle",
          skillTag: "basico",
          prompt: "Você pesquisou dois produtos no marketplace. Qual tem a melhor oportunidade?",
          optionA: {
            id: "A",
            label: "Produto A",
            title: "Fone de ouvido genérico",
            details: ["2.000 anúncios praticamente iguais", "Os mais vendidos custam R$ 19,90", "Concorrentes brigando no centavo"],
            highlightMetric: "Muita procura, mas saturado",
          },
          optionB: {
            id: "B",
            label: "Produto B",
            title: "Suporte de notebook dobrável",
            details: ["Aparece nas sugestões da busca", "Só 40 anúncios, vários com nota baixa", "Clientes reclamam que o suporte balança"],
            highlightMetric: "Procura + espaço pra fazer melhor",
          },
          correctOption: "B",
          feedbackCorrect: "Olho de garimpeiro! Procura alta, pouca oferta boa e uma reclamação clara: é só oferecer um suporte firme.",
          feedbackWrong:
            "No fone, com 2.000 anúncios iguais, vende quem cobra menos. No suporte, as reclamações dos concorrentes mostram exatamente o que fazer melhor.",
          callout: {
            type: "shortcut",
            body: "Leia as **avaliações de 1 e 2 estrelas** dos concorrentes: cada reclamação é uma ideia de produto melhor.",
          },
        },
        {
          id: "m1-2-a4",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Compra-teste",
          headline: "Teste com pouco antes de apostar alto",
          paragraphs: [
            "Mesmo com a pesquisa feita, só a venda prova a demanda. Por isso o primeiro pedido é uma **compra-teste**: poucas unidades de alguns produtos.",
            "O que girar rápido, você repõe em maior quantidade. O que encalhar, você liquida sem drama. Assim, um erro custa pouco.",
          ],
          callout: {
            type: "translate",
            glossaryTermId: "compra-teste",
            body: "**Compra-teste** é comprar poucas unidades de 3 a 5 produtos para ver na prática qual vende, antes de investir pesado.",
          },
        },
        {
          id: "m1-2-a5",
          type: "order_steps",
          skillTag: "gestao",
          prompt: "Coloque em ordem o caminho para validar um produto novo:",
          correctOrder: [
            "Pesquisar a procura na busca e nos mais vendidos",
            "Analisar os concorrentes e as reclamações deles",
            "Fazer a compra-teste com poucas unidades",
            "Medir quantas vendas saíram em 2 a 4 semanas",
            "Repor em maior quantidade o que girou",
          ],
          feedbackCorrect: "Método de profissional! Pesquisa (que é de graça) primeiro, dinheiro só depois que a venda provar.",
          feedbackWrong: "Primeiro se pesquisa, depois se testa com pouco e só então se compra volume. Inverter a ordem é apostar o caixa no escuro.",
        },
        {
          id: "m1-2-a6",
          type: "quiz",
          skillTag: "gestao",
          question: "Você tem R$ 1.500 para o primeiro estoque. Qual compra-teste é mais esperta?",
          options: [
            "100 unidades de um único produto, com o maior desconto",
            "10 unidades de 4 produtos diferentes e R$ 500 guardados pra repor",
            "1 unidade de 30 produtos diferentes",
            "Esperar juntar R$ 10 mil pra comprar tudo de uma vez",
          ],
          correctIndex: 1,
          feedbackCorrect: "Perfeito! Você testa 4 apostas com R$ 1.000 e ainda guarda R$ 500 pra repor o que vender primeiro.",
          feedbackWrong:
            "Tudo num produto só é aposta; 1 unidade de cada não mostra nada; esperar R$ 10 mil atrasa o aprendizado. Pouco de alguns, com reserva pra repor.",
        },
      ],
    },

    // ------------------------------------------------------------------ 1.3
    {
      id: "lesson-1-3",
      code: "1.3",
      title: "Fornecedor Confiável",
      takeaway: "Fornecedor bom tem CNPJ ativo, emite nota, manda amostra e cumpre prazo. Preço baixo demais é sinal de alerta.",
      xpReward: 30,
      estimatedMinutes: 5,
      kind: "lesson",
      activities: [
        {
          id: "m1-3-a1",
          type: "mentor_talk",
          speaker: "leo",
          badge: "Fornecedor",
          headline: "Onde comprar para revender",
          paragraphs: [
            "Os caminhos mais comuns são **atacadistas** (como os da 25 de Março e do Brás, em São Paulo), **distribuidoras**, **fábricas** e **importadoras**.",
            "Cada um tem um **pedido mínimo**: a menor quantidade que aceita vender. Fábrica costuma pedir muito; atacado e distribuidora, bem menos. Pra começar, esses dois são o caminho.",
          ],
          visualCard: {
            kind: "comparison",
            title: "De quem comprar",
            items: [
              { title: "Atacadista", subtitle: "Pedido mínimo baixo, bom pra testar", highlight: "Começo" },
              { title: "Distribuidora", subtitle: "Várias marcas, nota fiscal e entrega", highlight: "Começo" },
              { title: "Fábrica", subtitle: "Melhor preço, pedido mínimo alto", highlight: "Escala" },
            ],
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
          type: "client_chat",
          skillTag: "gestao",
          characterId: "distribuidora",
          characterName: "Distribuidora Real",
          characterRole: "Fornecedora · atacado de casa e acessórios",
          contextBanner: "Você quer fazer a compra-teste de garrafas térmicas. A Distribuidora Real respondeu sua mensagem.",
          rounds: [
            {
              id: "lote",
              incomingMessage: "Olá! Nosso pedido mínimo é de 100 garrafas a R$ 25 cada. Posso fechar?",
              options: [
                {
                  id: "lote-a",
                  text: "Fecha! Quanto mais, melhor.",
                  isCorrect: false,
                  characterReaction: "Perfeito, já separo as 100!",
                  feedback: "R$ 2.500 numa garrafa que você nem testou: é exatamente o risco que a compra-teste evita.",
                },
                {
                  id: "lote-b",
                  text: "É minha primeira compra. Consigo começar com 20, mesmo pagando um pouco mais por peça?",
                  isCorrect: true,
                  characterReaction: "Pra 20 unidades fica R$ 27 cada. Sem problema!",
                  feedback: "Boa! Pagar R$ 2 a mais por peça num lote pequeno é o preço de testar sem arriscar o caixa.",
                },
                {
                  id: "lote-c",
                  text: "100 é muito. Vou procurar outro fornecedor.",
                  isCorrect: false,
                  characterReaction: "Tudo bem... boa sorte!",
                  feedback: "Desistir sem negociar fecha uma porta boa. Pedir um lote menor, mesmo pagando um pouco mais, costuma funcionar.",
                },
              ],
            },
            {
              id: "garantias",
              incomingMessage: "Fechado em 20. O pagamento é por PIX, e emitimos nota fiscal no CNPJ da Distribuidora Real. Mais alguma dúvida?",
              options: [
                {
                  id: "garantias-a",
                  text: "Pode mandar sem nota, pra sair mais barato?",
                  isCorrect: false,
                  characterReaction: "Sem nota a gente não trabalha, tá?",
                  feedback: "Sem nota você não prova de onde veio o produto. E fornecedor sério nem aceita.",
                },
                {
                  id: "garantias-b",
                  text: "Tudo certo, já faço o PIX agora.",
                  isCorrect: false,
                  characterReaction: "Ótimo, aguardo o comprovante!",
                  feedback: "Pagar sem ver o produto é arriscado, mesmo com empresa séria. No primeiro pedido, peça amostra.",
                },
                {
                  id: "garantias-c",
                  text: "Antes de pagar, você me manda 1 amostra? Quero conferir a qualidade da garrafa.",
                  isCorrect: true,
                  characterReaction: "Claro! Mando hoje e chega em 3 dias.",
                  feedback: "Isso! Amostra é o seguro mais barato que existe: você confere tampa, vedação e acabamento antes do lote.",
                },
              ],
            },
            {
              id: "fechamento",
              incomingMessage: "E a amostra, chegou bem? Se fechar hoje, despachamos em 3 dias úteis.",
              options: [
                {
                  id: "fechamento-a",
                  text: "Chegou com a tampa rachada, mas pode mandar o lote assim mesmo.",
                  isCorrect: false,
                  characterReaction: "Ok, mandamos o lote.",
                  feedback: "Se a amostra veio com defeito, o lote pode vir igual. Reclame e peça uma nova antes de fechar.",
                },
                {
                  id: "fechamento-b",
                  text: "Chegou ótima! Fecho as 20 e já aviso: se girar bem, volto pra comprar todo mês.",
                  isCorrect: true,
                  characterReaction: "Combinado! Cliente que volta tem condição especial aqui.",
                  feedback: "Relação de longo prazo! Avisar que vai recomprar abre a porta pra desconto e prazo na próxima vez (é o assunto da aula 1.4).",
                },
                {
                  id: "fechamento-c",
                  text: "Chegou, mas vou esperar a Black Friday pra comprar.",
                  isCorrect: false,
                  characterReaction: "Tudo bem, até lá o preço pode mudar.",
                  feedback: "Adiar sem motivo atrasa o teste. A compra-teste existe justamente pra você aprender rápido.",
                },
              ],
            },
          ],
          callout: {
            type: "takeaway",
            body: "Fornecedor bom: **CNPJ ativo, nota fiscal, amostra e prazo claro**. Se faltar um desses, desconfie.",
          },
        },
        {
          id: "m1-3-a4",
          type: "quiz",
          skillTag: "precificacao",
          question: "Você comprou 20 garrafas a R$ 27 e pagou R$ 60 de frete pra elas chegarem até você. Quanto custa, de verdade, cada garrafa?",
          options: ["R$ 27", "R$ 28", "R$ 30", "R$ 33"],
          correctIndex: 2,
          feedbackCorrect: "Na conta! R$ 60 ÷ 20 = R$ 3 de frete por garrafa. O custo real é R$ 30, e é ele que entra na conta do preço.",
          feedbackWrong: "O frete do fornecedor também é custo: R$ 60 ÷ 20 garrafas = R$ 3 por unidade. Custo real: R$ 27 + R$ 3 = R$ 30.",
          callout: {
            type: "takeaway",
            body: "**Custo real** = preço da peça + frete do fornecedor dividido pelas unidades. É esse número que vai pro cálculo do preço de venda, no Módulo 2.",
          },
        },
      ],
    },

    // ------------------------------------------------------------ CHEFÃO
    {
      id: "boss-1",
      code: "Chefão",
      title: "Primeira Compra",
      takeaway: "Produto escolhido, demanda provada e fornecedor confiável: sua primeira compra foi certeira!",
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
          headline: "Sua primeira compra de verdade",
          paragraphs: [
            "Você tem **R$ 2.000** pra montar o primeiro estoque. Cada decisão certa sobe a reputação da loja em +15%; cada erro tira 15%.",
            "Você começa com 50% e precisa chegar a 70% pra ganhar a medalha **Compra Certeira**. Bora!",
          ],
          callout: {
            type: "shortcut",
            body: "Lembre dos 4 testes: **leve, resistente, sem burocracia e com margem**.",
          },
        },
        {
          id: "m1-boss-a1",
          type: "quiz",
          skillTag: "basico",
          question: "Rodada 1 · Produto: qual destes você escolhe pra estrear?",
          options: [
            "Kit de taças de cristal: lindo, e vende por 2 vezes o custo",
            "Perfume importado sem registro na Anvisa, com margem enorme",
            "Organizador de maquiagem de plástico resistente, leve, vendido por 3 vezes o custo",
            "Bicicleta ergométrica, com ticket alto de R$ 900",
          ],
          correctIndex: 2,
          feedbackCorrect: "Passou nos 4 testes: leve, resistente, sem burocracia e com margem. Estreia segura!",
          feedbackWrong:
            "Taça quebra, perfume sem registro é irregular e a bicicleta prende R$ 900 por unidade e custa uma fortuna de frete. O organizador passa nos 4 testes.",
        },
        {
          id: "m1-boss-a2",
          type: "visual_battle",
          skillTag: "gestao",
          prompt: "Rodada 2 · Demanda: o organizador aparece bem na busca. Como usar os R$ 2.000?",
          optionA: {
            id: "A",
            label: "Opção A",
            title: "Lote único",
            details: ["60 organizadores de uma cor só", "R$ 33 cada, com desconto", "Usa todo o caixa"],
            highlightMetric: "R$ 2.000 em 1 aposta",
          },
          optionB: {
            id: "B",
            label: "Opção B",
            title: "Compra-teste",
            details: ["40 organizadores em 3 cores", "R$ 35 cada", "R$ 600 guardados pra repor"],
            highlightMetric: "3 apostas + reserva",
          },
          correctOption: "B",
          feedbackCorrect: "Compra certeira! Você descobre qual cor gira e ainda tem caixa pra repor rápido.",
          feedbackWrong: "Com tudo numa cor só, se ela encalhar o caixa inteiro fica preso. A compra-teste mostra o que vende e guarda reserva.",
        },
        {
          id: "m1-boss-a3",
          type: "client_chat",
          skillTag: "gestao",
          characterId: "distribuidora",
          characterName: "Distribuidora Real",
          characterRole: "Fornecedora · atacado de casa e acessórios",
          contextBanner: "Você escolheu a Distribuidora Real para a compra-teste. Hora de fechar o pedido.",
          rounds: [
            {
              id: "amostra",
              incomingMessage: "Oi! O pagamento é por PIX na conta da empresa, com nota fiscal. Já posso mandar o lote?",
              options: [
                {
                  id: "amostra-a",
                  text: "Pode mandar sem nota, pra sair mais barato?",
                  isCorrect: false,
                  characterReaction: "Sem nota não dá, tá?",
                  feedback: "Sem nota você não prova a origem do produto. Fornecedor sério nem aceita.",
                },
                {
                  id: "amostra-b",
                  text: "Antes, me manda 1 amostra de cada cor? Se estiver tudo certo, fecho hoje.",
                  isCorrect: true,
                  characterReaction: "Claro, sai hoje mesmo!",
                  feedback: "Isso! Conferir a amostra antes é o que separa a compra certeira do prejuízo.",
                },
                {
                  id: "amostra-c",
                  text: "Pode mandar tudo, confio em você.",
                  isCorrect: false,
                  characterReaction: "Beleza, já envio!",
                  feedback: "Confiança se constrói com amostra e nota no primeiro pedido. Pagar às cegas é risco.",
                },
              ],
            },
            {
              id: "volume",
              incomingMessage: "Amostras aprovadas! Pra 40 peças sai R$ 35 cada. Acima de 100, faço R$ 30.",
              options: [
                {
                  id: "volume-a",
                  text: "R$ 35 tá caro. Faz R$ 20 ou não fecho.",
                  isCorrect: false,
                  characterReaction: "Aí não consigo, desculpe.",
                  feedback: "Pedir desconto sem argumento costuma fechar a porta. O argumento que funciona é prometer recompra se o produto girar.",
                },
                {
                  id: "volume-b",
                  text: "Então manda 100 de uma vez, pra pegar o desconto.",
                  isCorrect: false,
                  characterReaction: "Ótimo, separo as 100!",
                  feedback: "R$ 3.000 estouram o seu caixa de R$ 2.000, e você ainda nem sabe qual cor vende. Agora o desconto não vale o risco.",
                },
                {
                  id: "volume-c",
                  text: "Fico com as 40 agora. Se girar, volto com pedido maior e a gente conversa sobre os R$ 30.",
                  isCorrect: true,
                  characterReaction: "Fechado! Te espero na reposição.",
                  feedback: "Negociação de dono: teste agora, volume depois. O desconto fica guardado pra quando a venda provar.",
                },
              ],
            },
          ],
        },
        {
          id: "m1-boss-a4",
          type: "quiz",
          skillTag: "precificacao",
          question: "Rodada final · Custo real: 40 organizadores a R$ 35, mais R$ 80 de frete do fornecedor. Quanto custa, de verdade, cada um?",
          options: ["R$ 35", "R$ 36", "R$ 37", "R$ 39"],
          correctIndex: 2,
          feedbackCorrect: "Na ponta do lápis! R$ 80 ÷ 40 = R$ 2 por peça. Custo real: R$ 37, o número que vai pra conta de preço no Módulo 2.",
          feedbackWrong: "O frete do fornecedor entra no custo: R$ 80 ÷ 40 = R$ 2 por peça. R$ 35 + R$ 2 = R$ 37.",
        },
      ],
    },
  ],
};
