import type { TrackCommands } from "@/lib/content/types";

/**
 * COMANDOS DE IA (Beta 2.12)
 * ---------------------------------------------------------------
 * A pessoa preenche os campos e o comando abre pronto no ChatGPT (ou copia
 * para colar em qualquer IA). `{campo}` no modelo vira o que ela digitou.
 * Fórmula usada em todos: QUEM a IA é + CONTEXTO + TAREFA + FORMATO.
 * `pro: true` = só no Pro quando o controle Grátis × Pro estiver ligado.
 */
export const comandosEcommerce: TrackCommands = {
  title: "Comandos de IA",
  subtitle: "Preencha, toque em Abrir e a IA trabalha por você",
  categories: [
    { id: "anuncio", label: "Anúncio" },
    { id: "atendimento", label: "Atendimento" },
    { id: "vendas", label: "Vendas e divulgação" },
    { id: "gestao", label: "Gestão" },
  ],
  items: [
    /* ------------------------------ Anúncio ------------------------------ */
    {
      id: "titulo-anuncio",
      category: "anuncio",
      title: "Título que aparece na busca",
      subtitle: "5 opções de título com as palavras que o cliente digita",
      icon: "type",
      lessonId: "m3-2",
      fields: [
        { id: "produto", label: "Produto", placeholder: "Ex.: garrafa térmica inox 500 ml" },
        { id: "canal", label: "Onde vai vender", placeholder: "Ex.: Mercado Livre" },
        { id: "detalhes", label: "Marca, modelo e diferenciais", placeholder: "Ex.: marca Fresh, tampa antivazamento, 12 h gelado" },
      ],
      template:
        'Você é especialista em SEO de marketplaces brasileiros. Crie 5 opções de título para o anúncio do produto "{produto}" no {canal}.\n\nDetalhes: {detalhes}.\n\nRegras:\n- Comece pelo nome do produto, como o cliente digita na busca.\n- Depois marca/modelo e o atributo principal.\n- No máximo 60 caracteres, sem emojis, sem CAIXA ALTA e sem palavras como "promoção" ou "frete grátis".\n\nFormato: lista numerada com o título e, ao lado, a contagem de caracteres. No fim, diga qual você escolheria e por quê.',
      tip: "Antes de usar, digite o produto na busca do marketplace e veja as sugestões que aparecem: elas mostram o que o cliente procura.",
    },
    {
      id: "descricao-escaneavel",
      category: "anuncio",
      title: "Descrição escaneável",
      subtitle: "Benefícios, ficha e perguntas frequentes em blocos curtos",
      icon: "listOrdered",
      lessonId: "m3-3",
      fields: [
        { id: "produto", label: "Produto", placeholder: "Ex.: garrafa térmica inox 500 ml" },
        { id: "caracteristicas", label: "Características", placeholder: "Ex.: inox, 500 ml, 12 h gelado / 6 h quente, cabe no porta-copo", multiline: true },
        { id: "publico", label: "Pra quem é", placeholder: "Ex.: quem vai pra academia e trabalho" },
      ],
      template:
        'Você é redator de e-commerce. Escreva a descrição do anúncio de "{produto}" para {publico}.\n\nCaracterísticas: {caracteristicas}.\n\nFormato, em blocos curtos e fáceis de ler no celular:\n1. Uma frase de abertura com o maior benefício.\n2. 5 benefícios em tópicos (benefício primeiro, característica depois).\n3. "O que vem na caixa".\n4. Ficha técnica em tópicos.\n5. 4 perguntas frequentes com respostas curtas.\n\nNão invente medidas, garantias ou certificações que eu não informei. Sem emojis.',
      tip: "Confira cada informação antes de publicar: a IA pode errar e o anúncio é responsabilidade sua.",
    },
    {
      id: "analisar-avaliacoes",
      category: "anuncio",
      title: "Espionar avaliações do concorrente",
      subtitle: "Descubra o que os clientes elogiam e reclamam",
      icon: "search",
      lessonId: "m1-2",
      fields: [
        { id: "produto", label: "Produto", placeholder: "Ex.: fone bluetooth" },
        {
          id: "avaliacoes",
          label: "Cole as avaliações do concorrente",
          placeholder: "Copie 10 a 30 avaliações do anúncio concorrente e cole aqui",
          multiline: true,
        },
      ],
      template:
        'Você é analista de produto. Abaixo estão avaliações de clientes de um concorrente que vende "{produto}".\n\n{avaliacoes}\n\nAnalise e responda em tópicos:\n1. As 3 reclamações mais comuns (com quantas vezes aparecem).\n2. Os 3 elogios mais comuns.\n3. O que eu devo destacar no meu anúncio para ganhar desse concorrente.\n4. Que perguntas eu devo responder já na descrição.',
    },

    /* ---------------------------- Atendimento ---------------------------- */
    {
      id: "responder-cliente",
      category: "atendimento",
      title: "Responder um cliente",
      subtitle: "Resposta educada, curta e que resolve",
      icon: "message",
      lessonId: "1-5",
      fields: [{ id: "mensagem", label: "Cole a mensagem do cliente", placeholder: "Ex.: Oi, esse produto serve no modelo X?", multiline: true }],
      template:
        'Você é atendente de uma loja online brasileira. Escreva uma resposta para a mensagem abaixo: educada, direta e que ajude a fechar a venda.\n\nMensagem do cliente: "{mensagem}"\n\nRegras: no máximo 5 linhas, linguagem simples, sem prometer prazo ou desconto que eu não informei. Se faltar alguma informação para responder, me diga o que eu preciso confirmar antes.',
    },
    {
      id: "cliente-bravo",
      category: "atendimento",
      title: "Acalmar cliente bravo",
      subtitle: "Resposta para reclamação sem piorar a situação",
      icon: "messageWarning",
      lessonId: "m6-3",
      pro: true,
      fields: [
        { id: "reclamacao", label: "Cole a reclamação", placeholder: "Ex.: Comprei há 10 dias e não chegou, quero meu dinheiro de volta!", multiline: true },
        { id: "situacao", label: "O que de fato aconteceu", placeholder: "Ex.: o pacote está parado na transportadora desde sexta" },
        { id: "solucao", label: "O que você pode oferecer", placeholder: "Ex.: reenviar o produto ou devolver o valor" },
      ],
      template:
        'Você é especialista em atendimento e reputação de marketplaces. Escreva uma resposta para esta reclamação:\n\n"{reclamacao}"\n\nO que aconteceu de verdade: {situacao}.\nO que posso oferecer: {solucao}.\n\nEstrutura: 1) reconheça o problema e peça desculpas sem culpar o cliente; 2) explique em uma frase o que aconteceu; 3) dê a solução com um próximo passo claro e prazo; 4) feche com cordialidade. No máximo 6 linhas, tom calmo, sem copiar e colar frases prontas de robô.',
      tip: "Responda rápido e resolva no chat: reclamação aberta pesa no termômetro da conta.",
    },
    {
      id: "respostas-prontas",
      category: "atendimento",
      title: "Kit de respostas prontas",
      subtitle: "As perguntas que mais chegam, já respondidas",
      icon: "messages",
      lessonId: "1-5",
      pro: true,
      fields: [
        { id: "produto", label: "Produto ou loja", placeholder: "Ex.: loja de capinhas de celular" },
        {
          id: "perguntas",
          label: "Perguntas que você mais recebe",
          placeholder: "Ex.: serve no meu modelo? tem outra cor? quando chega? emite nota?",
          multiline: true,
        },
        { id: "dados", label: "Informações da loja", placeholder: "Ex.: envio em 24 h úteis, emitimos nota, troca em 7 dias" },
      ],
      template:
        "Você é atendente de uma {produto}. Crie respostas prontas para estas perguntas que recebo sempre: {perguntas}.\n\nInformações da loja: {dados}.\n\nFormato: para cada pergunta, um título curto e a resposta com no máximo 3 linhas, simpática e que convida a comprar. Use [colchetes] onde eu preciso completar algo caso a caso.",
      tip: "Salve as respostas como mensagens rápidas no app do marketplace ou no WhatsApp Business.",
    },

    /* ------------------------ Vendas e divulgação ------------------------ */
    {
      id: "roteiro-video",
      category: "vendas",
      title: "Roteiro de vídeo curto",
      subtitle: "Vídeo de 30 segundos para Reels, TikTok ou Shopee Vídeo",
      icon: "video",
      lessonId: "m4-3",
      fields: [
        { id: "produto", label: "Produto", placeholder: "Ex.: organizador de gaveta" },
        { id: "problema", label: "Que problema ele resolve", placeholder: "Ex.: gaveta bagunçada, nada se acha" },
      ],
      template:
        'Você é criador de conteúdo para vídeos curtos de venda. Crie 3 roteiros de 30 segundos para o produto "{produto}", que resolve: {problema}.\n\nPara cada roteiro:\n- Gancho dos primeiros 3 segundos (fala + o que aparece na tela).\n- Demonstração em 3 cenas curtas.\n- Chamada para ação no final.\n- Texto que aparece na tela e sugestão de legenda.\n\nLinguagem natural, como gente de verdade falando. Dá para gravar só com o celular.',
    },
    {
      id: "roteiro-live",
      category: "vendas",
      title: "Roteiro de live",
      subtitle: "Uma live de 30 minutos bloco a bloco",
      icon: "megaphone",
      lessonId: "live-2",
      pro: true,
      fields: [
        { id: "produtos", label: "Produtos da live", placeholder: "Ex.: kit skincare, sérum, protetor solar", multiline: true },
        { id: "oferta", label: "Oferta da live", placeholder: "Ex.: cupom de 10% só durante a live" },
        { id: "canal", label: "Onde vai ser", placeholder: "Ex.: TikTok Shop" },
      ],
      template:
        "Você é apresentador de live commerce. Monte o roteiro de uma live de 30 minutos no {canal}.\n\nProdutos: {produtos}.\nOferta: {oferta}.\n\nDivida em blocos com o tempo de cada um: abertura que segura quem chega, apresentação de cada produto (demonstração + benefício + preço), momentos de interação com o chat, repetição da oferta para quem chegou depois e encerramento com urgência. Inclua 5 respostas para objeções comuns no chat (caro, frete, prazo, funciona mesmo?, tem garantia?).",
    },
    {
      id: "post-whatsapp",
      category: "vendas",
      title: "Oferta para WhatsApp e Instagram",
      subtitle: "Texto de divulgação que dá vontade de comprar",
      icon: "messageSquare",
      lessonId: "m9-2",
      fields: [
        { id: "produto", label: "Produto e preço", placeholder: "Ex.: tênis de corrida por R$ 189,90" },
        { id: "motivo", label: "Por que comprar agora", placeholder: "Ex.: últimas 8 unidades, frete grátis até domingo" },
        { id: "publico", label: "Para quem", placeholder: "Ex.: clientes que já compraram comigo" },
      ],
      template:
        "Você é copywriter de pequenas lojas. Escreva 3 versões de mensagem de oferta para {publico}.\n\nProduto: {produto}.\nMotivo para comprar agora: {motivo}.\n\nVersão 1 para lista de transmissão do WhatsApp (até 5 linhas). Versão 2 para Status/Stories (até 2 linhas, bem direta). Versão 3 para legenda de post no Instagram com chamada para o link. Use no máximo 2 emojis por versão e nada de urgência falsa.",
    },
    {
      id: "pedir-avaliacao",
      category: "vendas",
      title: "Pedir avaliação 5 estrelas",
      subtitle: "Mensagem e cartão de agradecimento que geram avaliação",
      icon: "star",
      lessonId: "m7-3",
      fields: [
        { id: "loja", label: "Nome da loja", placeholder: "Ex.: Casa da Gaveta" },
        { id: "produto", label: "Produto", placeholder: "Ex.: organizador de gaveta" },
      ],
      template:
        'Você é especialista em experiência do cliente. Crie para a loja "{loja}", que vende {produto}:\n\n1. Um texto de cartão de agradecimento para ir dentro da caixa (até 4 linhas), que convide o cliente a chamar no chat se algo der errado antes de avaliar.\n2. Uma mensagem pós-entrega pedindo avaliação (até 3 linhas).\n\nRegra importante: não ofereça brinde, desconto ou vantagem em troca de avaliação, porque os marketplaces proíbem.',
    },

    /* ------------------------------ Gestão ------------------------------ */
    {
      id: "negociar-fornecedor",
      category: "gestao",
      title: "Negociar com fornecedor",
      subtitle: "Mensagem para pedir preço, prazo e amostra",
      icon: "handshake",
      lessonId: "2-5",
      fields: [
        { id: "produto", label: "Produto e quantidade", placeholder: "Ex.: 200 garrafas térmicas" },
        { id: "objetivo", label: "O que você quer conseguir", placeholder: "Ex.: preço menor, pagar em 30 dias, amostra antes" },
      ],
      template:
        "Você é comprador experiente de uma loja online. Escreva uma mensagem para um fornecedor sobre {produto}.\n\nObjetivo: {objetivo}.\n\nA mensagem deve ser profissional e curta, mostrar que eu pretendo comprar com frequência, pedir a tabela por quantidade e propor a condição que eu quero sem parecer desesperado. Depois, liste 5 perguntas que eu devo fazer antes de fechar (prazo de produção, nota fiscal, defeitos, frete, reposição).",
    },
    {
      id: "plano-semana",
      category: "gestao",
      title: "Plano da semana da loja",
      subtitle: "Prioridades da semana em 15 minutos por dia",
      icon: "target",
      lessonId: "m9-4",
      pro: true,
      fields: [
        { id: "situacao", label: "Como está a loja hoje", placeholder: "Ex.: 2 anúncios no ML, 15 vendas no mês, margem apertada", multiline: true },
        { id: "meta", label: "Meta do mês", placeholder: "Ex.: chegar a 40 vendas" },
        { id: "tempo", label: "Tempo por dia", placeholder: "Ex.: 1 hora à noite" },
      ],
      template:
        "Você é mentor de e-commerce para pequenos vendedores brasileiros. Situação da minha loja: {situacao}.\nMeta do mês: {meta}.\nTempo que tenho: {tempo}.\n\nMonte um plano de segunda a domingo com 1 a 3 tarefas por dia que caibam nesse tempo, em ordem de impacto. Para cada tarefa, diga em uma frase por que ela ajuda a bater a meta. No fim, diga o número que eu devo acompanhar toda semana.",
    },
  ],
};
