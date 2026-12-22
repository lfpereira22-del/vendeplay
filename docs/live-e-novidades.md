# Live Commerce e Novidades (Beta 2.7)

## Como publicar um artigo novo nas Novidades

1. Abra `src/data/ecommerce/novidades.ts`.
2. Copie um artigo e cole no **topo** da lista `NEWS` (o primeiro é o mais novo: é ele que
   aparece no cartão da Trilha e acende a bolinha vermelha no menu).
3. Preencha:
   - `slug`: o endereço (`/novidades/<slug>`), só letras minúsculas, números e hífen. **Não mude
     depois de publicado**: é o link que as pessoas compartilham.
   - `title` e `summary` (uma frase: aparece no cartão e na prévia do WhatsApp).
   - `tag`: `taxas`, `dicas`, `tendencias`, `datas` ou `impostos`.
   - `date` (AAAA-MM-DD), `readMinutes` (2 ou 3) e `icon` (um dos ícones de `src/lib/icons.ts`).
   - `quick`: 3 frases do "Em 30 segundos". Use `**negrito**` no número principal.
   - `body`: blocos `p` (parágrafo), `h` (subtítulo), `list` (lista) e `callout` (os selos
     Pulo do Gato, Olho no Prejuízo etc.).
   - `apply`: os 3 passos do "Como aplicar hoje".
   - `cta`: botão para uma aula (`/licao/<id>`) ou ferramenta (`/calculadora`). Texto de até 22 letras.
   - `sources`: nome e link de cada fonte. Sempre coloque fonte.
4. Rode `npm run build`. A página do artigo é gerada sozinha.

Regras de escrita: frases curtas, um assunto por artigo, números de exemplo conferidos na
Calculadora, e "confira no painel" ou "confirme com seu contador" quando a regra depende da conta.

## Fontes usadas (pesquisa de 22/12/2026)

**Live commerce**
- TikTok Shop: lives são cerca de 20% do GMV no Brasil; lives diárias ×20 e vendas em live ×161
  de maio/2025 a maio/2026 (Mercado & Consumo, Economic News Brasil).
- Shopee Live: mais de 10 mil lives por dia no Brasil; feita pelo app Shopee Seller (Bling).
- Instagram: no Brasil a compra costuma sair da live (link, site ou WhatsApp); lives no Reels,
  presentes e links de afiliado em liberação gradual desde dezembro/2026 (QUASA).
- Por isso as aulas não citam um mínimo de seguidores: para ser afiliado no TikTok Shop, as fontes
  pedem 18+ e variam entre 1 mil e 2 mil seguidores.

**Artigos**
- Fontes de cada artigo ficam no próprio artigo (`sources`).
- Mercado Livre: mudança de 2/3/2026 (custo de envio em Full, Coleta e Agência por peso e preço).
- Shopee: tarifa de R$ 4,50 até R$ 79,99 desde 1/10/2026.
- TikTok Shop: 10% + R$ 4 abaixo de R$ 50 e 6% + R$ 6 a partir de R$ 50, desde 15/07/2026.
- MEI: nota fiscal obrigatória também para pessoa física a partir de 1/1/2027 (Resolução CGSN 190/2026).

## O que ficou para depois

- Métricas das Novidades (abrir e ler até o fim): o banco só aceita uma lista fixa de nomes de
  evento, então isso pede uma migração no Supabase.
- Imagens do Lote V (`docs/prompts-imagens.md`).
