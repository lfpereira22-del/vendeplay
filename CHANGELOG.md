# Histórico de versões do VendePlay

Cada versão fica guardada num ramo próprio no GitHub (`beta-1.0`, `beta-1.1`...), com o
código e o conteúdo exatamente como estavam. Esses ramos não recebem mudanças depois de criados. O número aparece no rodapé do app e vai junto
nas métricas (`app_open`) e nos feedbacks, para comparar antes e depois de cada mudança.

## Como numerar

- **Beta 1.1, 1.2...**: ajustes de conteúdo nas aulas que já existem (textos, perguntas,
  respostas, números, imagens).
- **Beta 2.0**: um pacote grande, como um módulo novo ou o lançamento do Pro.
- A cada versão: subir `release.version` em `src/config/app.config.ts`, anotar aqui o que
  mudou e criar o ramo da versão no GitHub.

## Cuidados ao mexer no conteúdo das aulas

- **Não mude os `id` das aulas** (`1-1`, `2-boss`, `3-desafio`...): o progresso de quem já
  jogou está guardado por esse id. Trocar o id faz a aula aparecer como não feita.
- **Não mude os `id` dos cartões** (`c-1-1-2`...) das perguntas: a fila de revisão de cada
  pessoa aponta para eles. Para uma pergunta totalmente nova, use um id novo; a antiga
  some da revisão sozinha.
- Pode mudar à vontade: títulos, textos, alternativas, explicações, números das contas,
  ordem dos cartões, imagens e XP.
- Nas perguntas, o `correctId` precisa continuar apontando para a alternativa certa.

---

## Em desenvolvimento (próxima versão)

**Ninguém fica preso numa versão antiga**

- Problema visto nos dados: uma pessoa abria o app quase todo dia ainda na 2.7 (de 22/12). Era
  uma aba do Chrome no Android aberta há dias: ao voltar, o Chrome reabria a cópia salva e o
  service worker aceitava essa cópia velha.
- `public/sw.js` (cache v40): a página sempre pergunta ao servidor se há versão nova
  (`cache: "no-cache"`), mesmo quando o Chrome reabre uma aba antiga. Quando o service worker é
  atualizado, as páginas abertas com a versão antiga recarregam sozinhas (só numa atualização,
  nunca na primeira visita). O registro usa `updateViaCache: "none"` e procura atualização
  sempre que a pessoa volta para o app.
- `/version.json` + `UpdateChecker`: ao abrir, ao voltar para o app (no máximo a cada 5 min) e
  ao trocar de tela, o app compara a sua versão com a publicada e recarrega uma única vez se
  estiver velho. Nunca recarrega no meio de uma lição ou do cadastro: espera a pessoa sair.

## Beta 2.14 · Proteção contra cópia e abuso (26/12/2026)

Ramo: `beta-2.14`.

**Proteção contra cópia e abuso**

- **Robôs de IA e de cópia barrados**: `robots.txt` pede para ~30 robôs não entrarem (GPTBot,
  ClaudeBot, Google-Extended, CCBot, Bytespider, PerplexityBot, AhrefsBot, SemrushBot...) e o
  servidor (`src/proxy.ts`) responde 403 para eles e para programas de copiar site (HTTrack, Wget,
  Scrapy, python-requests). Google, Bing e as prévias de link do WhatsApp/Facebook continuam
  liberados. Lista única em `src/lib/blocked-bots.ts`.
- **Cabeçalhos de segurança**: o site não pode ser mostrado dentro de outro (X-Frame-Options e
  frame-ancestors), nosniff, Referrer-Policy, Permissions-Policy (sem câmera, microfone e
  localização), COOP, `X-Robots-Tag: noai, noimageai` e sem o cabeçalho "X-Powered-By".
- **Rodapé**: "© 2026 VendePlay · Feito por LFPereira22 · Todos os direitos reservados ·
  Termos de uso" em todas as telas com rodapé e na lateral do computador. A assinatura passou
  a ser LFPereira22 (sem pontos) em todo o app.
- **Termos de uso** (`/termos`): direitos autorais (Leis 9.610/98 e 9.609/98), o que não é
  permitido (cópia, robôs, treino de IA, apps derivados), o que pode, aviso de conteúdo
  educativo e de IA, dados e versão beta. Revisar com advogado antes do lançamento do Pro.
- **Banco** (migração `20261226_event_feedback_limits.sql`, já aplicada): limite de 600 eventos
  por pessoa por hora e 30 feedbacks por dia; o excesso é ignorado sem erro e a hora do registro
  é sempre a do servidor. Uso real hoje: pico de 37 eventos por hora.

## Beta 2.13 · Gerador de Anúncio com IA (26/12/2026)

Ramo: `beta-2.13`.

**Gerador de Anúncio** (`/calculadora/anuncio`)

- A pessoa digita o produto uma vez, em 3 passos curtos (o produto, os detalhes, para quem
  vende) e escolhe o canal. Só o nome é obrigatório; campo em branco não entra no prompt, para a
  IA não inventar.
- O app monta um kit com 4 partes, cada uma com **Abrir no ChatGPT** e **Copiar**:
  1. **Texto do anúncio**: 5 títulos no limite do canal, descrição em blocos, ficha técnica,
     perguntas frequentes e palavras-chave.
  2. **Fotos com IA**: até 6 prompts (capa, em uso, detalhe, medidas, o que vem na caixa, cores)
     que **editam a foto real** do produto, em português ou inglês. A capa segue a regra do canal
     (fundo branco no Mercado Livre, Amazon e Magalu).
  3. **Vídeo curto**: 3 roteiros de 30 segundos.
  4. **Respostas prontas**: as 8 perguntas que o produto vai receber.
- **Meus produtos**: os produtos ficam salvos no aparelho (não vão para a nuvem), para abrir o
  kit de novo, editar ou apagar.
- **Nota do anúncio**: a pessoa cola o título (e a descrição, se quiser) e recebe uma nota de
  0 a 100 na hora, com o que arrumar: tamanho para o canal, palavras de promoção, CAIXA ALTA,
  emoji, palavra repetida, se começa pelo produto, tamanho e blocos da descrição. Tudo no
  aparelho, sem IA.
- Limites de título usados (dez/2026; fontes divergem em alguns canais, então o app usa o valor
  mais seguro e pede para conferir no painel): Mercado Livre 60, Amazon 75, Shopee 100,
  TikTok Shop 100, Magalu 100 (ideal ~60), loja própria 70. Ficam em `src/data/ecommerce/gerador.ts`.
- Comandos de IA: botão **Preencher com um produto seu** usa os dados salvos no Gerador.
- Atalho em destaque em **Suas ferramentas**; as missões "Reescreva o título do seu anúncio" e
  "Deixe o seu canal de venda pronto" ganharam botão para o Gerador.
- Métricas: usa o evento `tool_use` que já existe (`tool: anuncio` e `tool: nota_anuncio`);
  sem mudança no banco.

## Beta 2.12 · Comandos de IA e Missões práticas (26/12/2026)

Ramo: `beta-2.12`.

Ideias tiradas da análise da Click.IA.

- **Comandos de IA** (`/calculadora/comandos`): 12 comandos prontos para vendedor em 4 grupos
  (Anúncio, Atendimento, Vendas e divulgação, Gestão). A pessoa preenche os campos e toca em
  **Abrir no ChatGPT** (o comando já vai digitado) ou **Copiar** para colar em qualquer IA.
  Campo vazio vira `[CAMPO]` para completar na IA. O que foi digitado fica salvo só no aparelho.
  Cada comando mostra a aula que ensina o assunto. 4 comandos marcados como Pro (só valem quando
  o controle Grátis × Pro for ligado). Conteúdo em `src/data/ecommerce/comandos.ts`.
- **Missões práticas** (`/missoes`): 11 tarefas na loja de verdade, uma por módulo. Cada uma
  libera ao concluir uma aula, tem passo a passo para marcar (fica salvo no progresso, inclusive
  na nuvem) e vale **+30 XP** uma vez só, contando para a meta do dia e a ofensiva. Algumas trazem
  o comando de IA ou a tela do app que ajuda (ex.: Calculadora). Conteúdo em
  `src/data/ecommerce/missoes.ts`.
- Onde aparecem: cartão na Trilha (a missão em andamento ou a próxima liberada), aviso
  "Missão prática liberada!" na vitória da aula e os dois atalhos novos em **Suas ferramentas**
  (Calculadora e Perfil).
- Verificação de conteúdo: confere campos dos comandos, aulas e comandos das missões.
- Métricas: eventos `command_use`, `mission_open` e `mission_complete`; o Painel mostra quem
  cumpriu missão e quem usou comando (migração `20261226_missions_commands_events.sql`, já aplicada).

---

## Beta 2.11 · Espaços para as imagens novas (24/12/2026)

Ramo: `beta-2.11`.

### Espaços para as imagens novas (lote 4)

Nada muda na tela enquanto a imagem não existir. Cada uma entra sozinha quando o arquivo for publicado.

- **Capas das Novidades** (`novidade-<slug>.webp`, 16:9 + `-800`): o cartão vira "revista" (imagem em cima),
  a capa aparece no topo do artigo e vira a imagem da prévia no WhatsApp/Google (antes era a imagem geral do app).
- **Comemorações na vitória**: cartão extra "Fase X concluída!", "Ofensiva de N dias!" (3, 7, 14, 30...) ou
  "Meta do dia batida!" (só quando a meta é batida naquela aula). `meta-do-dia` também troca o ícone do cartão do início.
- **Avatares do Perfil** (`avatar-1` a `avatar-8`): botão para escolher o "seu vendedor"; aparece também no painel
  "Seu dia" do computador. Fica salvo no progresso (`avatar`).
- Perfil: sem objetivo respondido, não mostra mais "· —" ao lado do nível.

---

## Beta 2.10 · Mais imagens (24/12/2026)

Ramo: `beta-2.10`.

### Imagens

- **8 imagens novas**: capas das Fases 0 e 1, capa do Módulo 1 e as ilhas 0.4, 1.1, 1.2, 1.3 e 1.5.
- **15 ilustrações de volta às aulas**: imagens antigas que estavam paradas agora aparecem no
  primeiro cartão do Léo das aulas 2.1, 2.3, 3.1, 4.4, L.1, 5.1, 5.3, 6.1, 6.2, 7.4, 8.1, 8.2, 9.3
  e dos Chefões dos Módulos 8 e 9 (antes só 2 aulas tinham ilustração).
- **Guia `docs/imagens-lote-4.md`**: as 52 imagens que faltam, em ordem de prioridade, com os
  prompts, mais 17 ideias novas (capas das Novidades, momentos de comemoração e avatares do Perfil).

---

## Beta 2.9 · Início curto e métricas (23/12/2026)

Ramo: `beta-2.9`.

### Início curto

- **Cadastro com uma pergunta só**: fica a da experiência (decide por onde a pessoa começa). A meta diária
  começa em 5 min por dia e continua trocável no Perfil. A 1ª pergunta de verdade chega em 3 toques, antes eram 6.
- **Léo mais rápido**: um balão de apresentação em vez de dois, e as opções aparecem na hora (antes esperavam ~2 s).
- **Objetivo na 1ª vitória**: "qual é o seu objetivo?" aparece na tela de "Lição concluída" de quem ainda não
  respondeu (opcional, dá para seguir sem). Novo evento `goal_set`; o painel soma o objetivo do cadastro antigo e o novo.
- **Lição 0.1 sem o cartão de boas-vindas repetido**: o 1º quiz chega depois de um cartão só.
- **Robôs fora das métricas**: navegadores automáticos e robôs de busca/prévia não geram eventos nem criam
  usuário anônimo. O funil passa a contar só gente.
- Migração `20261223_goal_set_event.sql` (já aplicada no banco).

### Etapa 1: medir e ser encontrado

- **Painel, Funil da trilha**: quantos testadores do período abriram o app, fizeram o cadastro,
  começaram uma aula e concluíram 1, 3 e 10 aulas, com a maior queda destacada em vermelho e
  quantos voltaram em outro dia.
- **Painel, Novidades**: por artigo, quantos abriram, leram até o fim, compartilharam e clicaram
  no botão, e quantos chegaram por um link compartilhado antes de fazer o cadastro.
- Eventos novos `news_open`, `news_read`, `news_share` e `news_cta` (migração
  `supabase/migrations/20261223_news_events_funnel.sql`, já aplicada no Supabase).
- **Google**: `/sitemap.xml` (início, Novidades e cada artigo), `/robots.txt` (o painel fica de
  fora), endereço canônico e dados estruturados de artigo (schema.org) em cada Novidade.

---

## Beta 2.8 · Versão para computador (23/12/2026)

Ramo: `beta-2.8`.

- **Celular continua igual.** Tudo abaixo só aparece em telas de 1024 px ou mais.
- **Menu na lateral esquerda** (`src/components/layout/DesktopChrome.tsx`): as mesmas abas do
  menu de baixo (com o número de erros e a bolinha das Novidades), botão de música e "Conheça o Pro".
  No computador, o menu de baixo e a música flutuante saem de cena.
- **Painel na direita**: Seu dia (ofensiva, XP e vidas, meta do dia), a novidade mais recente
  não lida, o cartão do Pro e o QR code "Leve no celular" (`public/images/qr-vendeplay.svg`).
  Na Trilha, a novidade e o Pro saem da coluna do meio para não repetir.
- **Telas largas** (a partir de 1280 px, `useWideLayout()`): Calculadora em duas colunas, com os
  dados à esquerda e o resultado fixo à direita; Dicionário e Novidades em grade de 2 colunas;
  artigo com largura boa de leitura.
- Aulas, onboarding e painel continuam na coluna central, sem as laterais.

---

## Beta 2.7 · Live Commerce e Novidades (22/12/2026)

Ramo: `beta-2.7`.

- **Bônus Live Commerce** (Fase 2, depois do Módulo 4): 5 aulas sobre vender ao vivo no
  TikTok Shop, na Shopee e no Instagram. A L.1 é grátis, e as outras e o Chefão "A Live da Virada"
  (medalha Estrela da Live) são Pro. É bônus: não trava a trilha principal, e a ordem
  vale só dentro dele (`bonus: true` no módulo, fora da sequência obrigatória do motor).
  Conteúdo em `src/data/ecommerce/v2/modulo-live.ts`.
- **Dicionário**: 2 termos novos, Live Commerce e Afiliado (32 no total).
- **Novidades** (`/novidades`, nova aba no menu de baixo): artigos curtos com "Em 30
  segundos", "Como aplicar hoje", botão para a aula ou a Calculadora, fontes e botão de
  compartilhar. Ler até o fim dá +10 XP (uma vez por artigo, salvo no progresso).
  Bolinha vermelha no menu e cartão na Trilha quando há artigo novo. Cada artigo tem
  endereço próprio para mandar no WhatsApp, e quem ainda não usa o app vê o convite "Começar grátis".
  6 artigos de estreia: frete do Mercado Livre, degrau dos R$ 80 da Shopee, comissão do
  TikTok Shop, primeira live em 7 passos, vender em janeiro e Reforma Tributária para MEI.
  Como publicar um novo: `docs/live-e-novidades.md`.
- Imagens novas para gerar: Lote V em `docs/prompts-imagens.md` (capa, 5 ilhas e medalha).

---

## Calculadora de Preço · 1ª versão (anotação antiga, já publicada antes da Beta 2.4)

- **Calculadora de Preço** (`/calculadora`, aba "Calcular" no menu de baixo): a pessoa informa
  custo do produto, embalagem, outros custos e imposto (MEI, Simples 4%, 6% ou outro), escolhe
  os canais (Mercado Livre Clássico e Premium, Shopee, TikTok Shop, Amazon, Magalu, loja própria,
  WhatsApp/Instagram) e vê o preço ideal para a margem que quer, ou o lucro de um preço
  que quer testar. Mostra para onde vai o dinheiro de cada venda e avisa quando um preço
  logo abaixo de um degrau de taxa dá mais lucro. As taxas de cada canal são editáveis
  (faixas de preço, frete grátis, pagamento, anúncio) e ficam salvas no aparelho.
- Taxas de referência em `src/lib/tools/pricing-channels.ts` (dezembro de 2026). Revisar
  quando os canais mudarem as regras.
- Painel: novo número "Usaram a calculadora" (evento `tool_use`).

## Beta 2.6 · 22/12/2026 (calculadora: preço mínimo, markup, perdas, mês e reputação)

- **Calculadora, 5 melhorias** (sugestões 1 a 5 de `docs/calculadora-pesquisa.md`):
  - **Preço mínimo** (lucro zero) e **markup** (quantas vezes o preço cobre o custo) em cada canal.
  - **Perdas e devoluções (%)** no custo do produto, que entram na conta e no preço ideal.
  - **Vendas por mês** (opcional): cada canal mostra quanto sobra no mês.
  - **Reputação no Mercado Livre** (verde ou nova, amarela, laranja ou vermelha): o frete grátis a partir
    de R$ 79 fica cerca de 20% mais caro na amarela e o dobro na laranja/vermelha. Só vale para as
    taxas padrão; quem ajustou o frete à mão fica com o valor que digitou.

## Beta 2.5 · 22/12/2026 (calculadora com as taxas de dezembro)

- **Calculadora com as taxas de dezembro de 2026** (pesquisa e fontes em `docs/calculadora-pesquisa.md`):
  - Mercado Livre: desde março de 2026 o envio por Full, Coleta ou Agência cobra um custo de envio em toda
    venda, por faixa de preço. Saiu o "R$ 6,50 abaixo de R$ 79 + R$ 22 de frete" e entrou a tabela de 8
    faixas (pacote de 0,5 a 1 kg, reputação verde): R$ 6,05 a R$ 8,45 abaixo de R$ 79 e R$ 14,45 a R$ 24,45
    a partir de R$ 79. O frete agora aceita várias faixas (`shipping: ShipBand[]`); taxas ajustadas no
    formato antigo são convertidas sozinhas (`normalizeFees`).
  - Novo canal: **Shein** (16%). Shopee e TikTok Shop conferidos (sem mudança). Notas de Amazon, Magalu
    e venda direta atualizadas.
  - Mais clareza: "O canal fica com R$ X (Y% do preço)", percentual em cada linha da conta e o quadro
    **"Tabela de taxas"** de cada canal com todas as faixas e a do preço atual em destaque.

## Beta 2.4 · 22/12/2026 (momentos do Pro e música flutuante)

- **Momentos do Pro** (`src/lib/proMoments.ts`): a tela do Pro abre sozinha só em boas horas, ao voltar
  pra Trilha depois de vencer um Chefão ou de concluir uma aula a partir da 3ª. No máximo uma vez a cada
  3 dias e nunca para quem já é Pro ou já entrou na lista. Nessa visita o convite de instalar espera a
  próxima, pra não abrir uma tela em cima da outra.
- **Cartão "Conheça o VendePlay Pro"** na Trilha, discreto, com o preço a partir de R$ 9,90/mês.
- **Música flutuante** (`FloatingMusic`): saiu do topo e virou uma bolinha acima do menu de baixo, nas
  telas principais. Toque liga/desliga; arraste e ela gruda na lateral mais próxima; a posição fica salva.
- Tela do Pro: o texto do motivo no topo não é mais cortado em celular pequeno.

## Beta 2.3 · 21/12/2026 (preços do Pro e nome no topo)

- **Preços do Pro** na tela do Pro, com 3 planos (`appConfig.pro.plans`): Anual R$ 9,90/mês (mínimo 12 meses),
  Semestral R$ 12,90/mês (mínimo 6 meses) e Mensal R$ 19,90/mês (mínimo 1 mês). A lista de espera aceita o
  plano semestral (migração `20261221_pro_plano_semestral.sql`, já aplicada) e o painel mostra "Semestral".
- **Nome VendePlay de volta no topo** ao lado do logo em celulares de 350 px ou mais. Para caber: em tela
  estreita a música sai do topo (continua no Perfil), os contadores ficam mais juntos e a coroa some abaixo de 380 px.

## Beta 2.2.1 · 21/12/2026 (correção no celular)

- **Calculadora no celular:** em telas de até 390 px o cabeçalho (título + instalar + música + contadores)
  passava da largura da tela; o navegador reduzia o zoom e o menu de baixo sumia, parecendo que a
  calculadora não carregava. Agora o título encolhe, a música sai do cabeçalho em tela estreita nas
  páginas com título e nenhuma página consegue ficar mais larga que a tela (`overflow-x: clip`).

## Beta 2.2 · 20/12/2026 (novo visual do Léo e capas)

- **Imagens (lote 3):** lista completa do que falta em `docs/imagens-lote-3.md` (52 imagens, com prompts).
  Novos espaços prontos: capas dos Módulos 3 a 7 (`capa-m3` … `capa-m7`) e rostos da Paula e da
  Distribuidora Real no chat. Sem o arquivo, o app continua mostrando o ícone ou as iniciais.
- **Novo visual do Léo:** foto principal nova (sem óculos) e os 4 rostos por humor (feliz, pensativo,
  comemorando, preocupado). Capas novas dos Módulos 3, 5 e 7. Cache `vendeplay-v39`.

## Beta 2.1 · Sprint 5 (o Léo de verdade)

- **Apresentação do Léo** no cadastro: dois balões contando quem ele é e o combinado ("eu explico, você
  pratica, errar aqui é de graça"), antes da primeira pergunta. Cartão "Conheça seu mentor" no Perfil.
- **Falas sem repetição** (`src/data/ecommerce/leo.ts` + `src/lib/mentor.ts`): bancos de frases por situação e
  o app evita repetir as últimas 40 usadas (memória no aparelho).
  - Feedback de cada resposta: acerto (24 frases), sequência de 3+ acertos ("{n} seguidas!"), acerto depois de
    erro, revanche na revisão, acerto e erro no Chefão, erro (18) e erro seguido com tom calmo.
  - As aberturas genéricas das explicações ("Exato!", "Perfeito!", "Raio-X perfeito!"...) saem do texto: o
    título vem do Léo. As especiais ("Jogada de mestre!", "Visão de dono!") continuam como título.
  - Os textos padrão do Raio-X agora têm 4 versões (cada card sempre com a mesma).
  - O rosto do Léo aparece no feedback, com o selo de certo ou errado.
- **Léo conforme o momento**: balão no topo da Trilha que muda com a hora do dia, a ofensiva, a volta depois
  de dias sem jogar, a meta do dia, o Chefão chegando e as vidas zeradas. Na tela de vitória ele comenta o
  desempenho (gabaritou, foi bem, Chefão vencido ou "bora de novo").
- **Conversar com o Léo**: tocar no balão da Trilha (ou no Perfil) abre um papo com respostas prontas, sem
  custo e funcionando offline: "Me dá uma dica" (termo do Dicionário), "O que eu estudo agora?" (próxima aula
  e ponto fraco da Revisão Inteligente), "Me motiva" e "Quem é você?".
- **Rostos por humor** (feliz, pensativo, comemorando, preocupado) em `track.mentor.moods`. Enquanto os
  arquivos não existem, aparece o `leo.webp`. Prompts no Lote L de `docs/prompts-imagens.md`.
- Versão `2.1`. Cache do app: `vendeplay-v38`.

## Beta 2.0 · 20/12/2026 (Sprint 4: Pro, Revisão Inteligente e ferramentas)

Fecha a Beta 2.0. Ramo da versão: `beta-2.0`.

- **Matriz Grátis × Pro** (`src/lib/access.ts`, adaptada do `index.ts` da especificação):
  - Grátis: Fase 0, Fase 1 (M1 e M2), Módulo 3 e a Aula 4.1 (degustação do M4).
  - Pro: o resto do M4 (com o Desafio de Escala 1), Fases 3 e 4, vidas ilimitadas, Revisão Inteligente e
    as ferramentas.
  - Capítulos de abertura sempre abertos; aula já concluída nunca tranca.
  - **Interruptor `appConfig.pro.gating`**, desligado no beta: tudo continua liberado. Para ligar quando o
    pagamento existir: variável `NEXT_PUBLIC_PRO_GATING=true` na Vercel e publicar de novo.
  - Módulo e aula agora têm `access` (`free`, `partial`, `pro`) no lugar do antigo `premium`.
  - Na trilha, o M4 mostra o selo “PRO · Degustação grátis”; aula Pro abre a tela do Pro.
- **Tela do Pro**: benefícios novos (trilha inteira, vidas ilimitadas, Revisão Inteligente, ferramentas)
  e a lista do que continua grátis.
- **Revisão Inteligente** (`src/lib/review.ts`): o app conta acertos e erros por habilidade (Preço e margem,
  Anúncios, Logística, Atendimento, Ads, Gestão, Primeiros passos), aponta o ponto mais fraco e monta treinos
  de 8 cards: primeiro os erros pendentes, depois cards das aulas já feitas. Fica em Revisar; a Trilha mostra
  o ponto fraco no cartão de erros. Os 19 cards antigos sem habilidade ganharam uma.
  - No treino, só erro de verdade revisado devolve vida.
- **Checklist Anti-Erro** (`/calculadora/checklist`), prêmio do Chefão 5: 8 conferências por pacote
  (preparo, embalagem, etiqueta, coleta) e a contagem de pacotes do dia, salvos no aparelho.
- **Simulador de DRE & Escala** (`/calculadora/dre`), prêmio do Desafio de Escala 3: modelos de 100, 300 e
  1.000 pedidos, os números da loja, a DRE completa, a saúde do lucro e o ponto de equilíbrio (com e sem
  pró-labore). Conta da especificação (`calculateDRE`).
- As ferramentas aparecem no topo da Calculadora e no Perfil (trancadas até vencer o desafio) e na tela de
  vitória (“Ferramenta desbloqueada!”). Os textos do Chefão 5 e do Desafio 3 voltaram a citar o prêmio.
- Versão `2.0` no rodapé. Cache do app: `vendeplay-v37`.

### Beta 2.0 · Sprint 1 (base)

- **Fases**: a trilha agora tem 5 fases (`src/data/ecommerce/fases.ts`), cada uma com um
  **Capítulo de Abertura** em `/fase/[id]`. O capítulo abre sozinho antes da primeira aula
  de uma fase e pode ser relido pelo cabeçalho da fase no mapa.
  Transição até a Sprint 3: Fase 0 = Módulo 0, Fase 1 = Módulo 1, Fase 4 = Módulos 2 e 3;
  Fases 2 e 3 aparecem como "Em breve".
- **4 selos** (`CalloutBox`): Pulo do Gato, Olho no Prejuízo, Traduzindo e Guarde Isso.
  Campo `callout` nos cartões de fala e nas explicações. Primeiros usos nas aulas 1.1, 1.2,
  1.3 e 1.4.
- **Raio-X** (cartão `xray`): achar os erros escondidos num anúncio, extrato, envio ou painel.
  Piloto no fim da aula 1.3 (cartão `c-1-3-6`).
- **Menu**: Trilha · Calculadora · Perfil (o Dicionário entrou na Sprint 2). A revisão virou
  um cartão na Trilha e um atalho no Perfil; o Pro virou a coroa do topo.
- **Progresso**: quem já fez uma aula mais à frente não fica travado quando entram aulas
  novas antes dela. Quem é novo segue a ordem nova.
- **Modo Criador**: agora liga pela variável `NEXT_PUBLIC_ENABLE_CREATOR_MODE=true` na Vercel.
- `npm run check:content`: confere ids, Raio-X e fases, e lista as pendências da Sprint 3
  (47 quizzes com 3 opções e 8 desafios de margem sem slider).

### Beta 2.0 · Sprint 2 (Dicionário + novo Módulo 0)

- **Dicionário do Vendedor** (`/dicionario`, nova aba no menu): 30 termos
  (`src/data/ecommerce/glossario.ts`) com busca sem acento, filtro por categoria, selo
  "Já visto" (termo de uma aula já concluída) e contador "X de 30 vistos". Cada termo abre
  numa janela com definição em 1 frase, exemplo em reais, erro comum e onde praticar.
- O selo **Traduzindo** com `glossaryTermId` agora vira botão "Ver no Dicionário": abre o
  termo por cima da aula, sem perder o progresso.
- **Módulo 0 reescrito** no formato novo (v2) a partir de `src/data/ecommerce/v2/fase-0.ts`:
  5 aulas + Chefão da Bia. Ids mantidos: `0-1`, `0-2`, `0-3`, `0-4`, `0-boss`; a aula nova
  0.4 "Dicionário Parte 2" usa o id `0-3b` (a antiga 0.4 continua `0-4`, agora 0.5).
  Os cartões antigos do Módulo 0 ficaram no ramo `beta-1.0`.
- **Adaptador v2** (`src/lib/content/v2.ts`): módulos escritos no formato da especificação
  (mentor_talk, quiz, visual_battle, order_steps, xray, client_chat) entram direto no app.
- Novos visuais (`InfoCard`, `OptionCard`), reação do cliente no Chefão e texto do mentor
  com parágrafos.
- Métricas: evento `glossary_open` (origem: aula ou dicionário); painel ganhou "Abriram o
  dicionário" e "Leram um capítulo".
- `check:content` também confere os termos do Dicionário citados nas aulas.

### Beta 2.0 · Sprint 3B (Fases 3 e 4 completas: Módulos 5 a 9)

- **Módulo 5 · Estoque, Expedição e Logística**: 5.1 Estação de Embalagem (id antigo `1-4`), 5.2 Peso Cubado,
  5.3 Coleta e SLA (id antigo `3-3`), 5.4 Quando Migrar para o Full e o Chefão “Expedição Relâmpago às 13h”
  (medalha Expedição Ninja).
- **Módulo 6 · Reputação, Atendimento e Crises**: 6.1 Pré-Venda (`1-5`), 6.2 Termômetro (`3-1`), 6.3 Crises no
  Chat, 6.4 Reclamação como Consultoria e o Chefão “O Último Dia do Mês” (medalha Reputação Blindada).
- **Módulo 7 · Devoluções, CDC e Fidelização**: 7.1 CDC na Prática, 7.2 Logística Reversa, 7.3 Unboxing,
  7.4 LTV (`3-2`) e o Chefão “Operação Cliente Fiel” (medalha Cliente Fiel). Desafio de Escala 2 no fim.
- **Módulo 8 · Ads, Curva ABC, Live e Black Friday**: 8.1 (`2-1`), 8.2 (`2-2`), 8.3 (`2-4`), 8.4 Calendário
  Comercial (nova) e o Chefão da Black Friday (`2-boss`, medalha mantida).
- **Módulo 9 · ERP, Loja Própria, DRE e IA**: 9.1 ERP, 9.2 Loja Própria e CAC, 9.3 Números de Dono (`3-5`),
  9.4 IA, Time e Marca Própria e o Chefão “Fechamento do Mês” (`3-boss`, medalha mantida). Desafio 3 no fim.
- Desafios 2 e 3: Raio-X novos (gargalos dos 300 pedidos e riscos da empresa) e plano de 300 → 600 pedidos no
  lugar das perguntas que repetiam outras aulas; o último cartão fecha com “Trilha concluída!”.
- Capítulos das Fases 3 e 4 com o texto novo (sem menção ao Pro).
- Slider de preço aceita outro nome para a comissão (ex.: “Pagamento” na loja própria).
- Chefão do M4: a criadora virou “Paula Organiza” (a Carla é a contadora do M9, agora com foto no formato 2.0).
- Para a Sprint 4: Checklist Anti-Erro (prêmio do Chefão 5) e Simulador de DRE (prêmio do Desafio 3), e no
  spec toda a Fase 3 e a Fase 4 são Pro.
- Correções do conteúdo em `docs/revisao-phase34.md`; texto completo em `docs/revisao-fase-3.md` e
  `docs/revisao-fase-4.md`.
- Cache do app: `vendeplay-v36`.

## Beta 2.0 · Sprint 3B (Fase 2 completa: Módulos 3 e 4)

- **Módulo 3 · Anúncios que Vendem Sozinhos** completo: 3.1 Galeria de Fotos (id antigo `1-3`), 3.2 Títulos
  Buscáveis e Ficha Técnica, 3.3 Descrição Escaneável e Vídeo Curto, 3.4 Variações e Kits e o Chefão
  “Reforma Total do Anúncio Zerado” (medalha Anúncio Campeão).
- **Módulo 4 · Dominando os Canais de Venda** completo: 4.1 Mercado Livre, 4.2 Shopee, 4.3 Vídeo Curto e
  Afiliados, 4.4 Estratégia Multicanal (id antigo `3-4`) e o Chefão “Lançamento Multicanal” (medalha Mestre
  dos Canais). O Desafio de Escala 1 continua no fim.
- Desafio de Escala 1: pergunta nova de ponto de pedido no lugar da de capital de giro (repetia o Chefão
  do M2), ordem do plano ajustada e texto do frete grátis sem valor fixo de faixa.
- Capítulo da Fase 2 com o texto novo (sem menção a grátis/Pro enquanto o Pro está desligado).
- Slider de preço aceita outro nome para o custo extra (ex.: “Afiliada 8%”); novos desenhos de produto
  (luminária e tapete) e ícones (ticket, vídeo).
- Para a Sprint 4: no spec, M3 e a aula 4.1 são grátis e da 4.2 em diante é Pro.
- Correções do conteúdo em `docs/revisao-phase2.md`; texto completo em `docs/revisao-fase-2.md`.
- Cache do app: `vendeplay-v35`.

## Beta 2.0 · Sprint 3B (Fase 1 completa: Módulos 1 e 2)

- **Módulo 1 · Produto, Demanda e Fornecedores** (novo, `src/data/ecommerce/v2/modulo-1.ts`):
  junta o rascunho do Claude com o `phase1.ts` do spec. Aulas 1.1 Produto Certo e Demanda Real,
  1.2 Espionando a Concorrência, 1.3 Fornecedor Confiável, 1.4 Negociando com Fornecedor
  (antiga 2.5, id `2-5`), 1.5 Compra-Teste e Estoque Inicial e o Chefão Primeira Compra sem
  Enrosco (medalha Compra Certeira). A trilha de quem é novo começa em `m1-1` (`firstLessonId`).
- **Módulo 2 · Precificação Lucrativa e Finanças** (reescrito, `src/data/ecommerce/v2/modulo-2.ts`):
  versão do spec com 4 aulas + Chefão "A Conta que Fecha no Azul". Aulas e medalha mantêm os ids
  antigos (`1-1`, `1-2`, `2-3`, `1-boss`, `m1-primeira-venda-no-azul`); a 2.4 Caixa Separado e
  Ponto de Equilíbrio é nova (`m2-4`). Os cartões antigos saíram; erros guardados deles somem
  sozinhos (`engine.normalize`).
- **Correções do spec** (ver `docs/revisao-phase1.md`): quiz do kit com 2, planilha de socorro
  do Chefão 2, batalha da luminária (sem fonte de tomada, que exige Anatel), pedido mínimo da
  Distribuidora Real, taxa fixa ensinada de forma genérica, respostas certas espalhadas entre
  A, B, C e D e alternativas absurdas trocadas por erros reais de iniciante.
- **Slider do formato 2.0** (`margin_slider`): o tradutor `fromV2Module` converte para o desafio
  de margem do motor. Embalagem entra como custo por pedido; o aviso de taxas vira o selo
  "Confira seu canal"; feedback próprio quando o preço passa do teto (`expensiveFeedback`).
  O balão do Léo aceita `image`.
- **Ilustrações novas de produto** (SVG): organizador, mochila, moedor e pote.
- Capítulo da Fase 1 com o texto do spec. Texto completo para revisão em `docs/revisao-fase-1.md`.
- Cache do app: `vendeplay-v34`.

### Beta 2.0 · Sprint 3A (padronização do conteúdo)

- **Quizzes com 4 alternativas**: as 37 perguntas que tinham 3 opções ganharam uma 4ª
  alternativa plausível, e os distratores óbvios demais ("desistir de vender", "ficar bravo")
  foram trocados por erros que um vendedor de verdade cometeria. A resposta certa agora
  varia entre A, B, C e D. Ids das perguntas e das opções antigas mantidos.
- **Desafio de margem só com slider**: os 8 desafios de escolha viraram slider livre, com
  Preço, Taxas, Lucro e Margem em tempo real. Os de kit ganharam **"Monte sua oferta"**
  (avulso × kit) com o slider no preço por unidade. Novo campo `competitorLabel` para tetos
  que não são concorrente ("Teto da campanha", "Preço cheio"). O modo `choice` foi removido.
- **Um arquivo por módulo**: `modulo-1.ts` e `modulo-2.ts` saíram de `track-ecommerce.ts`,
  que agora só monta a trilha.
- **`check:content` virou trava**: roda antes de todo build (`prebuild`). Quiz sem 4 opções,
  mais de 2 cartões de leitura seguidos e desafio de margem sem resposta possível no slider
  (ou que já começa na resposta certa) impedem a publicação.
- **Trilha reorganizada nos 10 módulos da Beta 2.0** (ids das aulas mantidos; só o código
  que aparece na tela mudou):

  | Fase | Módulo | Aulas (id antigo → código novo) |
  |---|---|---|
  | 0 | M0 Primeiros Passos | sem mudança |
  | 1 | M1 Produto, Demanda e Fornecedores | 2-5 → 1.1 |
  | 1 | M2 Precificação Lucrativa e Finanças | 1-1 → 2.1, 1-2 → 2.2, 2-3 → 2.3, 1-boss |
  | 2 | M3 Anúncios que Vendem Sozinhos | 1-3 → 3.1 |
  | 2 | M4 Dominando os Canais | 3-4 → 4.1, Desafio Escala 1 (1-desafio) |
  | 3 | M5 Estoque, Expedição e Logística | 1-4 → 5.1, 3-3 → 5.2 |
  | 3 | M6 Reputação, Atendimento e Crises | 1-5 → 6.1, 3-1 → 6.2 |
  | 3 | M7 Devoluções, CDC e Fidelização | 3-2 → 7.1, Desafio Escala 2 (2-desafio) |
  | 4 | M8 Ads, Curva ABC, Live e Black Friday | 2-1 → 8.1, 2-2 → 8.2, 2-4 → 8.3, 2-boss |
  | 4 | M9 ERP, Loja Própria, DRE e IA | 3-5 → 9.1, 3-boss, Desafio Escala 3 (3-desafio) |

  - Primeira aula de quem não faz o Módulo 0: `2-5` (Negociando com Fornecedor).
  - O Chefão `1-boss` virou **Conta no Azul**: as rodadas de expedição e atendimento
    (`c-boss-3`, `c-boss-4`, assuntos que agora vêm na Fase 3) deram lugar a **fornecedor**
    (`c-boss-fornecedor`, com a Distribuidora Real) e **taxa extra de frete grátis** (`c-boss-frete`). Medalha mantida.
  - Módulos incompletos mostram no mapa o que ainda vai chegar (`comingSoon`).
  - Exportações dos desafios renomeadas para `desafioEscala1..3`.

## Beta 1.0 · 19/12/2026

Primeira versão fechada do beta, publicada em https://vendeplay.vercel.app.

**Conteúdo**

| Módulo | Aulas | Atividades | Medalhas |
| --- | --- | --- | --- |
| 0 · Primeiros Passos | 0.1 a 0.4 + Chefão "Mentoria Relâmpago" | 27 | Primeiros Passos |
| 1 · Do Zero à Primeira Venda Lucrativa | 1.1 a 1.5 + Chefão "Operação Pedido #001" + Desafio "De 10 para 100 Pedidos" | 36 | Primeira Venda no Azul · Escala Nível 1 |
| 2 · Escalando suas Vendas | 2.1 a 2.5 + Chefão "Sobrevivendo à Black Friday" + Desafio "Operação de Gente Grande" | 36 | Sobrevivente da Black Friday · Escala Nível 2 |
| 3 · Loja Profissional | 3.1 a 3.5 + Chefão "Fechamento do Mês" + Desafio "Operação de 1.000 Pedidos/Mês" | 37 | Loja Profissional · Escala Nível 3 |

Total: 25 aulas, 136 atividades (56 perguntas, 30 falas do mentor, 17 de ordenar,
12 conversas com cliente, 11 desafios de margem, 10 batalhas visuais), cerca de 1h50 de jogo.
Todos os módulos estão liberados (nenhum é Pro).

**App**

- Trilha adaptada ao nível do cadastro (do zero, algumas vendas, já vende todo mês).
- XP, ofensiva, meta diária, 5 vidas por dia, revisão dos erros, Chefões com barra de
  reputação e Desafios de Escala.
- Progresso salvo no aparelho e na nuvem (Supabase, usuário anônimo).
- Música lo-fi e efeitos sonoros, com botões para ligar e desligar.
- Convite para instalar na tela inicial (Android com 1 toque, iPhone com passo a passo
  e o progresso levado junto) e botão de instalar no topo.
- Lista de espera do Pro (nome, WhatsApp, e-mail e comentário).
- Painel do beta em /painel: uso, aulas, perguntas mais erradas, feedbacks, instalações
  e lista de espera.
- Logo 3D e ilustrações de todas as aulas (lotes A a H).
- Informações do criador ocultas até o lançamento do Pro (`creator.visible`).
