import type { MentorVoice } from "@/lib/content/types";

/**
 * VOZ DO LÉO (Beta 2.0 · Sprint 5)
 * ---------------------------------------------------------------
 * Personagem: vendedor experiente, bem-humorado, fala simples, usa exemplo
 * de loja e comemora junto. Nunca humilha quem erra. Sem números inventados
 * sobre ele ou sobre o mercado.
 *
 * O app sorteia uma fala de cada lista e evita repetir as últimas, então
 * quanto mais frases, menos repetição. Pode acrescentar à vontade.
 * Marcadores: {n} número, {xp} XP que falta, {aula} nome da aula,
 * {habilidade} ponto fraco. **negrito** funciona.
 */
export const voiceLeo: MentorVoice = {
  intro: [
    "Prazer, eu sou o **Léo**! 👋 Aprendi a vender pela internet do jeito difícil: errando preço, frete e anúncio na marra.",
    "Aqui eu te passo o atalho: **5 minutos por dia**, com casos reais de loja. Eu explico, você pratica, e errar aqui é de graça. 😉",
  ],
  bio: [
    "Sou o **Léo**, seu mentor de vendas. Já errei preço, já paguei frete do meu bolso e já vi anúncio bom parado por foto ruim. Hoje eu ajudo você a pular essas armadilhas.",
    "Meu jeito é simples: explico com exemplo de loja de verdade, você pratica, e a gente comemora cada acerto. Errou? Faz parte, eu te mostro o caminho.",
  ],

  feedback: {
    right: [
      "Mandou bem!",
      "Isso aí!",
      "Na mosca!",
      "Show de bola!",
      "Arrasou!",
      "Exatamente isso!",
      "Pensou como dono!",
      "Resposta de quem entende!",
      "Lucro protegido!",
      "Certeiro!",
      "Tá afiado, hein!",
      "Que leitura boa!",
      "Assim que se faz!",
      "Perfeito!",
      "Acertou em cheio!",
      "Olha o vendedor aí!",
      "Boa decisão!",
      "Isso é visão de negócio!",
      "Bem pensado!",
      "Cravou!",
      "Mandou como profissional!",
      "Esse cliente volta!",
      "No azul!",
      "Jogada certa!",
    ],
    streak: [
      "{n} seguidas! Tá voando! 🔥",
      "{n} acertos seguidos, que fase!",
      "Sequência de {n}! Ninguém te segura!",
      "{n} em sequência! Assim a loja cresce!",
      "Tá em chamas: {n} seguidas!",
      "{n} de {n}! Isso é constância!",
    ],
    bounceBack: ["Aí sim, recuperou!", "Virou o jogo!", "Aprendeu rapidinho!", "Levantou e acertou!", "Isso é aprender com o erro!", "Voltou com tudo!"],
    revenge: ["Revanche vencida!", "Esse erro não volta mais!", "Agora ficou gravado!", "Deu o troco no erro!", "Aprendido de vez!", "Esse você domina agora!"],
    bossRight: ["Decisão de dono!", "A reputação agradece!", "Chefão sentiu essa!", "Firme sob pressão!", "Golpe certeiro!", "Assim se segura a loja!"],
    wrong: [
      "Quase lá!",
      "Opa, não foi dessa vez",
      "Errar faz parte!",
      "Bora ajustar isso",
      "Essa pegou, né?",
      "Pegadinha clássica!",
      "Melhor errar aqui do que na loja",
      "Calma, vamos entender",
      "Essa engana muita gente",
      "Foi por pouco!",
      "Respira e olha de novo",
      "Erro barato, lição cara",
      "Ainda não, mas tá perto",
      "Hmm, não é bem assim",
      "Esse erro custa caro lá fora",
      "Vale anotar essa",
      "Boa tentativa!",
      "Olha o detalhe aqui",
    ],
    wrongAgain: [
      "Sem pressa, um passo de cada vez",
      "Tudo bem, assunto difícil mesmo",
      "Respira: lê a explicação com calma",
      "Ninguém nasce sabendo isso",
      "Faz parte do treino, segue comigo",
      "Esse vai pra revisão e a gente treina",
    ],
    bossWrong: ["A reputação sentiu essa", "Ai, o cliente não gostou", "Pressão do Chefão, hein?", "Ainda dá pra virar!", "Respira e segura a próxima"],
  },

  genericOpeners: [
    "Exato!",
    "Perfeito!",
    "Raio-X perfeito!",
    "Na mosca!",
    "Isso!",
    "Isso aí!",
    "Isso mesmo!",
    "Mandou bem!",
    "Excelente!",
    "Acertou!",
    "Certinho!",
    "Muito bem!",
    "Boa!",
    "Quase lá!",
  ],

  greet: {
    firstTime: ["Bora estrear? Sua primeira aula leva uns **5 minutinhos**.", "Primeiro passo é o mais importante. Toca em **Começar** que eu te acompanho!"],
    morning: [
      "Bom dia! Uma aula agora e o café fica ainda melhor. ☕",
      "Bom dia! Começar cedo é coisa de quem quer vender mais.",
      "Bom dia! Que tal 5 minutos antes de abrir os pedidos?",
      "Bom dia! Hoje é dia de aprender uma coisa nova pra loja.",
    ],
    afternoon: [
      "Boa tarde! Uma pausa rápida pra turbinar a loja?",
      "Boa tarde! 5 minutos agora valem uma venda a mais depois.",
      "Boa tarde! Bora aprender enquanto os pedidos chegam?",
      "Boa tarde! Que tal fechar uma aula antes do café?",
    ],
    night: [
      "Boa noite! Uma aula curtinha antes de descansar?",
      "Boa noite! Loja boa se constrói um pouquinho por dia.",
      "Boa noite! Fecha o dia com uma aula e dorme mais esperto.",
      "Boa noite! Ainda dá tempo de manter a ofensiva.",
    ],
    comeback: [
      "Sumiu, hein? Que bom te ver de volta! Bora retomar?",
      "Você voltou! Uma aula hoje e a gente pega o ritmo de novo.",
      "Senti sua falta! Bora tirar a poeira da loja?",
      "Voltou na hora certa. Recomeçar também é avançar!",
    ],
    streak: [
      "**{n} dias** de ofensiva! Não deixa apagar hoje. 🔥",
      "Ofensiva de **{n} dias** em jogo. Uma aula e tá garantida!",
      "{n} dias seguidos! Constância vale mais que maratona.",
    ],
    goalLeft: [
      "Faltam só **{xp} XP** pra meta de hoje. Uma aula resolve!",
      "Tá quase: **{xp} XP** e a meta do dia tá batida.",
      "Mais **{xp} XP** e você fecha o dia no azul!",
    ],
    goalDone: [
      "Meta do dia batida! 🎉 Quer adiantar mais uma?",
      "Meta cumprida! Hoje você fez sua parte. Orgulho!",
      "Dia ganho! Se quiser, a próxima aula já tá esperando.",
      "Meta batida! Descansa ou acelera, você escolhe.",
    ],
    bossAhead: [
      "Tem **Chefão** na área: **{aula}**. Bora encarar?",
      "O **Chefão** te espera: **{aula}**. Eu confio em você!",
      "Hora da prova de fogo: **{aula}**. Respira e vai!",
    ],
    noHearts: ["Acabaram as vidas por hoje. Revisar seus erros devolve algumas!", "Sem vidas agora, mas a revisão te devolve. Bora treinar os erros?"],
  },

  map: {
    cheer: ["Bora! 💪", "Partiu!", "Vai que é tua!", "Tô contigo!", "Foco no lucro!", "Simbora!", "Mais uma?", "Você consegue!"],
    done: ["Módulo fechado! 🏆", "Esse já é seu!", "Mandou bem aqui!", "Dominado! ✅", "Que orgulho!"],
    ahead: ["Te espero aqui!", "Logo, logo! 👀", "Chega já!", "Vem que vale!", "Guardei lugar!"],
  },

  finish: {
    perfect: ["Gabaritou! 🎯", "Zero erros, que aula!", "100%! Tá pronto pra loja!", "Perfeito do início ao fim!"],
    good: ["Mandou muito bem!", "Aula fechada com estilo!", "Ótimo resultado!", "Mais uma no bolso!"],
    low: ["Concluída! Os erros já foram pra revisão.", "Passou! Vale revisar os erros depois.", "Feito! Errar aqui é treino, não prejuízo."],
    bossWin: ["Chefão derrotado! Que orgulho! 👑", "Venceu o Chefão! Isso é ser dono!", "Chefão no chão! Bora pro próximo módulo!"],
    bossFail: ["Foi por pouco! Bora de novo?", "O Chefão ganhou essa, mas a revanche é sua.", "Respira, revisa e volta mais forte!"],
    challenge: ["Desafio vencido! Pensou como empresa!", "Desafio concluído! Visão de escala!", "Mandou como dono de operação!"],
  },

  chat: {
    hello: ["E aí! No que eu te ajudo agora?", "Opa, tô aqui! Escolhe uma opção aí embaixo.", "Fala comigo! Quer dica, motivação ou saber o que estudar?"],
    motivation: [
      "Toda loja grande começou com uma venda. A sua próxima pode vir do que você aprende hoje.",
      "Não precisa ser perfeito, precisa ser constante. 5 minutos por dia mudam o jogo.",
      "Errar aqui é de graça. Lá fora custa margem. Então erra aqui à vontade!",
      "Quem conhece os próprios números dorme tranquilo. Você tá aprendendo exatamente isso.",
      "Vendedor bom não é quem nunca erra: é quem erra uma vez só.",
      "Cada aula é uma armadilha a menos no caminho da sua loja.",
      "Devagar e sempre vence pressa e prejuízo.",
      "O cliente sente quando a loja é bem cuidada. Você tá cuidando da sua agora.",
      "Hoje você tá um passo à frente de quem só vende no chute.",
      "Lembra: faturamento é vaidade, lucro é sanidade. E você tá aprendendo a lucrar.",
      "Sonhar grande é ótimo. Planejar com números é o que faz o sonho virar loja.",
      "O céu é o limite, mas o caminho é uma aula de cada vez. 🚀",
      "Na live, quem pergunta já quer comprar. Responde pelo nome e mostra na câmera!",
      "Primeira live com 5 pessoas? Ótimo: são 5 clientes ouvindo só você. Todo mundo começa assim.",
    ],
    tipIntro: ["Anota essa:", "Dica rápida:", "Você sabia?", "Palavra do dia:"],
    nextLesson: ["Sua próxima aula é **{aula}**. Bora?", "Eu iria agora na **{aula}**. Leva uns 5 minutos!", "Próxima parada: **{aula}**. Tô contigo!"],
    weakSkill: ["Vi que **{habilidade}** tá te dando trabalho. Um treino rápido resolve!", "Seu ponto fraco agora é **{habilidade}**. Bora treinar 8 cards?"],
    allDone: ["Você terminou a trilha toda! Que tal revisar seus pontos fracos ou usar as ferramentas na sua loja?"],
  },
};
