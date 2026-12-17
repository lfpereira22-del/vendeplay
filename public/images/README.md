# Imagens

Pasta pronta para fotos reais. O app funciona sem nenhuma imagem (tudo tem
ilustração SVG de fallback), mas você pode trocar por fotos de verdade:

- `produtos/` → use em `AdVisual.imageSrc`, ex.: `"/images/produtos/fone-fundo-branco.jpg"`
- `mentor/`   → avatar do mentor (troque o componente `MentorAvatar` se quiser foto)
- Qualquer card aceita `{ kind: "image", src: "/images/...", alt: "..." }`.
  Se o arquivo não existir, aparece um placeholder elegante com o caminho.

Recomendado: JPG/WebP quadrado 800×800 para produtos.
