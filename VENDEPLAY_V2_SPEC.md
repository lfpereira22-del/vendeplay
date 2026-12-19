# Documento Mestre de Produto e Arquitetura — VendePlay Beta 2.0

*(Salve este arquivo como `VENDEPLAY_V2_SPEC.md` na raiz do projeto e utilize-o como referência principal no Claude Code.)*

---

## 1. Contexto e Objetivo da Versão 2.0

O **VendePlay** evolui de um quiz gamificado de 4 módulos (~1h50) para uma **plataforma completa de microlearning prático e ferramenta de bolso para vendedores de e-commerce no Brasil** (~5h30 a 6h de jornada).

**Diretrizes técnicas para o Claude Code:**
* **Evolução sem quebra:** preservar a identidade visual, o layout mobile-first centralizado, a persistência de progresso no Supabase e o motor de aulas atual, estendendo os tipos de dados de forma retrocompatível.
* **Separação entre motor e conteúdo:** manter a lógica das telas desacoplada dos arquivos de conteúdo (TypeScript/JSON por módulo), permitindo expandir aulas sem duplicar componentes.
* **Conteúdo atualizado e sustentável:** sempre que citar taxas de marketplaces ou o teto do MEI, tratar como *valores de referência* com nota visual curta indicando que as regras variam por canal/ano.

---

## 2. Identidade Visual, Linguagem e os 4 Selos Visuais

### Paleta e Estilo
* **Cores da marca:** Índigo (`#4F46E5`), Laranja (`#F97316`), Verde Esmeralda (`#10B981`), Fundo de ilustrações (`#F8FAFC`), Fundo de ícones (`#EEF2FF`), Ardósia escura (`#1E293B`).
* **Ativos visuais:** estilo 3D clay render (ilustrações 16:9, ícones e medalhas 1:1, retratos de personagens 3D 1:1).
* **Elenco recorrente:** Mentor **Léo** (guia principal), **Bia** (Fase 0), clientes **Carlos, Marina, Juliana, Rafael e Marta**, contadora **Carla**, fornecedora **Distribuidora Real** e **Modo Criador** (flag configurável para reativar histórias reais do fundador no lançamento do Pro).

### Guia de Linguagem (Tom de Voz)
* Direto, acolhedor e descomplicado (estilo explicação passo a passo sem jargão difícil).
* **Zero termo técnico sem tradução imediata** + exemplo concreto em reais (R$).
* Blocos curtos de no máximo 2 a 3 linhas por parágrafo; uso de analogias cotidianas (*"peso cubado = pagar pelo ar dentro da caixa"*).
* **Feedback educativo obrigatório** em toda resposta (tanto no acerto quanto no erro), explicando em 1 frase o impacto prático no lucro ou na reputação.

### Os 4 Selos Visuais Padronizados (`CalloutBox`)
Evoluir a caixa amarela atual para um componente reutilizável com 4 variantes fixas em capítulos, aulas e feedbacks:

| Variante (`type`) | Título Padrão | Cor / Estilo | Ícone Sugerido | Uso Pedagógico |
| :--- | :--- | :--- | :--- | :--- |
| `shortcut` | **Pulo do Gato** | Amarelo âmbar (`#FEF3C7` / `#D97706`) | Lâmpada | Atalho prático que economiza tempo ou eleva margem |
| `warning` | **Olho no Prejuízo** | Laranja-avermelhado (`#FFEDD5` / `#EA580C`) | Alerta | Armadilha comum que faz vendedores perderem dinheiro |
| `translate` | **Traduzindo** | Índigo suave (`#EEF2FF` / `#4F46E5`) | Livro | Tradução de termo técnico; **clicável para abrir o termo no Dicionário** |
| `takeaway` | **Guarde Isso** | Esmeralda suave (`#ECFDF5` / `#059669`) | Check | Regra de ouro resumida em 1 frase para memorização |

---

## 3. Nova Arquitetura Pedagógica (5 Fases · 10 Módulos)

Cada **Fase** agora abre com uma tela de **Capítulo de Abertura** (texto estruturado de leitura fluida de até 1 página, ilustração 3D 16:9 no topo, resumo dos ganhos práticos da fase e botão *"Iniciar Fase"*). O usuário pode revisitar o capítulo a qualquer momento pelo cabeçalho da fase no mapa.

### Adaptação por Nível no Onboarding
* **Tô começando do zero:** inicia na **Fase 0** obrigatória (com opção discreta *"Já domino o básico, pular para Fase 1"*).
* **Já fiz algumas vendas:** **Fase 0** aparece recolhida como opcional/revisão; começa direto na **Fase 1**; Desafios de Escala abrem após o Chefão da fase correspondente.
* **Já vendo todo mês:** **Fase 0** recolhida; **Desafios de Escala** liberados desde o início (respeitando o plano Grátis vs. Pro).

### Mapa Completo da Trilha

| Fase | Capítulo de Abertura | Módulos | Micro-aulas + Especiais | Medalhas e Desbloqueáveis | Acesso |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Fase 0 · Aquecimento** | *Falando a língua do e-commerce sem medo* | **M0 · Primeiros Passos e Dicionário** | 5 aulas (0.1 a 0.5) + Chefão *Mentoria Relâmpago da Bia* | Medalha *Primeiros Passos* + termos iniciais no Dicionário | **Grátis** |
| **Fase 1 · Fundação e Lucro** | *Antes de vender o primeiro real, aprenda a não perder dinheiro* | **M1 · Produto, Demanda e Fornecedores** *(Novo)*<br>**M2 · Precificação Lucrativa e Finanças** *(Ex-M1)* | M1: 4 aulas + Chefão *Primeira Compra*<br>M2: 4 aulas + Chefão *Conta no Azul* | Medalhas *Compra Certeira* e *Primeira Venda no Azul* | **Grátis** |
| **Fase 2 · Vitrine e Conversão** | *Na internet o cliente compra o seu anúncio* | **M3 · Anúncios que Vendem Sozinhos**<br>**M4 · Dominando os Canais** *(Novo: ML, Shopee, TikTok Shop)* | M3: 4 aulas + Chefão *Reforma do Anúncio*<br>M4: 4 aulas + Chefão *Lançamento Multicanal* + **Desafio Escala 1** *(10 → 100 pedidos)* | Medalhas *Anúncio Campeão*, *Mestre dos Canais* e *Escala Nível 1* | **M3 Grátis**<br>**M4 Pro** *(Aula 4.1 Grátis)* |
| **Fase 3 · Operação Blindada** | *O lucro de verdade se protege na expedição e no pós-venda* | **M5 · Estoque, Expedição e Logística**<br>**M6 · Reputação, Atendimento e Crises**<br>**M7 · Devoluções, CDC e Fidelização (LTV)** | 4 aulas + Chefão por módulo (*Expedição às 13h*, *Último Dia do Mês*, *Cliente Fiel*) + **Desafio Escala 2** *(300 pedidos/mês)* | Medalhas *Expedição Ninja*, *Reputação Blindada*, *Cliente Fiel*, *Escala Nível 2* + **Checklist de Expedição** | **Pro** |
| **Fase 4 · Tração e Escala** | *De vendedor sobrecarregado a dono de uma empresa escalável* | **M8 · Ads, Curva ABC, Live e Black Friday** *(Ex-M2)*<br>**M9 · ERP, Loja Própria, DRE e IA** *(Ex-M3 + M4)* | 4 aulas + Chefão por módulo (*Black Friday*, *Fechamento do Mês*) + **Desafio Escala 3** *(1.000 pedidos/mês)* | Medalhas *Sobrevivente da Black Friday*, *Loja Profissional*, *Escala Nível 3* + **Simulador de DRE** | **Pro** |

---

## 4. Motor de Atividades e Nova Mecânica `Raio-X`

### Rebalanceamento das Mecânicas Existentes
* **Múltipla escolha (`quiz`):** reduzir de 41% para menos de 25% das atividades e **exigir sempre 4 alternativas realistas** (eliminar quizzes de 3 opções com distratores óbvios).
* **Desafio de margem (`margin_slider`):** ativar o **controle deslizante livre (slider)** em 100% dos desafios de preço/margem (no Beta 1.0 apenas 3 de 11 eram livres), exibindo em tempo real: Preço de Venda, Taxas + Imposto, Lucro em R$ e Margem %.
* **Papo com o mentor (`mentor_talk`):** nunca empilhar mais de 2 cartões de leitura seguidos sem uma interação prática (corrigir a abertura da Aula 0.1 e quebrar a antiga Aula 0.3 em duas aulas com cartões visuais).
* **Batalha visual (`visual_battle`), Ordenar passos (`order_steps`) e Conversa com cliente (`client_chat`):** manter e ampliar o uso em todas as fases.

### Nova Mecânica: `xray` (Raio-X / Caça ao Erro)
Tela de auditoria prática em que o aluno analisa um artefato simulado de e-commerce e precisa **tocar em 3 erros escondidos** para avançar.

* **Tipos de cenário suportados pelo componente `XRayCard`:**
  1. `listing` — Card simulado de anúncio (título com spam, foto sem escala, ficha técnica vazia).
  2. `statement` — Extrato de repasse ou DRE mensal (custos ocultos, lançamentos misturados).
  3. `shipping` — Bancada/caixa de envio (etiqueta dobrada, fita no código de barras, folga na caixa).
  4. `dashboard` — Painel de saúde de conta ou promoções acumuladas.
* **Comportamento de UX:**
  * Exibe um card estruturado com 5 a 6 zonas clicáveis (`zones`), das quais exatamente **3 são erros reais** (`isError: true`) e 2 a 3 são itens corretos (`isError: false`).
  * Contador no topo: `Erros encontrados: X / 3`.
  * Ao tocar em um erro real: destaca em verde esmeralda e abre um micro-feedback explicando por que aquilo gera prejuízo ou derruba vendas.
  * Ao tocar em um item correto: feedback breve em vermelho-laranja explicando por que aquele ponto está certo (custa 1 vida no modo normal, ou reduz 10% na barra do Chefão).

### Esquema TypeScript Base para o Claude Code

```typescript
export type CalloutType = 'shortcut' | 'warning' | 'translate' | 'takeaway';

export interface CalloutBox {
  type: CalloutType;
  title?: string;
  body: string;
  glossaryTermId?: string; // Opcional: usado no tipo 'translate' para abrir o Dicionário
}

export interface Phase {
  id: string; // 'phase-0' ... 'phase-4'
  order: number;
  title: string;
  subtitle: string;
  chapter: {
    headline: string;
    heroImage: string;
    paragraphs: string[]; // Máx. 4 parágrafos curtos (até 1 página mobile)
    keyOutcomes: string[]; // 3 bullets do que o aluno vai dominar
    callout?: CalloutBox;
  };
  moduleIds: string[];
  access: 'free' | 'partial' | 'pro';
}

export interface XRayZone {
  id: string;
  label: string;
  value?: string;
  isError: boolean;
  feedback: string;
}

export interface XRayActivity {
  id: string;
  type: 'xray';
  scenarioType: 'listing' | 'statement' | 'shipping' | 'dashboard';
  prompt: string;
  headerTitle: string;
  requiredErrors: number; // padrão: 3
  zones: XRayZone[];
  summaryCallout?: CalloutBox;
}

export interface QuizActivity {
  id: string;
  type: 'quiz';
  question: string;
  options: [string, string, string, string]; // Tupla fixa: sempre 4 alternativas
  correctIndex: 0 | 1 | 2 | 3;
  feedbackCorrect: string;
  feedbackWrong: string;
  callout?: CalloutBox;
}

export interface MarginSliderActivity {
  id: string;
  type: 'margin_slider';
  mode: 'free_slider'; // Obrigatório na v2.0
  prompt: string;
  productCost: number;
  commissionPct: number;
  fixedFee: number;
  taxPct: number;
  packagingAndShipping: number;
  adsPct?: number;
  minPrice: number;
  maxPrice: number;
  step: number;
  targetMarginMinPct: number;
  maxCompetitorPrice?: number;
  disclaimerNote?: string; // Ex.: "Taxas típicas de referência — confirme no seu canal."
  feedbackSuccess: string;
}
```

---

## 5. Ferramentas Fixas de Uso Diário (Barra de Navegação)

A barra inferior (ou menu fixo) passa a ter **4 destinos claros**: `Trilha` · `Dicionário` · `Calculadora` · `Perfil`.

### 5.1. Dicionário do Vendedor (Acesso Livre · 100% Grátis)
* **Objetivo:** consulta rápida no dia a dia + coleção gamificada de termos aprendidos.
* **UX obrigatória:**
  * Barra de busca instantânea por nome ou sinônimo (ex.: buscar "lucro" encontra *Margem* e *DRE*).
  * Filtros rápidos por categoria: `Todos`, `Básico`, `Finanças`, `Anúncios`, `Logística`, `Escala`.
  * **Selo de domínio:** termos já estudados pelo usuário nas aulas ganham badge *"Já visto na trilha"*; termos futuros continuam **abertos para consulta**, mas mostram *"Você pratica isso no Módulo X"*.
  * Integração com o selo **Traduzindo**: tocar no selo dentro de qualquer aula abre o termo em um modal/bottom-sheet sem perder o progresso da lição.

```typescript
export interface GlossaryTerm {
  id: string;
  term: string;          // Ex.: "ACOS"
  shortName?: string;    // Ex.: "Custo de Anúncio sobre Venda"
  category: 'basico' | 'financas' | 'anuncios' | 'logistica' | 'escala';
  phaseOrder: number;    // 0 a 4
  moduleId: string;
  oneLineDef: string;    // Definição direta em 1 frase simples
  realExample: string;   // Exemplo numérico em R$
  commonMistake: string; // Erro típico do vendedor ("Olho no Prejuízo")
}
```

### 5.2. Calculadora de E-commerce (Ferramenta Prática em 3 Abas)
Interface limpa, com resultados atualizados em tempo real a cada número digitado e **presets rápidos de canal** (*Mercado Livre Clássico*, *Mercado Livre Premium*, *Shopee Padrão*, *Shopee Frete Grátis*, *Loja Própria*, *Personalizado* — todos editáveis pelo usuário, com aviso de valores de referência).

#### Aba 1 — Preço e Margem *(Grátis)*
* **Entradas:** Custo do produto ($C_p$), Embalagem + Frete pago pelo vendedor ($C_e$), Taxa fixa do canal ($T_f$), Comissão do canal % ($r_c$), Imposto % ($r_i$), Preço de venda ($P$) **OU** Margem líquida desejada % ($m$).
* **Fórmulas:**
  * Taxa variável total decimal: $v = (r_c + r_i) / 100$
  * Custo fixo por pedido: $C_f = C_p + C_e + T_f$
  * **Lucro líquido em R$:** $L = P \times (1 - v) - C_f$
  * **Margem líquida real (%):** $M = (L / P) \times 100$
  * **Preço de empate (zero a zero):** $P_{\text{empate}} = C_f / (1 - v)$
  * **Preço sugerido para margem alvo $m$:** $P_{\text{meta}} = C_f / (1 - v - m/100)$ *(exibir alerta se $v + m/100 \ge 1$)*.
* **Saída visual:** barra empilhada colorida (Produto / Taxas + Imposto / Lucro real) + semáforo de saúde (Vermelho abaixo de 5%, Amarelo de 5% a 14,9%, Verde a partir de 15%).

#### Aba 2 — Simulador de Kit e Desconto *(Pro)*
* **Entradas:** herda os dados da Aba 1 + Quantidade de unidades no kit ($Q$: 1 a 10), Desconto aplicado no kit ou cupom % ($d$), Custo ajustado de embalagem/frete do kit ($C_{e,\text{kit}}$) e toggle *"Aplica taxa fixa neste valor?"* (para simular quando o kit passa da faixa de taxa fixa).
* **Fórmulas:**
  * Preço cheio do kit: $P_{\text{cheio}} = P \times Q$
  * Preço promocional do kit: $P_{\text{kit}} = P_{\text{cheio}} \times (1 - d/100)$
  * Custo total do kit: $C_{f,\text{kit}} = (C_p \times Q) + C_{e,\text{kit}} + T_{f,\text{kit}}$
  * **Comparativo lado a lado:** Lucro em R$ e Margem % de **1 unidade** vs. **Kit com $Q$ unidades** (mostrando o ganho real por pedido).

#### Aba 3 — Teto de Ads / ACOS Máximo *(Pro)*
* **Entradas:** Preço de venda ($P$), Lucro antes de anúncios em R$ ($L_{\text{pre}}$), Margem líquida mínima que o dono quer manter % ($m_{\min}$) e ACOS atual da campanha % ($a$).
* **Fórmulas:**
  * **ACOS de empate (máximo absoluto):** $\text{ACOS}_{\max} = (L_{\text{pre}} / P) \times 100$
  * **ACOS seguro (mantendo lucro mínimo):** $\text{ACOS}_{\text{seguro}} = \text{ACOS}_{\max} - m_{\min}$
  * **ROAS mínimo equivalente:** $\text{ROAS}_{\min} = 100 / \text{ACOS}_{\max}$
  * **Diagnóstico instantâneo do ACOS atual ($a$):** *Saudável* ($a \le \text{ACOS}_{\text{seguro}}$), *Zona de alerta* ($\text{ACOS}_{\text{seguro}} < a \le \text{ACOS}_{\max}$) ou *Prejuízo disfarçado de venda* ($a > \text{ACOS}_{\max}$).

---

## 6. Gamificação, Revisão Inteligente e Divisão Grátis vs. Pro

### Regras do Jogo (Mantidas e Aprimoradas)
* **XP e Ofensiva:** 5 XP por acerto, +10 XP bônus por aula perfeita, prêmio de conclusão (40 a 180 XP), metas diárias de 3/5/10 min (50/100/200 XP).
* **Vidas:** 5/dia no Grátis (recupera 1 ao acertar na Revisão); **ilimitadas no Pro**.
* **Chefão de Módulo:** barra de reputação inicia em 50%, +15% por acerto, -15% por erro; vence ao atingir 70% ou mais ao final.
* **Revisão Inteligente *(Pro)*:** além da fila padrão de erros, agrupar erros por **tag de competência** (`precificacao`, `anuncios`, `logistica`, `atendimento`, `ads`, `gestao`), exibir os 2 pontos mais fracos no Perfil e gerar uma sessão relâmpago de 5 atividades focadas nesses pontos.

### Matriz de Acesso Grátis vs. VendePlay Pro (Alinhando Tela de Venda e Produto)

| Recurso | Plano Grátis | VendePlay Pro *(R$ 19,90/mês · R$ 149,90/ano)* |
| :--- | :---: | :---: |
| **Fase 0** (Módulo 0 + Chefão da Bia) | Liberado | Liberado |
| **Fase 1** (Módulos 1 e 2 + Chefões) | Liberado | Liberado |
| **Fase 2 — M3** (Anúncios que Vendem) | Liberado | Liberado |
| **Fase 2 — M4** (Dominando os Canais) | Somente Aula 4.1 *(degustação)* | Completo + Desafio Escala 1 |
| **Fase 3** (M5, M6 e M7 — Operação Blindada) | Bloqueado *(prévia do Capítulo)* | Completo + Desafio Escala 2 + Checklist |
| **Fase 4** (M8 e M9 — Tração e Escala) | Bloqueado *(prévia do Capítulo)* | Completo + Desafio Escala 3 + Simulador DRE |
| **Dicionário do Vendedor** (25+ termos) | Liberado | Liberado |
| **Calculadora de E-commerce** | Aba 1 *(Preço e Margem)* | Todas as 3 abas *(Preço, Kits/Desconto e ACOS)* |
| **Vidas e Revisão Inteligente** | 5 vidas/dia · Revisão simples | Vidas ilimitadas · Revisão por ponto fraco |

*(Nota: atualizar imediatamente a tela do Pro para refletir exatamente esta tabela — nenhuma promessa de recurso inexistente ou já aberto no Grátis.)*

---

## 7. Checklist de Correções do Beta 1.0 e Banco de Dados (Supabase)

### Pontos do Relatório 1.0 a Resolver na Migração
1. **Substituir a tela do Pro:** alinhar copy e lista de benefícios à matriz da Seção 6 (sem citar recursos não implementados).
2. **Padronizar Quizzes para 4 opções:** migrar as 47 perguntas de 3 alternativas dos módulos atuais para 4 opções realistas.
3. **Liberar Slider em todos os desafios de margem:** converter os 8 desafios fixos atuais para `mode: 'free_slider'`.
4. **Refazer a Aula 0.3:** dividir em 0.3 e 0.4 intercalando cartões visuais (grade de SKUs e extrato Faturamento vs. Lucro) e `Raio-X`.
5. **Notas dinâmicas de taxas e MEI:** incluir flag/texto de referência para taxas de marketplace e teto vigente do MEI (ex.: *"Valor de referência — confirme o teto vigente com seu contador"*).
6. **Feature flag `ENABLE_CREATOR_MODE`:** manter configurável por variável de ambiente para reativar a seção do criador (rodapé, Perfil, Sobre e casos reais nas aulas 0.1 e 5.2/antiga 3.3) no lançamento do Pro.

### Ajustes Sugeridos no Supabase (Persistência)
* `user_progress`: adicionar `completed_chapters: string[]` e `unlocked_glossary_terms: string[]`.
* `user_weaknesses` (para Revisão Inteligente): registrar `{ user_id, skill_tag, wrong_count, correct_count, last_error_at }`.
* `user_saved_calculations` *(opcional v2.1)*: salvar simulações favoritas da Calculadora (nome do produto + parâmetros).
* `profiles`: preparar campos `plan_tier ('free' | 'pro')`, `pro_expires_at` e `onboarding_level` para integração futura de login (E-mail/Google) e checkout (Mercado Pago/Stripe).

---

## 8. Roteiro de Implementação em 4 Sprints para o Claude Code

Enviar ao Claude Code seguindo esta ordem reduz risco de regressão e permite testar cada entrega em produção no Vercel:

1. **Sprint 1 — Arquitetura e Componentes Base:**
   * Criar a camada de `Phases` com tela de **Capítulo de Abertura**.
   * Criar o componente `CalloutBox` (4 selos visuais) e a nova mecânica `XRayActivity`.
   * Atualizar tipos `QuizActivity` (4 opções) e `MarginSliderActivity` (slider livre obrigatório).
   * Atualizar a barra de navegação inferior para 4 abas (`Trilha`, `Dicionário`, `Calculadora`, `Perfil`).
2. **Sprint 2 — Ferramentas Fixas (Dicionário + Calculadora):**
   * Implementar a tela **Dicionário do Vendedor** (busca, filtros, modal rápido vindo do selo `Traduzindo` e badge de domínio).
   * Implementar a **Calculadora de E-commerce** com as 3 abas, presets de canais e fórmulas da Seção 5.2 (com gate visual elegante do Pro nas Abas 2 e 3).
3. **Sprint 3 — Migração e Expansão de Conteúdo (Fases 0 a 4):**
   * Atualizar Fase 0 (M0 com 5 aulas) e migrar/turbinar os módulos antigos para seus novos slots (M2, M3, M5, M6, M7, M8, M9).
   * Inserir os módulos inéditos: **M1 (Produto e Fornecedores)**, **M4 (Dominando os Canais)** e a expansão de **CDC/IA/Loja Própria**.
4. **Sprint 4 — Paywall Pro, Revisão Inteligente e Polimento:**
   * Aplicar o controle de acesso da matriz Grátis vs. Pro (incluindo Aula 4.1 como degustação).
   * Implementar a **Revisão Inteligente por tag de erro** e o **Checklist Anti-Erro / Simulador de DRE** desbloqueáveis.
   * Atualizar a tela do VendePlay Pro e validar o fluxo completo em mobile.