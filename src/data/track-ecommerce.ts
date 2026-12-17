import type { Track } from "@/lib/content/types";

/**
 * TRILHA: E-commerce & Vendas Online
 * ---------------------------------------------------------------
 * Conteúdo 100% separado do motor do jogo. Para outro nicho, crie
 * `track-<nicho>.ts` seguindo o mesmo tipo `Track` e aponte em
 * `src/config/app.config.ts`.
 *
 * Valores de taxas são EXEMPLOS didáticos — cada marketplace e
 * categoria tem sua tabela, que muda com frequência.
 */
export const trackEcommerce: Track = {
  id: "ecommerce-br",
  appName: "VendePlay",
  niche: "E-commerce e Vendas Online",
  mentor: { name: "Léo", role: "Seu mentor de vendas", avatar: "/images/mentor/leo.webp" },

  onboarding: {
    firstLessonId: "1-1",
    levels: [
      { id: "zero", label: "Tô começando do zero", description: "Nunca vendi nada online", icon: "sprout" },
      { id: "some", label: "Já fiz algumas vendas", description: "Vendi umas vezes, mas sem método", icon: "bag" },
      { id: "seller", label: "Já vendo todo mês", description: "Quero lucrar mais e escalar", icon: "rocket" },
    ],
    goals: [
      { id: "extra", label: "Renda extra", description: "Uma grana a mais no fim do mês", icon: "wallet" },
      { id: "business", label: "Viver de e-commerce", description: "Transformar isso num negócio de verdade", icon: "store" },
      { id: "scale", label: "Escalar minha loja", description: "Vender mais sem perder margem", icon: "trending" },
      { id: "learn", label: "Só aprender mesmo", description: "Entender como esse mundo funciona", icon: "graduation" },
    ],
  },

  modules: [
    /* ================================================================ */
    /*  MÓDULO 1 — 30 atividades (5 lições × 5 + Chefão com 5)            */
    /* ================================================================ */
    {
      id: "m1",
      number: 1,
      title: "Do Zero à Primeira Venda Lucrativa",
      subtitle: "Preço, taxas, anúncio, envio e atendimento",
      icon: "rocket",
      premium: false,
      lessons: [
        /* ---------------------------- 1.1 ---------------------------- */
        {
          id: "1-1",
          code: "1.1",
          title: "O Mito do Preço Dobrado",
          subtitle: "Por que multiplicar o custo por 2 quebra lojas",
          icon: "percent",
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
              highlight: "**Regra de ouro:** margem olha para o preço final, nunca só para o custo.",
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
                correct: "Perfeito! Primeiro você olha seus números, depois olha o mercado. Quem copia o preço do vizinho sem fazer conta acaba pagando para trabalhar.",
                wrong: "Opa, inverteu um passo! Sempre comece pelos seus custos e taxas antes de olhar o concorrente.",
              },
            },
            {
              id: "c-1-1-4",
              type: "margin_challenge",
              icon: "sliders",
              question:
                "Seu produto custou R$ 50. O marketplace cobra 20% de comissão + R$ 6 de taxa fixa, e seu imposto é 6%. Você quer pelo menos 25% de lucro líquido. Qual preço salva sua margem?",
              product: { name: "Fone Bluetooth", art: "headphone" },
              params: { productCost: 50, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 25,
              mode: { kind: "choice", options: [{ price: 80 }, { price: 100 }, { price: 120 }] },
              explanation: {
                correct: "Mandou bem! A R$ 120 você bate a meta de 25% com folga para aguentar cupons ou anúncios pagos.",
                wrong: "Nesse preço a margem fica apertada demais. A R$ 120 você garante R$ 32,80 líquidos (27,3%) e trabalha tranquilo.",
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
                { id: "b", text: "Montar um kit com 2 unidades para diluir a taxa fixa e fugir da guerra de preço" },
                { id: "c", text: "Desistir de vender online" },
              ],
              correctId: "b",
              explanation: {
                correct: "É isso! Guerra de preço só enriquece o marketplace. Criar kits e melhorar o anúncio protege seu lucro.",
                wrong: "Cuidado: vender com 2% de margem significa que 1 devolução apaga o lucro de 50 vendas. Montar kits é a melhor saída!",
              },
            },
          ],
        },

        /* ---------------------------- 1.2 ---------------------------- */
        {
          id: "1-2",
          code: "1.2",
          title: "Taxas Ocultas dos Marketplaces",
          subtitle: "Os 4 ralos silenciosos que comem seu lucro",
          icon: "receipt",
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
              highlight: "Em produtos baratos (abaixo de R$ 79), a taxa fixa pesa muito mais que a comissão!",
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
                { id: "a", text: "Caixa, fita, etiqueta térmica e plástico-bolha" },
                { id: "b", text: "A comissão padrão do marketplace" },
                { id: "c", text: "O valor pago ao fornecedor" },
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
                visual: { kind: "ad", product: "mug", photo: "clean", title: "Caneca de Cerâmica 300ml", price: 20, note: "Taxa fixa: R$ 6,00" },
              },
              b: {
                label: "Produto B",
                reveal: "Consome apenas 4% da venda",
                visual: { kind: "ad", product: "watch", photo: "clean", title: "Relógio Smartwatch Esportivo", price: 150, note: "Taxa fixa: R$ 6,00" },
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
                "Você vende um item que custa R$ 12 (comissão 20%, imposto 6%, taxa fixa R$ 6 por pedido). Compare vender 1 unidade por R$ 25 ou um kit com 3 unidades por R$ 75:",
              product: { name: "Caneca de Cerâmica", art: "mug" },
              params: { productCost: 12, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 15,
              mode: {
                kind: "choice",
                options: [
                  { price: 25, label: "1 unidade", units: 1 },
                  { price: 75, label: "Kit com 3", units: 3 },
                ],
              },
              explanation: {
                correct: "Baita sacada! Como a taxa fixa de R$ 6 é cobrada uma única vez no kit, sua margem salta de 2% para 18% com o mesmo produto.",
                wrong: "Na venda avulsa sobram só 50 centavos! No kit com 3, você paga a taxa fixa uma vez só e lucra R$ 13,50.",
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
                { id: "c", text: "Nunca ativo, porque ninguém liga para frete grátis" },
              ],
              correctId: "b",
              explanation: {
                correct: "Perfeito! Frete grátis aumenta muito as vendas, mas os 6% precisam estar na conta do preço para não sair do seu lucro.",
                wrong: "Frete grátis vende mais, sim — mas nunca ative sem antes ajustar a precificação para cobrir a taxa extra.",
              },
            },
          ],
        },

        /* ---------------------------- 1.3 ---------------------------- */
        {
          id: "1-3",
          code: "1.3",
          title: "O Anúncio que Vende Sozinho",
          subtitle: "Foto limpa, título pesquisável e ficha técnica",
          icon: "camera",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 4,
          summary: "Capa limpa no fundo branco, título do jeito que o cliente busca e ficha técnica 100% preenchida.",
          cards: [
            {
              id: "c-1-3-1",
              type: "chat_pill",
              icon: "sparkles",
              badge: "Vitrine Digital",
              title: "Na internet, o cliente compra com os olhos",
              message:
                "Você tem menos de 2 segundos para chamar atenção na tela do celular. Uma foto de capa com **fundo branco puro**, sem poluição visual, faz o algoritmo entregar seu anúncio para muito mais gente.",
              highlight: "Foto de capa = produto limpo ocupando 85% do quadro. Selos e benefícios ficam da 2ª foto em diante!",
              image: "/images/pill-anuncio-capa.webp",
              visual: {
                kind: "ad",
                product: "headphone",
                photo: "clean",
                title: "Fone de Ouvido Bluetooth Sem Fio com Microfone",
                price: 129.9,
                rating: 4.8,
                sold: "+1 mil vendidos",
                freeShipping: true,
              },
            },
            {
              id: "c-1-3-2",
              type: "visual_battle",
              icon: "image",
              question: "Qual dessas capas recebe mais cliques e passa no filtro do algoritmo?",
              a: {
                label: "Fundo branco",
                reveal: "Padrão profissional de marketplace",
                visual: { kind: "ad", product: "headphone", photo: "clean", title: "Fone de Ouvido Bluetooth Sem Fio", price: 129.9, rating: 4.8 },
              },
              b: {
                label: "Selo OFERTA",
                reveal: "Visual poluído e penalizado na busca",
                visual: { kind: "ad", product: "headphone", photo: "cluttered", badge: "OFERTA", title: "Fone de Ouvido Bluetooth Sem Fio", price: 129.9, rating: 4.8 },
              },
              correct: "a",
              explanation: {
                correct: "Isso aí! Foto limpa transmite confiança imediata e evita que o marketplace derrube a exposição do seu anúncio.",
                wrong: "Selo “OFERTA” e fundo bagunçado parecem chamar atenção, mas na prática o algoritmo penaliza e o cliente desconfia. Vá de fundo branco puro!",
              },
            },
            {
              id: "c-1-3-3",
              type: "order_steps",
              icon: "type",
              instruction: "Monte o título perfeito pensando em como o cliente digita na barra de busca:",
              livePreview: { label: "Título do anúncio", joiner: " " },
              steps: [
                { id: "t1", text: "Parafusadeira Sem Fio" },
                { id: "t2", text: "12V Bivolt" },
                { id: "t3", text: "Com Maleta e 15 Bits" },
                { id: "t4", text: "Uso Profissional" },
              ],
              explanation: {
                correct: "Excelente! Produto primeiro, depois especificação técnica (voltagem/tamanho) e por fim os diferenciais. É exatamente assim que as pessoas buscam.",
                wrong: "Dica: comece sempre pelo nome exato do produto, seguido da especificação principal (12V Bivolt) e depois os acessórios.",
              },
            },
            {
              id: "c-1-3-4",
              type: "multiple_choice",
              icon: "fileCheck",
              question: "Por que preencher 100% da Ficha Técnica (marca, cor, peso, voltagem, material) é tão importante?",
              options: [
                { id: "a", text: "Só para deixar o anúncio mais bonito" },
                { id: "b", text: "Porque os filtros de busca do site só mostram seu produto se os campos estiverem preenchidos" },
                { id: "c", text: "Não faz diferença, ninguém lê ficha técnica" },
              ],
              correctId: "b",
              explanation: {
                correct: "Na veia! Quando o cliente marca o filtro “110V” ou “Cor Preta” na lateral, anúncios com a ficha vazia simplesmente somem da tela.",
                wrong: "Faz muita diferença! Os filtros de busca leem a ficha técnica. Se você deixa em branco, seu anúncio fica invisível para quem filtra.",
              },
            },
            {
              id: "c-1-3-5",
              type: "multiple_choice",
              icon: "search",
              question: "Qual dessas palavras você NUNCA deve colocar no título do seu anúncio?",
              options: [
                { id: "a", text: "O modelo e a voltagem do produto" },
                { id: "b", text: "“Promoção Imperdível”, “Envio Já” ou “Barato”" },
                { id: "c", text: "A quantidade de peças do kit" },
              ],
              correctId: "b",
              explanation: {
                correct: "Boa! Ninguém digita “promoção imperdível” na busca. Cada caractere do título vale ouro — use só palavras que o comprador realmente pesquisa.",
                wrong: "Evite “Promoção” ou “Envio Já” no título: elas desperdiçam espaço precioso que deveria ter características buscáveis do produto.",
              },
            },
          ],
        },

        /* ---------------------------- 1.4 ---------------------------- */
        {
          id: "1-4",
          code: "1.4",
          title: "Embalagem e Logística sem Prejuízo",
          subtitle: "Evite avarias, peso cubado e atrasos no envio",
          icon: "package",
          kind: "lesson",
          xpReward: 50,
          estimatedMinutes: 3,
          summary: "Caixa do tamanho certo, conferência antes de lacrar, etiqueta plana e postagem no prazo.",
          cards: [
            {
              id: "c-1-4-1",
              type: "chat_pill",
              icon: "package",
              badge: "Operação Redonda",
              title: "Sua embalagem é o primeiro aperto de mão",
              message:
                "No caminho até o cliente, o pacote passa por esteiras, vans e empilhamento. Embalar bem evita devolução por quebra — e escolher a caixa do tamanho certo evita pagar frete extra por **peso cubado**.",
              highlight: "**Peso cubado** = quando a caixa é grande demais para um item leve, você paga pelo espaço que ela ocupa no caminhão.",
              image: "/images/pill-embalagem.webp",
              visual: {
                kind: "box",
                fit: "oversized",
                dims: "30 × 20 × 20 cm",
                label: "Produto leve de 200 g",
                weightNote: "Cobrado como 2 kg (30×20×20 ÷ 6.000)",
              },
            },
            {
              id: "c-1-4-2",
              type: "multiple_choice",
              icon: "maximize",
              question:
                "Você precisa enviar um produto leve de 200g, mas só tem uma caixa enorme de sapato sobrando. Se mandar nessa caixa grande, o que pode acontecer?",
              options: [
                { id: "a", text: "Nada, o frete só olha o peso na balança" },
                { id: "b", text: "O produto balança lá dentro, pode quebrar e a transportadora pode cobrar diferença de frete pelo volume" },
                { id: "c", text: "O cliente vai achar que ganhou um brinde" },
              ],
              correctId: "b",
              explanation: {
                correct: "Certíssimo! Caixa sobrando é prejuízo duplo: risco de avaria no transporte e cobrança extra por peso cubado.",
                wrong: "Atenção: transportadoras cobram pelo maior valor entre o peso real e o peso cubado (tamanho da caixa), além do risco de o item quebrar solto lá dentro.",
              },
            },
            {
              id: "c-1-4-3",
              type: "order_steps",
              icon: "clipboardCheck",
              instruction: "Coloque em ordem o ritual anti-erro de expedição:",
              steps: [
                { id: "e1", text: "Conferir se o item e a voltagem batem com o pedido", icon: "clipboardCheck" },
                { id: "e2", text: "Proteger com plástico-bolha e preencher espaços vazios", icon: "shield" },
                { id: "e3", text: "Lacrar bem a caixa com fita adesiva reforçada", icon: "box" },
                { id: "e4", text: "Colar a etiqueta de envio reta e sem fita sobre o código de barras", icon: "barcode" },
              ],
              explanation: {
                correct: "Show! Conferir antes de fechar evita 90% das trocas, e deixar o código de barras limpo impede atrasos na leitura do ponto de coleta.",
                wrong: "Quase lá! Sempre confira o produto primeiro e cole a etiqueta por último, sem passar fita brilhante em cima do código de barras.",
              },
            },
            {
              id: "c-1-4-4",
              type: "visual_battle",
              icon: "barcode",
              question: "Qual etiqueta vai passar de primeira no leitor do ponto de coleta?",
              a: {
                label: "Dobrada",
                reveal: "O leitor não consegue bipar",
                visual: { kind: "label", state: "folded", caption: "Dobrada na quina, código de barras cortado" },
              },
              b: {
                label: "Plana",
                reveal: "Leitura instantânea na coleta",
                visual: { kind: "label", state: "flat", caption: "No topo, superfície lisa, sem dobras" },
              },
              correct: "b",
              explanation: {
                correct: "Perfeito! Etiqueta dobrada na quina faz o pacote travar na triagem e pode até gerar atraso na sua reputação.",
                wrong: "Se o código de barras ficar dobrado na quina, o scanner não lê. Cole sempre em uma superfície plana e limpa.",
              },
            },
            {
              id: "c-1-4-5",
              type: "multiple_choice",
              icon: "clock",
              question: "Por que postar seus pedidos dentro do prazo (ou no mesmo dia) é uma das armas mais fortes para vender mais?",
              options: [
                { id: "a", text: "Porque o algoritmo premia lojas pontuais com mais visibilidade e evita queda de reputação" },
                { id: "b", text: "Só para esvaziar a mesa rápido" },
                { id: "c", text: "Não muda nada, atrasar 1 ou 2 dias é normal" },
              ],
              correctId: "a",
              explanation: {
                correct: "Exato! Atraso no despacho derruba o termômetro da loja rapidinho. Pontualidade é o caminho mais curto para o topo das buscas.",
                wrong: "Nos marketplaces, atrasar até 1 dia já impacta seu termômetro de reputação e reduz suas vendas. Pontualidade vale ouro!",
              },
            },
          ],
        },

        /* ---------------------------- 1.5 ---------------------------- */
        {
          id: "1-5",
          code: "1.5",
          title: "Atendimento que Converte",
          subtitle: "Velocidade na pré-venda e jogo de cintura no pós-venda",
          icon: "messages",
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
              customer: { name: "Carlos", initials: "CA", role: "Pré-venda · pergunta no anúncio" },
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
                { id: "a", text: "Ignorar até ele desistir" },
                { id: "b", text: "Acolher rápido, pedir foto do problema e oferecer troca ou solução imediata pelo chat" },
                { id: "c", text: "Dizer que o produto saiu perfeito da loja e a culpa é dele" },
              ],
              correctId: "b",
              explanation: {
                correct: "Mandou muito bem! Resolver com agilidade no chat evita mediação, protege sua reputação e muitas vezes transforma um problema em avaliação 5 estrelas.",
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
                { id: "b", text: "Ficar bravo porque o povo não lê" },
                { id: "c", text: "Pausar o anúncio" },
              ],
              correctId: "a",
              explanation: {
                correct: "Visão de profissional! Pergunta repetida é ouro: ela mostra exatamente o que faltou explicar nas fotos do anúncio.",
                wrong: "Se vários clientes perguntam a mesma coisa, o anúncio não está claro. Coloque a resposta direto na 2ª ou 3ª foto!",
              },
            },
          ],
        },

        /* --------------------------- CHEFÃO --------------------------- */
        {
          id: "1-boss",
          code: "Chefão",
          title: "Operação Pedido #001",
          subtitle: "Tome 3 decisões reais sem quebrar a margem nem a reputação",
          icon: "swords",
          kind: "boss",
          xpReward: 150,
          estimatedMinutes: 5,
          boss: { startReputation: 50, passReputation: 70, correctDelta: 15, wrongDelta: 15 },
          reward: {
            medal: {
              id: "m1-primeira-venda-no-azul",
              name: "Primeira Venda no Azul",
              description: "Venceu o Chefão do Módulo 1 com lucro e reputação em dia",
              icon: "medal",
            },
          },
          summary: "Preço no azul, pacote protegido e cliente acalmada: a Operação Pedido #001 foi um sucesso!",
          cards: [
            {
              id: "c-boss-1",
              type: "chat_pill",
              icon: "trophy",
              badge: "Desafio Final",
              title: "Hora do teste real: Operação Pedido #001",
              message:
                "Chegou a hora de juntar tudo que você aprendeu! Nas próximas rodadas você vai enfrentar situações reais de **preço**, **envio** e **atendimento**. Mantenha sua loja no azul para conquistar a medalha do Módulo 1.",
              highlight: "**Prêmio ao vencer:** +150 XP + Medalha “Primeira Venda no Azul”",
              image: "/images/boss-operacao-001.webp",
              visual: { kind: "stat", icon: "shield", tone: "success", value: "70%", label: "de reputação pra vencer. Você começa com 50%: cada acerto vale +15, cada erro −15." },
              cta: "Bora!",
            },
            {
              id: "c-boss-2",
              type: "margin_challenge",
              icon: "flame",
              question:
                "Rodada 1 · Preço: seu produto custa R$ 45 e vende a R$ 80 (taxas de 26% + R$ 6 fixos). O marketplace te convidou para uma campanha exigindo 15% de desconto. Qual jogada mantém você no lucro?",
              product: { name: "Relógio Smartwatch", art: "watch" },
              params: { productCost: 45, commissionPct: 20, fixedFee: 6, taxPct: 6, shipping: 0 },
              targetMarginPct: 0,
              mode: {
                kind: "choice",
                options: [
                  { price: 68, label: "Avulso com 15% off", units: 1 },
                  { price: 144, label: "Kit com 2 e 10% off", units: 2 },
                ],
              },
              explanation: {
                correct: "Jogada de mestre! No avulso você pagaria para trabalhar; no kit com 2 você entrou na campanha e garantiu lucro limpo.",
                wrong: "Cuidado! A R$ 68, tirando R$ 45 de custo, R$ 17,68 de taxas percentuais e R$ 6 fixos, você toma prejuízo de R$ 0,68 por venda. O kit salva a margem!",
              },
            },
            {
              id: "c-boss-3",
              type: "boss_chat",
              icon: "packageCheck",
              customer: { name: "Expedição", initials: "EX", role: "Alerta · faltam 2h para o prazo" },
              rounds: [
                {
                  id: "expedicao",
                  title: "Expedição",
                  icon: "packageCheck",
                  messages: [
                    {
                      from: "customer",
                      text: "O Pedido #001 saiu! Mas a única caixa pronta é grande demais e o produto está chacoalhando lá dentro. O que fazemos?",
                    },
                  ],
                  options: [
                    {
                      id: "b2-a",
                      text: "Manda assim mesmo, o importante é não atrasar a coleta.",
                      correct: false,
                      reputation: -15,
                      feedback: "Perigo! O produto chegou trincado, o cliente devolveu e você perdeu o frete de ida e volta.",
                    },
                    {
                      id: "b2-b",
                      text: "Envolve em plástico-bolha, preenche os vãos com papel kraft e ajusta a altura da caixa antes de lacrar.",
                      correct: true,
                      reputation: 15,
                      feedback: "Perfeito! Levou 3 minutos a mais, evitou quebra no caminho e ainda reduziu o peso cubado.",
                    },
                  ],
                },
              ],
            },
            {
              id: "c-boss-4",
              type: "boss_chat",
              icon: "messageWarning",
              customer: { name: "Marina", initials: "MA", role: "Cliente do Pedido #001" },
              rounds: [
                {
                  id: "pos-venda",
                  title: "Atendimento",
                  icon: "messageWarning",
                  messages: [{ from: "customer", text: "Cadê minha encomenda?! Preciso para amanhã e ainda não chegou. Vou abrir uma reclamação agora!" }],
                  options: [
                    {
                      id: "b3-a",
                      text: "A culpa não é minha, já entreguei para a transportadora. Tem que reclamar com eles.",
                      correct: false,
                      reputation: -15,
                      feedback: "Ouch! A cliente ficou furiosa, abriu mediação e derrubou o termômetro da loja.",
                    },
                    {
                      id: "b3-b",
                      text: "Olá Marina! Acabei de consultar seu rastreio aqui e tenho uma ótima notícia: seu pacote já saiu para entrega na sua cidade hoje! Fico acompanhando com você até chegar nas suas mãos.",
                      correct: true,
                      reputation: 15,
                      feedback: "Aula de atendimento! A cliente se acalmou, recebeu o pacote à tarde e deixou 5 estrelas com elogio.",
                    },
                  ],
                },
              ],
            },
            {
              id: "c-boss-5",
              type: "multiple_choice",
              icon: "award",
              question:
                "Última checagem do Chefão: a venda foi entregue com 5 estrelas e lucro no bolso. Qual é o próximo passo inteligente para escalar esse resultado?",
              options: [
                { id: "a", text: "Reinvestir parte do lucro em estoque, replicar a estrutura do anúncio vencedor e monitorar a margem toda semana" },
                { id: "b", text: "Gastar todo o dinheiro que entrou na conta como se fosse lucro líquido" },
                { id: "c", text: "Nunca mais mexer no anúncio nem olhar as taxas" },
              ],
              correctId: "a",
              explanation: {
                correct: "Mentalidade de vendedor profissional! Reinvestir no estoque e vigiar a margem toda semana é o que transforma uma venda em uma loja.",
                wrong: "Lembre-se: faturamento não é lucro! Reinvestir no estoque e manter o controle da margem é o que faz a loja crescer.",
              },
            },
          ],
        },
      ],
    },

    /* ================================================================ */
    /*  MÓDULO 2 — Preview do Paywall (conteúdo Pro)                     */
    /* ================================================================ */
    {
      id: "m2",
      number: 2,
      title: "Escalando suas Vendas",
      subtitle: "Ads, kits, curva ABC e live commerce",
      icon: "trending",
      premium: true,
      lessons: [
        { id: "2-1", code: "2.1", title: "Ads sem Queimar Dinheiro", subtitle: "Anúncios patrocinados", icon: "megaphone", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-2", code: "2.2", title: "Curva ABC na Prática", subtitle: "O que repor primeiro", icon: "chart", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-3", code: "2.3", title: "Kits que Aumentam o Ticket", subtitle: "Combos inteligentes", icon: "gift", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-4", code: "2.4", title: "Live Commerce", subtitle: "Vendendo ao vivo", icon: "zap", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-5", code: "2.5", title: "Negociando com Fornecedor", subtitle: "Comprar melhor", icon: "briefcase", kind: "lesson", xpReward: 20, summary: "", cards: [] },
        { id: "2-boss", code: "Chefão", title: "Sobrevivendo à Black Friday", subtitle: "O teste final", icon: "crown", kind: "boss", xpReward: 50, summary: "", cards: [] },
      ],
    },
  ],
};
