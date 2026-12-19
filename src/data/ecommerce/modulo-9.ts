import type { Module } from "@/lib/content/types";
import { desafioEscala3 } from "./desafios";

/**
 * MÓDULO 9 — ERP, Loja Própria, DRE e IA
 * ---------------------------------------------------------------
 * Números de dono e operação profissional. Chefão: Fechamento do Mês. Desafio Escala 3.
 * As aulas mantêm o id antigo (progresso e revisão dependem dele); só o código mudou.
 * Valores de taxas são EXEMPLOS didáticos.
 */
export const modulo9: Module = {
  id: "m9",
  number: 9,
  title: "ERP, Loja Própria, DRE e IA",
  subtitle: "Os números de dono e a operação profissional",
  icon: "chart",
  cover: "/images/modulo-3-capa.webp",
  // Liberado de graça até a cobrança do Pro existir (Sprint 4).
  premium: false,
  comingSoon: "Mais 3 aulas chegam em breve",
  lessons: [
    /* ---------------------------- 9.1 (aula 3-5) ---------------------------- */
    {
      id: "3-5",
      code: "9.1",
      title: "Números de Dono",
      subtitle: "DRE, caixa, pró-labore e PF × PJ",
      icon: "chart",
      art: "/images/trilha-3-5.webp",
      kind: "lesson",
      xpReward: 50,
      estimatedMinutes: 4,
      summary: "A DRE mostra se o mês deu lucro, o caixa mostra se tem dinheiro na conta. Dono de verdade olha os dois e tira um salário fixo.",
      cards: [
        {
          id: "c-3-5-1",
          type: "chat_pill",
          icon: "chart",
          badge: "Visão de Dono",
          title: "Faturamento é vaidade, lucro é sanidade, caixa é realidade",
          message:
            "Vender R$ 30 mil não quer dizer ganhar R$ 30 mil. A **DRE** (demonstração do resultado) mostra o que sobra depois de todos os custos. E o **fluxo de caixa** mostra se esse dinheiro já está na conta.",
          highlight: "Todo mês: **quanto vendi, quanto custou, quanto sobrou e onde está o dinheiro**.",
          image: "/images/pill-numeros-dono.webp",
          visual: {
            kind: "breakdown",
            title: "DRE simples de outubro",
            total: 30000,
            rows: [
              { label: "Custo dos produtos", value: 12000, icon: "box" },
              { label: "Comissões e taxas", value: 5400, icon: "percent" },
              { label: "Frete e embalagem", value: 3600, icon: "truck" },
              { label: "Anúncios", value: 2400, icon: "megaphone" },
              { label: "Impostos e despesas fixas", value: 3600, icon: "receipt" },
            ],
            resultLabel: "Lucro do mês",
          },
        },
        {
          id: "c-3-5-2",
          type: "multiple_choice",
          icon: "calculator",
          question:
            "Sua loja faturou R$ 20 mil. Custos: produtos R$ 8 mil, taxas R$ 3,6 mil, frete R$ 2,4 mil, anúncio R$ 1,6 mil e impostos R$ 1,2 mil. Qual foi o lucro?",
          options: [
            { id: "a", text: "R$ 12.000" },
            { id: "b", text: "R$ 3.200" },
            { id: "c", text: "R$ 8.000" },
            { id: "d", text: "R$ 20.000" },
          ],
          correctId: "b",
          explanation: {
            correct: "Isso! R$ 20 mil − R$ 16,8 mil de custos = R$ 3.200 de lucro, 16% do faturamento. Esse é o número que importa.",
            wrong: "Some todos os custos: 8 + 3,6 + 2,4 + 1,6 + 1,2 = R$ 16,8 mil. Sobram R$ 3.200. Tirar só o custo do produto engana.",
          },
        },
        {
          id: "c-3-5-3",
          type: "multiple_choice",
          icon: "wallet",
          question: "Qual o jeito certo de tirar o seu salário da loja?",
          options: [
            { id: "d", text: "Pagar as contas de casa direto no cartão da loja" },
            { id: "b", text: "Combinar um pró-labore fixo por mês e transferir da conta da empresa pra sua" },
            { id: "a", text: "Pegar da conta da loja sempre que precisar" },
            { id: "c", text: "Não tirar nada, tudo volta pra loja" },
          ],
          correctId: "b",
          explanation: {
            correct: "Isso é separar PF de PJ! Salário fixo deixa claro quanto a loja lucra de verdade e não bagunça o caixa.",
            wrong: "Tirar “quando precisa” mistura as contas e esconde se a loja dá lucro. Sem salário nenhum, você desanima. Pró-labore fixo é o caminho.",
          },
        },
        {
          id: "c-3-5-4",
          type: "multiple_choice",
          icon: "banknote",
          question: "O marketplace oferece antecipar R$ 10 mil de repasses por R$ 300. Quando isso faz sentido?",
          options: [
            { id: "b", text: "Todo mês, pra sempre ter dinheiro na conta" },
            { id: "c", text: "Para pagar contas pessoais" },
            { id: "a", text: "Para repor o estoque do campeão, que está acabando e gira rápido" },
            { id: "d", text: "Para pagar o anúncio de um produto que ainda não vendeu nada" },
          ],
          correctId: "a",
          explanation: {
            correct: "Boa! Antecipar tem custo, então só vale quando o dinheiro volta com lucro rápido, como estoque do campeão que não pode zerar.",
            wrong: "Antecipar todo mês vira um custo fixo que come a margem, e conta pessoal não devolve o dinheiro. Use só pra algo que gira rápido.",
          },
        },
        {
          id: "c-3-5-5",
          type: "order_steps",
          icon: "listOrdered",
          instruction: "Monte a rotina de fechamento do mês:",
          steps: [
            { id: "m1", text: "Conferir o faturamento de cada canal", icon: "store" },
            { id: "m2", text: "Somar todos os custos: produto, taxas, frete, anúncio e imposto", icon: "calculator" },
            { id: "m3", text: "Calcular o lucro do mês (DRE)", icon: "chart" },
            { id: "m4", text: "Comparar com o que entrou e saiu da conta (caixa)", icon: "wallet" },
            { id: "m5", text: "Separar pró-labore e reserva antes de reinvestir", icon: "piggy" },
          ],
          explanation: {
            correct: "Fechamento de empresa de verdade! Com isso você sabe se cresceu, quanto pode tirar e quanto pode reinvestir.",
            wrong: "Primeiro os números (vendas, custos, lucro), depois o caixa. Reinvestir só depois de separar o seu salário e a reserva.",
          },
        },
      ],
    },

    /* ---------------------------- CHEFÃO (aula 3-boss) ---------------------------- */
    {
      id: "3-boss",
      code: "Chefão",
      title: "Fechamento do Mês",
      subtitle: "Contadora, cliente e fornecedor no mesmo dia",
      icon: "crown",
      art: "/images/trilha-3-boss.webp",
      kind: "boss",
      xpReward: 150,
      estimatedMinutes: 5,
      boss: { startReputation: 50, passReputation: 70, correctDelta: 15, wrongDelta: 15 },
      reward: {
        medal: {
          id: "m3-loja-profissional",
          name: "Loja Profissional",
          image: "/images/medalha-loja-profissional.webp",
          description: "Venceu o Chefão do Módulo 9 com números, reputação e caixa em ordem",
          icon: "building",
        },
      },
      summary: "Lucro entendido, caixa protegido, cliente bem atendido e empresa pronta pra crescer: isso é loja profissional!",
      cards: [
        {
          id: "c-3-boss-1",
          type: "chat_pill",
          icon: "trophy",
          badge: "Desafio Final",
          title: "Fechamento do mês: a hora da verdade",
          message:
            "Último dia do mês. A **contadora** quer fechar os números, uma **cliente** deixou 1 estrela e o **fornecedor** está com uma oferta tentadora. Decida como dono.",
          highlight: "**Prêmio ao vencer:** +150 XP + Medalha “Loja Profissional”",
          image: "/images/boss-fechamento.webp",
          visual: {
            kind: "stat",
            icon: "shield",
            tone: "success",
            value: "70%",
            label: "de reputação pra vencer. Você começa com 50%: cada acerto vale +15, cada erro −15.",
          },
          cta: "Bora!",
        },
        {
          id: "c-3-boss-2",
          type: "boss_chat",
          icon: "chart",
          customer: { name: "Carla", initials: "CA", role: "Contadora · fechamento de outubro", avatar: "/images/contadora-carla.webp" },
          rounds: [
            {
              id: "lucro-caixa",
              title: "Lucro × caixa",
              icon: "chart",
              messages: [
                {
                  from: "customer",
                  text: "Fechei a DRE: outubro deu R$ 6 mil de lucro! 🎉 Mas a conta da loja está negativa em R$ 2 mil. Você sabe explicar?",
                },
              ],
              options: [
                {
                  id: "c-a",
                  text: "Deve ter erro na DRE. Refaz aí que lucro e conta negativa não combinam.",
                  correct: false,
                  reputation: -15,
                  feedback: "A DRE estava certa. Lucro e caixa são coisas diferentes, e não entender isso é o que quebra loja que vende bem.",
                },
                {
                  id: "c-b",
                  text: "O lucro ficou preso: comprei estoque à vista e parte dos repasses do marketplace só cai mês que vem.",
                  correct: true,
                  reputation: 15,
                  feedback: "Visão de dono! O lucro existe, só não virou dinheiro ainda. Agora é planejar o caixa pra não faltar.",
                },
              ],
            },
          ],
        },
        {
          id: "c-3-boss-3",
          type: "multiple_choice",
          icon: "building",
          question: "A Carla avisa: no ritmo atual, seu faturamento passa do teto do MEI antes do fim do ano. O que fazer?",
          options: [
            { id: "c", text: "Planejar com ela a mudança pra ME no Simples Nacional e recalcular os preços com o novo imposto" },
            { id: "a", text: "Segurar as vendas pra não passar do teto" },
            { id: "d", text: "Continuar como MEI e acertar a diferença só no fim do ano" },
            { id: "b", text: "Abrir um segundo MEI no nome de um parente" },
          ],
          correctId: "c",
          explanation: {
            correct: "Decisão de empresa! Crescer é bom: com planejamento, você muda de enquadramento sem multa e já ajusta o preço ao novo imposto.",
            wrong:
              "Frear as vendas trava o crescimento, MEI no nome de outra pessoa é irregular e passar do teto sem planejar vira imposto atrasado com multa. O caminho é planejar a mudança pra ME com a contadora.",
          },
        },
        {
          id: "c-3-boss-4",
          type: "boss_chat",
          icon: "messageWarning",
          customer: { name: "Marta", initials: "MA", role: "Cliente · avaliação de 1 estrela", avatar: "/images/cliente-marta.webp" },
          rounds: [
            {
              id: "avaliacao",
              title: "Avaliação",
              icon: "star",
              messages: [
                { from: "system", text: "Nova avaliação: ★☆☆☆☆" },
                { from: "customer", text: "Demorou 12 dias e a caneca chegou trincada. Não compro mais." },
              ],
              options: [
                {
                  id: "m-a",
                  text: "Resposta pública: “O atraso foi culpa da transportadora, não nossa.”",
                  correct: false,
                  reputation: -15,
                  feedback: "Quem lê a avaliação vê uma loja que não assume nada. A Marta não volta, e outros clientes desistem.",
                },
                {
                  id: "m-b",
                  text: "Responde em público com desculpas e solução, chama no chat pra mandar outra caneca e reforça a embalagem.",
                  correct: true,
                  reputation: 15,
                  feedback: "Aula de reputação! A Marta recebeu a caneca nova, e quem lê vê que na sua loja problema se resolve.",
                },
              ],
            },
          ],
        },
        {
          id: "c-3-boss-5",
          type: "boss_chat",
          icon: "briefcase",
          customer: { name: "Distribuidora Real", initials: "DR", role: "Fornecedor · oferta relâmpago" },
          rounds: [
            {
              id: "fornecedor",
              title: "Fornecedor",
              icon: "handshake",
              messages: [
                {
                  from: "customer",
                  text: "Fecha 500 garrafas à vista com 12% de desconto? Só até sexta! (Você vende umas 100 por mês, e o caixa tá negativo.)",
                },
              ],
              options: [
                {
                  id: "f-a",
                  text: "Fecho agora! Desconto bom não se perde.",
                  correct: false,
                  reputation: -15,
                  feedback: "Com o caixa negativo, você travou 5 meses de estoque à vista e ficou sem dinheiro pra repor os outros campeões.",
                },
                {
                  id: "f-b",
                  text: "Topo o desconto se for em 3 parcelas. Se não der, levo 200 à vista agora.",
                  correct: true,
                  reputation: 15,
                  feedback: "Negociação de dono! Você ficou com o desconto sem sufocar o caixa. Prazo vale tanto quanto preço.",
                },
              ],
            },
          ],
        },
        {
          id: "c-3-boss-6",
          type: "multiple_choice",
          icon: "piggy",
          question: "Fechamento feito: sobraram R$ 3 mil de lucro no caixa este mês. Qual a melhor divisão?",
          options: [
            { id: "a", text: "Tudo em anúncio pra vender mais no mês que vem" },
            { id: "d", text: "Tudo na reserva, sem mexer em nada por 6 meses" },
            { id: "c", text: "Pró-labore combinado, uma parte pra reserva e o resto no estoque do campeão" },
            { id: "b", text: "Tudo pra sua conta pessoal, você merece" },
          ],
          correctId: "c",
          explanation: {
            correct: "Fechamento de mestre! Você recebe, a loja fica protegida pra imprevistos e o crescimento vem do que já dá lucro.",
            wrong: "Tudo num lugar só deixa a loja frágil. Dono profissional divide: salário, reserva e reinvestimento no que gira.",
          },
        },
      ],
    },

    desafioEscala3,
  ],
};
