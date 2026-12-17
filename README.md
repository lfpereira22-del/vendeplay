# VendePlay 🛍️▶️

Microlearning gamificado de **E-commerce e Vendas Online** (Mercado Livre, Shopee, TikTok Shop).
Web App / PWA mobile-first — Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion + lucide-react.

**🌐 No ar:** https://vendeplay.vercel.app — publicado na Vercel a cada push na `main`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Estrutura de pastas

```
src/
├── app/                          # Rotas (App Router)
│   ├── layout.tsx                # Fonte, tema → CSS vars, container 430px, providers
│   ├── globals.css               # Tokens Tailwind (@theme) + slider
│   ├── manifest.ts               # PWA manifest
│   ├── page.tsx                  # Home: mapa da trilha
│   ├── onboarding/page.tsx       # 3 telas: nível, objetivo, meta diária
│   ├── licao/[id]/               # Player de microlição (SSG por lição)
│   ├── revisar/page.tsx          # Aba "Revisar Erros"
│   ├── revisar/praticar/page.tsx # Sessão de revisão (todos ou ?card=ID)
│   └── perfil/page.tsx           # Estatísticas, meta diária, reset
│
├── config/app.config.ts          # ⭐ WHITE-LABEL: nome, trilha, cores, regras do jogo, preço Pro
├── data/track-ecommerce.ts       # ⭐ CONTEÚDO: módulos, lições e cards (JSON tipado)
│
├── lib/
│   ├── content/types.ts          # Contrato do conteúdo (cards, visuais, trilha)
│   ├── content/track.ts          # Helpers: getLesson, getCard, preview…
│   ├── game/pricing.ts           # Motor de margem/markup/taxas (puro)
│   ├── progress/
│   │   ├── types.ts              # UserProgress (XP, ofensiva, vidas, erros…)
│   │   ├── engine.ts             # Regras do jogo (funções puras)
│   │   ├── repository.ts         # Interface de persistência
│   │   ├── local-storage-repository.ts
│   │   ├── supabase-repository.ts# Tabela user_progress + login anônimo
│   │   ├── synced-repository.ts  # Local-first + sincronização com a nuvem
│   │   └── index.ts              # Factory (escolhe pelo .env)
│   ├── icons.ts                  # Ícones permitidos no conteúdo (por nome)
│   └── tones.ts                  # Classes de cor por "tom"
│
└── components/
    ├── activities/               # Os 6 tipos de atividade + registro
    │   ├── ChatPill.tsx  MultipleChoice.tsx  VisualBattle.tsx
    │   ├── OrderSteps.tsx  MarginChallenge.tsx  BossChat.tsx
    │   ├── shared.tsx            # Contrato ActivityProps, OptionButton 3D…
    │   └── index.tsx             # ActivityRenderer (switch por tipo)
    ├── player/                   # LessonPlayer, FeedbackSheet, CompletionScreen
    ├── map/TrackMap.tsx          # Trilha vertical com nós, popover, paywall preview
    ├── visuals/                  # Mockups: anúncio, extrato, caixa, chat, busca, SVGs
    ├── paywall/PaywallProvider.tsx
    ├── providers/                # ProgressProvider (estado + persistência)
    ├── layout/                   # TopBar, BottomNav, Splash, RequireOnboarding
    ├── home/DailyGoalCard.tsx
    └── ui/                       # Button 3D, BottomSheet, ProgressBar, Confetti…
public/
├── icons/                        # Ícones PWA (svg + png)
├── images/                       # Ilustrações das lições + avatar do mentor (ver images/README.md)
└── sw.js                         # Service worker (offline do app shell)
```

## Como lançar outro nicho (white-label)

1. Copie `src/data/track-ecommerce.ts` → `track-<nicho>.ts` e escreva o conteúdo seguindo o tipo `Track`.
2. Em `src/config/app.config.ts`, troque `name`, `track` e as cores de `theme`.
3. Pronto: botões 3D, badges, barras e a trilha inteira mudam junto (tudo lê CSS variables).

Novo tipo de atividade? Adicione o tipo em `lib/content/types.ts`, crie o componente em
`components/activities/` e registre 1 linha em `activities/index.tsx`.

## Regras do jogo (MVP)

- **XP:** base da lição + 5 por acerto + 10 de bônus se gabaritar.
- **Vidas:** 5 por dia; erro em lição custa 1; acerto na revisão devolve 1.
- **Ofensiva:** +1 por dia com pelo menos uma lição/revisão concluída.
- **Chefão:** vence quem termina com reputação ≥ 70%.
- **Fila de revisão:** todo card errado entra; sai quando é refeito sem erro.

## Progresso na nuvem (Supabase)

O app é **local-first**: lê e grava sempre no aparelho (instantâneo e offline) e
sincroniza com o Supabase por trás. Se a nuvem cair, nada trava.

- **Projeto:** `vendeplay` (São Paulo, `sa-east-1`) · tabela `public.user_progress`
  (uma linha por usuário + trilha), protegida por RLS — cada usuário só vê o próprio progresso.
- **Login:** anônimo e automático na primeira visita (sem tela de cadastro).
  No painel do Supabase: *Authentication → Sign In / Providers → Allow anonymous sign-ins* precisa estar **ligado**.
- **Conflitos:** vence a versão com `updatedAt` mais recente (carimbado a cada ação do usuário).
- **Configuração:** copie `.env.example` para `.env.local` (e cadastre as mesmas variáveis na Vercel).
  A chave publicável pode ficar pública: a segurança vem das políticas RLS.
- **Desligar a nuvem:** `NEXT_PUBLIC_PROGRESS_BACKEND=local`.
- **SQL:** `supabase/migrations/20261217_create_user_progress.sql`.
- **Status:** o Perfil mostra se o progresso está salvo na nuvem, sincronizando ou só no aparelho.

Próximo passo natural: login por e-mail vinculado ao usuário anônimo
(`supabase.auth.updateUser({ email })`) para levar o progresso a outro aparelho.

> Valores de taxas nas lições são exemplos didáticos; cada marketplace tem sua tabela e ela muda com frequência.
