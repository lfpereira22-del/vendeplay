import type { Module } from "@/lib/content/types";

/**
 * MÓDULO 5 — Estoque, Expedição e Logística
 * ---------------------------------------------------------------
 * Embalar, despachar no prazo e escolher a logística certa.
 * As aulas mantêm o id antigo (progresso e revisão dependem dele); só o código mudou.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo5: Module = {
  id: "m5",
  number: 5,
  title: "Estoque, Expedição e Logística",
  subtitle: "Embalagem, prazo e envio sem prejuízo",
  icon: "truck",
  // Liberado de graça até a cobrança do Pro existir (Sprint 4).
  premium: false,
  comingSoon: "Mais 2 aulas e o Chefão Expedição às 13h chegam em breve",
  lessons: [
    /* ---------------------------- 5.1 (aula 1-4) ---------------------------- */
    {
      id: "1-4",
      code: "5.1",
      title: "Embalagem e Logística sem Prejuízo",
      subtitle: "Evite avarias, peso cubado e atrasos no envio",
      icon: "package",
      art: "/images/trilha-1-4.webp",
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
          callout: {
            type: "translate",
            title: "Traduzindo: peso cubado",
            body: "Quando a caixa é grande demais para um item leve, você paga pelo **espaço que ela ocupa** no caminhão, não pelo peso.",
            glossaryTermId: "peso-cubado",
          },
          image: "/images/pill-embalagem.webp",
          visual: {
            kind: "box",
            fit: "oversized",
            dims: "30 × 20 × 20 cm",
            label: "Produto leve de 200 g",
            weightNote: "Cobrado como 2 kg (30×20×20 ÷ 6.000)",
            imageSrc: "/images/exemplo-peso-cubado.webp",
          },
        },
        {
          id: "c-1-4-2",
          type: "multiple_choice",
          icon: "maximize",
          question:
            "Você precisa enviar um produto leve de 200g, mas só tem uma caixa enorme de sapato sobrando. Se mandar nessa caixa grande, o que pode acontecer?",
          options: [
            { id: "c", text: "Só o risco de quebrar; o valor do frete continua o mesmo" },
            { id: "a", text: "Nada, o frete só olha o peso na balança" },
            { id: "b", text: "O produto balança lá dentro, pode quebrar e a transportadora pode cobrar diferença de frete pelo volume" },
            { id: "d", text: "A transportadora recusa a coleta por excesso de tamanho" },
          ],
          correctId: "b",
          explanation: {
            correct: "Certíssimo! Caixa sobrando é prejuízo duplo: risco de avaria no transporte e cobrança extra por peso cubado.",
            wrong:
              "Atenção: transportadoras cobram pelo maior valor entre o peso real e o peso cubado (tamanho da caixa), além do risco de o item quebrar solto lá dentro.",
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
            { id: "b", text: "Porque o cliente só avalia a loja se receber antes do prazo" },
            { id: "a", text: "Porque o algoritmo premia lojas pontuais com mais visibilidade e evita queda de reputação" },
            { id: "d", text: "Porque o marketplace devolve parte da comissão de quem posta no mesmo dia" },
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

    /* ---------------------------- 5.2 (aula 3-3) ---------------------------- */
    {
      id: "3-3",
      code: "5.2",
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
  ],
};
