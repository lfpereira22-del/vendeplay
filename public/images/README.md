# Imagens

O app funciona sem nenhuma imagem (tudo tem ilustração SVG de reserva).
Quando a imagem existe, ela aparece; quando não existe, nada quebra.

## Ilustrações das lições (`pill-*.webp`, `boss-*.webp`)

Aparecem no topo do "Papo do Mentor" (campo `image` do card `chat_pill`).

| Arquivo                     | Onde aparece                         |
| --------------------------- | ------------------------------------ |
| `pill-preco-dobrado.webp`   | 1.1 O Mito do Preço Dobrado          |
| `pill-taxas-ocultas.webp`   | 1.2 Taxas Ocultas dos Marketplaces   |
| `pill-anuncio-capa.webp`    | 1.3 O Anúncio que Vende Sozinho      |
| `pill-embalagem.webp`       | 1.4 Embalagem e Logística            |
| `pill-atendimento.webp`     | 1.5 Atendimento que Converte         |
| `boss-operacao-001.webp`    | Chefão: Operação Pedido #001         |
| `pill-ads.webp`            | 2.1 Ads sem Queimar Dinheiro |
| `pill-curva-abc.webp`       | 2.2 Curva ABC na Prática     |
| `pill-kits.webp`            | 2.3 Kits que Aumentam o Ticket |
| `pill-live.webp`            | 2.4 Live Commerce            |
| `pill-fornecedor.webp`      | 2.5 Negociando com Fornecedor |
| `boss-black-friday.webp`    | Chefão: Sobrevivendo à Black Friday |
| `mentor/leo.webp`           | Avatar do Léo (`track.mentor.avatar`) |
| `boas-vindas.webp`          | 1ª tela do onboarding (`track.onboarding.welcomeImage`) |
| `sem-vidas.webp`            | Vidas acabaram: aviso na lição e tela de bloqueio (`appConfig.art.outOfHearts`) |

A mesma arte de boas-vindas vira `public/og.jpg` (1200×630, JPG): é a prévia
que aparece quando o link do app é compartilhado no WhatsApp e nas redes.

**Exemplos visuais (abaixo do texto da pílula):**

| Arquivo                       | Onde aparece | Formato |
| ----------------------------- | ------------ | ------- |
| `exemplo-fone-capa.webp`      | 1.3 · foto do anúncio (`AdVisual.imageSrc`) | quadrado 800 + `-400` |
| `exemplo-peso-cubado.webp`    | 1.4 · caixa do peso cubado (`BoxVisual.imageSrc`) | 4:3, 1200×900 + `-800` |

Se o arquivo faltar ou falhar, o card volta sozinho para o desenho em SVG.

**Padrão para ficar leve sem perder qualidade:**

- WebP, 16:9, **1200×675** (qualidade ~82) → cerca de 20 KB.
- Junto, uma versão **`-800.webp`** (800×450) com o mesmo nome. O app monta o
  `srcset` sozinho: celular comum baixa a de 800, tela Retina baixa a de 1200.
- Avatar do mentor: quadrado, 384×384.

## Outras pastas

- `produtos/` → fotos reais em `AdVisual.imageSrc`, ex.: `"/images/produtos/fone.webp"`
- Qualquer card aceita `{ kind: "image", src: "/images/...", alt: "..." }`.

## Espaços prontos (entram sozinhos quando o arquivo existir)

Se o arquivo não existir, o app mostra o visual de antes (ícone ou desenho).
Nas **batalhas**, as fotos de produto só aparecem quando os **dois lados** têm
foto, pra uma foto real não entregar a resposta.

| Arquivo(s) | Onde | Formato |
| --- | --- | --- |
| `licao-concluida`, `chefao-vitoria`, `chefao-quase`, `revisao-feita`, `revisar-vazio` | Telas de conquista (`appConfig.art`) | quadrado 800 + `-400` |
| `pro-capa` | Topo da tela do Pro (`appConfig.art.proHeader`) | quadrado 800 + `-400`, fundo roxo |
| `cliente-marina`, `cliente-carlos`, `cliente-rafael`, `cliente-juliana`, `cliente-bia`, `cliente-marta`, `contadora-carla`, `cliente-paula`, `distribuidora-real` | Rosto no chat (`customer.avatar`) | quadrado 384, arquivo único |
| `criador` | Foto do criador: página /sobre, Perfil e boas-vindas do Módulo 0 (`appConfig.creator.avatar`) | quadrado 384, arquivo único |
| `medalha-primeira-venda`, `medalha-black-friday`, `medalha-primeiros-passos`, `medalha-escala-1`, `medalha-escala-2`, `medalha-loja-profissional`, `medalha-escala-3` | Fim do chefão/desafio e Perfil (`medal.image`) | quadrado 256, arquivo único |
| `modulo-0-capa`, `modulo-1-capa`, `modulo-2-capa`, `modulo-3-capa`, `capa-m1`, `capa-m3` … `capa-m7` | Cartão do módulo na trilha (`module.cover`) | quadrado 256, fundo roxo |
| `trilha-0-1` … `trilha-0-boss`, `trilha-1-1` … `trilha-1-boss`, `trilha-2-1` … `trilha-2-boss`, `trilha-3-1` … `trilha-3-boss` | Botão redondo de cada lição na trilha (`lesson.art`) | quadrado 256, arquivo único, recortado em círculo |
| `trilha-1-desafio`, `trilha-2-desafio`, `trilha-3-desafio` | Botão do Desafio de Escala (fundo escuro) | quadrado 256, arquivo único, recortado em círculo |
| `pill-reputacao`, `pill-recompra`, `pill-logistica`, `pill-multicanal`, `pill-numeros-dono`, `boss-fechamento` | Ilustração das falas do Módulo 3 (`chat_pill.image`) | 16:9, 1200×675 + `-800` |
| `exemplo-fone-capa`, `produto-*` | Foto do anúncio (`AdVisual.imageSrc`) e do desafio de margem (`product.image` / `kitImage`) | quadrado 800 + `-400` |
| `trilha-m1-1` … `trilha-m9-4`, `trilha-0-3b` | Botão das aulas novas da Beta 2.0 (`lesson.art`) | quadrado 256, arquivo único, recortado em círculo |
| `fase-0` … `fase-4` | Topo da tela de capítulo de cada fase (`phase.chapter.heroImage`) | 16:9, 1200×675 + `-800` |
| `mentor/leo-feliz`, `leo-pensativo`, `leo-comemorando`, `leo-preocupado` | Rosto do Léo por humor (`track.mentor.moods`) | quadrado 384, arquivo único |

Lista do que ainda falta, com os prompts: `docs/imagens-lote-3.md`.
