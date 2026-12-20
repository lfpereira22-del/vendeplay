# Revisão do phase3.ts e do phase4.ts (Fases 3 e 4 · Módulos 5 a 9)

O texto completo, já corrigido, está em `docs/revisao-fase-3.md` e `docs/revisao-fase-4.md`. Aqui ficam só as mudanças em relação aos seus arquivos.

## O que conferi e estava certo

- **As 9 contas de slider batem com os textos.** Faixas certas no app:

  | Slider | Faixa certa |
  | --- | --- |
  | Kit organizador cubado (5.2) | R$ 97 a 109 |
  | Café na recompra (7.3) | R$ 77 a 84 |
  | Canecas fidelidade (Chefão 7) | R$ 74 a 81 |
  | Fone com 10% de ACOS (8.1) | R$ 114 a 129 |
  | Kit garrafas na Black Friday (8.4) | R$ 136 a 149 |
  | Kit fones (Chefão 8) | R$ 164 a 179 |
  | Loja própria (9.2) | R$ 81 a 89 |
  | Preço depois do MEI (Chefão 9) | R$ 99 a 109 |

  Todos começam fora da faixa.
- **As outras contas também fecham:** estoque do Full (250 unidades), devoluções (R$ 150 = 1,5%), LTV da Ana (R$ 90), ACOS × margem (-2%), Fatura A × B (+R$ 260 × -R$ 300), distribuidora (4% = R$ 30,72) e a DRE de R$ 20.000 (R$ 4.400 → R$ 3.200).
- **O CDC está correto:**
  - 7 dias de arrependimento a partir da entrega, sem custo para o cliente;
  - 30/90 dias para reclamar de defeito;
  - reembolso integral, frete incluso;
  - contestação com vídeo em caso de má-fé.

## Contas que não fechavam

| Onde | No seu arquivo | Como ficou |
| --- | --- | --- |
| Raio-X da DRE (9.3) | O dono achou R$ 8.000, o lucro real era R$ 3.200, mas os erros somavam R$ 5.700 (R$ 4.400 de CMV + R$ 1.300 de Ads e antecipação) | O CMV lançado passou de R$ 4.000 para **R$ 4.900**: R$ 3.500 + R$ 1.300 = R$ 4.800, que é a diferença exata |
| Batalha do fornecedor (8.2) | “manter R$ 25 mil livres” | “R$ 26 mil”, que é o caixa do enunciado |
| Slider do café (7.3) | “desconto menor que 5%” acima de R$ 84,90 | “menor que 6%” (R$ 84,90 é 5,6% abaixo de R$ 89,90) |

## Respostas mais espalhadas

No seu arquivo (sem contar os desafios):
- **19 dos 22 quizzes** tinham a certa na **B** (e os outros 3 na C, nenhum na A ou D);
- **9 das 14 batalhas** tinham a certa na B;
- **15 das 17 conversas** tinham a certa na 2ª opção.

Agora:
- quizzes dos 5 módulos e dos desafios: A 6, B 7, C 8, D 7;
- batalhas visuais: A 7, B 7;
- conversas: a certa aparece em todas as posições.

Também reescrevi as alternativas erradas que ninguém marcaria (“jogar fora no lixo”, “pedir Pix extra para liberar a garantia”, “criar 10 contas falsas”). Agora são erros que um iniciante comete de verdade, por exemplo:
- oferecer brinde em troca de 5 estrelas;
- cartão chamando para o Instagram com desconto;
- live mais longa;
- tapar fatura de Ads com antecipação.

Nas perguntas de conta, tirei das alternativas os comentários entre parênteses que entregavam a resposta (“250 unidades (20 dias de venda + 5 de segurança)”).

## Números sem fonte que saíram ou ficaram genéricos

- “cortam o tempo por pacote pela metade”, “85% dos pacotes prontos”, “causa nº 1”;
- “limite verde: até 1,5%”, “10x mais fácil”, “derruba devoluções em até 70%”, “corta trocas pela metade”;
- “recupera até 70% do valor”, “taxa de abertura de e-mail é 20%”, “acima de 90% dos concorrentes”;
- “75% abandonam o carrinho”, “até 2,5x mais vendas”, “recuperar 15% a 25% dos carrinhos”;
- “Selo Full dobra a conversão e ganha Buy Box”, “multa pesada por estoque encalhado”;
- “limite ergonômico de ~25 kg”, “24h para conferir antes do estorno”;
- “os marketplaces cruzam 100% dos repasses com a Receita” (agora: “informam as vendas para a Receita”).

Também saiu o “sem taxa fixa acima de R$ 79” dos sliders 5.2 e 8.1, como fizemos na Fase 1. Ficou “sem taxa fixa nessa faixa de preço”.

## Ajustes de conteúdo

- **Chefão 5 · caneca riscada:**
  - **Antes:** a resposta certa oferecia “troca de cor ou cancelamento”. Cancelamento é justamente o que a aula 6.2 diz que mais derruba a conta.
  - **Agora:** oferece a cor branca hoje ou esperar a preta, e anota o defeito para cobrar o fornecedor.
- **6.3 e Chefão 8:** duas opções das conversas não eram mensagens (“Ignorar o comentário”, “Deixar sem resposta até segunda”). Viraram respostas secas que o jogador pode mandar (“Vamos verificar.”, “Aguarde o prazo do rastreio, por favor.”).
- **Falas do narrador** dentro da reação dos personagens, como “(Juliana fecha a live e esquece…)”, viraram falas de verdade. A consequência foi para a explicação. Isso vale para os casos da Marta, da distribuidora, da Juliana e do lote de 500 garrafas.
- **9.2 · WhatsApp:** entrou um aviso. Só mande mensagem para quem deixou o número e aceitou receber contato, senão vira denúncia de spam.
- **9.2 · slider da loja própria:**
  - as linhas aparecem como **“Pagamento 4%”** e **“Tráfego (CAC) 14%”**, não “Comissão” e “Anúncio”;
  - o app passou a aceitar esses nomes.
- **9.4 · marca própria:** o registro no INPI veio antes de personalizar a embalagem. Não se imprime caixa com uma marca que pode não ser sua.
- **Repetições entre aulas e desafios:**
  - **9.4:** a conta “45 pedidos × 6 minutos” era a mesma do Desafio 3. Agora a 9.4 usa “30 pedidos × 8 minutos = 4 horas”.
  - **9.1:** a conta “ERP de R$ 400 evita R$ 800” também é do Desafio 3. Na 9.1 entrou uma pergunta nova de kit por composição (30 potes − 4 kits × 3 = 18).
- **Personagens:**
  - **Carla:** a Carla contadora já está no app com foto. A criadora do Chefão 4, que eu tinha chamado de Carla na Fase 2, virou **Paula Organiza**.
  - **Bia:** a Bia do Módulo 0 (a iniciante que você ajuda) agora trabalha com você na bancada.
- **Checklist Anti-Erro e Simulador de DRE:** estão no plano da Sprint 4 e ainda não existem no app. Por isso tirei as frases “desbloqueia o Checklist” e “desbloqueia o Simulador”, além da “Aba 3 da Calculadora”. Quando as ferramentas estiverem prontas, o texto volta.
- **Capítulos das Fases 3 e 4:** usei o seu texto, sem menções ao Pro.

## Desafios 2 e 3

Os desafios que já estão no app têm as mesmas perguntas dos seus “Operação Blindada (300 pedidos)” e “Desafio Final (1.000 pedidos)”. A diferença é que cada resposta tem a dica “Para escalar”. Mantive os nossos, como no Desafio 1, e usei cartões do seu arquivo no lugar dos que repetiam outras aulas:

- **Desafio 2:**
  - **Entraram:** o seu Raio-X dos gargalos e o seu plano de 300 → 600 pedidos (este reordenado: números → fornecedor → rotina → Full → anúncios).
  - **Saíram:** a pergunta de estoque, igual ao ponto de pedido do Desafio 1, e o plano de abrir um canal novo, que hoje é a aula 4.4.
- **Desafio 3:**
  - **Entrou:** o seu Raio-X dos riscos (fornecedor único, reserva zero, processo na cabeça do dono).
  - **Saiu:** o plano de saída do MEI, que hoje é a aula 9.3.
  - A última pergunta fecha com **“Trilha concluída!”**.

## Progresso de quem já jogou

Os números antigos das aulas foram mantidos:

| Módulo | Aula ou Chefão | Número mantido |
| --- | --- | --- |
| M5 | 5.1 | `1-4` |
| M5 | 5.3 | `3-3` |
| M6 | 6.1 | `1-5` |
| M6 | 6.2 | `3-1` |
| M7 | 7.4 | `3-2` |
| M8 | 8.1 | `2-1` |
| M8 | 8.2 | `2-2` |
| M8 | 8.3 | `2-4` |
| M8 | Chefão | `2-boss` |
| M9 | 9.3 | `3-5` |
| M9 | Chefão | `3-boss` |

As medalhas Sobrevivente da Black Friday e Loja Profissional continuam as mesmas. Medalhas novas: Expedição Ninja, Reputação Blindada e Cliente Fiel.

## Imagens novas para a lista do final

- **Trilha:** trilha-m5-2, m5-4, m5-boss, m6-3, m6-4, m6-boss, m7-1, m7-2, m7-3, m7-boss, m8-4, m9-1, m9-2, m9-4.
- **Medalhas:** medalha-expedicao-ninja, medalha-reputacao-blindada, medalha-cliente-fiel.

Enquanto as imagens não chegam, o app mostra o ícone da aula.
