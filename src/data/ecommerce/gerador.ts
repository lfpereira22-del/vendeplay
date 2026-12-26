import type { AdBuilder, AdChannel, AdPhoto, AdProduct } from "@/lib/content/types";

/**
 * GERADOR DE ANÚNCIO (Beta 2.13)
 * ---------------------------------------------------------------
 * A pessoa digita os dados do produto uma vez e o app monta os prompts do
 * anúncio inteiro: texto (título, descrição, ficha, perguntas, palavras-chave),
 * fotos da galeria, roteiro de vídeo e respostas prontas.
 *
 * Fotos: os prompts EDITAM a foto real do produto (a pessoa anexa a foto na IA).
 * Gerar o produto do zero inventa detalhes e vira devolução e problema com o CDC.
 *
 * Limites de título (dez/2026, fontes de mercado divergem em alguns canais;
 * usamos o valor mais seguro e pedimos para conferir no painel do canal):
 * - Mercado Livre: 60 · Amazon: 75 (regra nova de jul/2026) · Magalu: 100 (ideal ~60)
 * - Shopee: fontes citam de 100 a 256; usamos 100 · TikTok Shop: fontes citam até 300; usamos 100.
 */

const CHANNELS: AdChannel[] = [
  {
    id: "ml",
    label: "Mercado Livre",
    titleMax: 60,
    titleNote: "Até 60 caracteres. Produto + marca/modelo + atributo principal.",
    coverRule: "Capa com fundo branco puro, só o produto, sem texto, logo da loja, borda ou marca d'água.",
  },
  {
    id: "shopee",
    label: "Shopee",
    titleMax: 100,
    titleNote: "Use até 100 caracteres. Os primeiros 60 são os que aparecem na busca: comece pelo mais importante.",
    coverRule: "Capa limpa e bem iluminada, com o produto em destaque. Fundo branco ou claro funciona melhor.",
  },
  {
    id: "tiktok",
    label: "TikTok Shop",
    titleMax: 100,
    titleNote: "Use até 100 caracteres, com o nome do produto logo no começo.",
    coverRule: "Capa limpa com o produto em destaque e fundo claro. Nada de montagem confusa.",
  },
  {
    id: "amazon",
    label: "Amazon",
    titleMax: 75,
    titleNote: "Até 75 caracteres (regra de jul/2026). Sem palavras repetidas nem frases promocionais.",
    coverRule: "Imagem principal com fundo branco puro, produto ocupando cerca de 85% da foto, sem texto nem logo.",
  },
  {
    id: "magalu",
    label: "Magalu",
    titleMax: 100,
    titleNote: "Até 100 caracteres, mas o ideal é ficar perto de 60 para aparecer inteiro.",
    coverRule: "Capa com fundo branco, só o produto, sem texto nem logo.",
  },
  {
    id: "loja",
    label: "Loja própria",
    titleMax: 70,
    titleNote: "Até uns 70 caracteres: é o que o Google costuma mostrar na busca.",
    coverRule: "Capa com fundo branco ou claro, igual em todos os produtos da loja, para a vitrine ficar organizada.",
  },
];

/** Só entra no prompt o que a pessoa preencheu (campo vazio não vira invenção da IA). */
function facts(p: AdProduct): string {
  const rows: [string, string][] = [
    ["Produto", p.name],
    ["Marca e modelo", p.brand],
    ["Preço", p.price],
    ["Material", p.material],
    ["Medidas", p.size],
    ["Peso", p.weight],
    ["Cores e variações", p.colors],
    ["O que vem na caixa", p.box],
    ["Para quem é", p.audience],
    ["Diferencial", p.differential],
    ["Problema que resolve", p.problem],
  ];
  return rows
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `- ${k}: ${v.trim()}`)
    .join("\n");
}

const has = (v: string) => v.trim().length > 0;

function textPrompt(p: AdProduct, c: AdChannel): string {
  return `Você é especialista em anúncios de marketplace no Brasil (SEO e redação). Crie o anúncio completo do produto abaixo para vender no ${c.label}.

DADOS DO PRODUTO
${facts(p)}

ENTREGUE NESTA ORDEM
1. TÍTULO: 5 opções com no máximo ${c.titleMax} caracteres cada (mostre a contagem ao lado). Comece pelo nome do produto como o cliente digita na busca, depois marca/modelo e o atributo mais importante. Sem emojis, sem CAIXA ALTA, sem "promoção", "oferta", "frete grátis" ou "melhor preço". Diga qual você escolheria e por quê.
2. DESCRIÇÃO: em blocos curtos para ler no celular. Uma frase de abertura com o maior benefício, 5 benefícios em tópicos (benefício primeiro, característica depois), modo de uso e cuidados.
3. FICHA TÉCNICA: em tópicos, só com os dados que eu informei. O que faltar, liste em "Preciso confirmar".
4. PERGUNTAS FREQUENTES: 5 perguntas que o cliente faria sobre este produto, com respostas curtas.
5. PALAVRAS-CHAVE: 10 termos que o cliente digitaria para achar este produto.

REGRA IMPORTANTE: não invente medidas, materiais, garantia, certificação ou resultado que eu não informei. O anúncio precisa bater com o produto que o cliente vai receber.`;
}

/* ------------------------------ Fotos ------------------------------ */

const KEEP_PT =
  "Use a foto anexada do meu produto. Mantenha o produto EXATAMENTE igual: mesmo formato, cores, proporções, logotipo e detalhes. Não adicione nem remova partes.";
const KEEP_EN =
  "Use the attached photo of my product. Keep the product EXACTLY the same: same shape, colors, proportions, logo and details. Do not add or remove any parts.";

function photos(p: AdProduct, c: AdChannel, lang: "pt" | "en"): AdPhoto[] {
  const pt = lang === "pt";
  const name = p.name.trim() || (pt ? "o produto" : "the product");
  const keep = pt ? KEEP_PT : KEEP_EN;
  const who = has(p.audience) ? p.audience.trim() : pt ? "o público do produto" : "the product's typical customer";
  const list: AdPhoto[] = [
    {
      id: "capa",
      title: "1. Capa",
      why: c.coverRule,
      prompt: pt
        ? `${keep}\n\nCrie a foto de capa de "${name}" para o ${c.label}: fundo branco puro (#FFFFFF), produto centralizado ocupando cerca de 80% da imagem, luz de estúdio suave e sombra leve embaixo. Sem texto, sem logo da loja, sem objetos extras, sem borda. Formato quadrado 1:1, alta resolução.`
        : `${keep}\n\nCreate the main listing photo of "${name}" for ${c.label}: pure white background (#FFFFFF), product centered and filling about 80% of the frame, soft studio lighting and a subtle shadow underneath. No text, no store logo, no extra props, no border. Square 1:1, high resolution.`,
    },
    {
      id: "uso",
      title: "2. Em uso",
      why: "Mostra o produto na vida real: o cliente se imagina usando.",
      prompt: pt
        ? `${keep}\n\nColoque "${name}" numa cena real de uso, com ${who}${has(p.problem) ? `, mostrando como ele resolve: ${p.problem.trim()}` : ""}. Luz natural, ambiente brasileiro comum e bem arrumado, foto realista estilo lifestyle, produto em foco e bem visível. Formato quadrado 1:1.`
        : `${keep}\n\nPlace "${name}" in a real-life scene being used by ${who}${has(p.problem) ? `, showing how it solves: ${p.problem.trim()}` : ""}. Natural light, an ordinary tidy Brazilian home or setting, realistic lifestyle photo, product in sharp focus and clearly visible. Square 1:1.`,
    },
    {
      id: "detalhe",
      title: "3. Detalhe",
      why: "Prova a qualidade de perto e responde dúvidas antes da pergunta.",
      prompt: pt
        ? `${keep}\n\nFaça um close de "${name}" mostrando ${has(p.differential) ? `o diferencial: ${p.differential.trim()}` : "o acabamento e o principal detalhe"}${has(p.material) ? ` e a textura do material (${p.material.trim()})` : ""}. Fundo claro e desfocado, luz suave, foco nítido no detalhe. Formato quadrado 1:1.`
        : `${keep}\n\nCreate a close-up of "${name}" showing ${has(p.differential) ? `its key feature: ${p.differential.trim()}` : "the finish and its main detail"}${has(p.material) ? ` and the material texture (${p.material.trim()})` : ""}. Light blurred background, soft light, sharp focus on the detail. Square 1:1.`,
    },
    {
      id: "medidas",
      title: "4. Medidas",
      why: 'Evita a devolução do "achei que era maior". Escreva as medidas depois, no Canva: a IA erra números.',
      prompt: pt
        ? `${keep}\n\nMostre "${name}" de lado, sobre fundo branco, com bastante espaço vazio à direita e embaixo para eu colocar as medidas depois. Não escreva nenhum texto ou número na imagem. Formato quadrado 1:1.`
        : `${keep}\n\nShow "${name}" from the side on a white background, leaving plenty of empty space on the right and at the bottom so I can add the measurements later. Do not write any text or numbers on the image. Square 1:1.`,
    },
  ];
  if (has(p.box))
    list.push({
      id: "caixa",
      title: "5. O que vem na caixa",
      why: "Deixa claro o que a pessoa recebe e reduz reclamação de item faltando.",
      prompt: pt
        ? `${keep}\n\nMonte uma foto vista de cima (flat lay) com "${name}" e somente estes itens: ${p.box.trim()}. Nada além disso. Fundo claro e neutro, itens organizados lado a lado, luz suave. Formato quadrado 1:1.`
        : `${keep}\n\nCreate a top-down flat lay photo with "${name}" and only these items: ${p.box.trim()}. Nothing else. Light neutral background, items neatly arranged side by side, soft light. Square 1:1.`,
    });
  if (has(p.colors))
    list.push({
      id: "cores",
      title: `${list.length + 1}. Cores e variações`,
      why: "Ideal é fotografar cada cor de verdade. Use a IA só se a cor final ficar igual à real.",
      prompt: pt
        ? `${keep}\n\nMostre "${name}" lado a lado nestas variações: ${p.colors.trim()}. Mude apenas a cor, mantendo formato e detalhes idênticos. Fundo branco, luz de estúdio, mesmo ângulo em todas. Formato quadrado 1:1.`
        : `${keep}\n\nShow "${name}" side by side in these variations: ${p.colors.trim()}. Change only the color, keeping shape and details identical. White background, studio lighting, same angle for all. Square 1:1.`,
    });
  return list;
}

function videoPrompt(p: AdProduct, c: AdChannel): string {
  return `Você é criador de vídeos curtos de venda. Crie 3 roteiros de 30 segundos para divulgar o produto abaixo no ${c.label} e nas redes sociais.

DADOS DO PRODUTO
${facts(p)}

Para cada roteiro: gancho dos primeiros 3 segundos (fala + o que aparece na tela), demonstração em 3 cenas curtas, chamada para ação no final, texto que aparece na tela e sugestão de legenda. Linguagem natural, como gente de verdade falando. Dá para gravar só com o celular. Não prometa nada que não esteja nos dados.`;
}

function faqPrompt(p: AdProduct, c: AdChannel): string {
  return `Você é atendente de uma loja online que vende no ${c.label}. Com base nos dados do produto abaixo, liste as 8 perguntas que os clientes mais vão fazer antes de comprar e escreva uma resposta pronta para cada uma.

DADOS DO PRODUTO
${facts(p)}

Respostas com no máximo 3 linhas, simpáticas e que convidam a comprar. Onde a resposta depender de algo que eu não informei (prazo, garantia, estoque), use [colchetes] para eu completar. Não invente informação.`;
}

export const geradorEcommerce: AdBuilder = {
  channels: CHANNELS,
  steps: [
    {
      title: "O produto",
      subtitle: "O básico para o título",
      fields: [
        { id: "name", label: "Produto", placeholder: "Ex.: garrafa térmica inox 500 ml", required: true },
        { id: "brand", label: "Marca e modelo", placeholder: "Ex.: Fresh Pro 500" },
        { id: "price", label: "Preço (opcional)", placeholder: "Ex.: R$ 79,90" },
      ],
    },
    {
      title: "Os detalhes",
      subtitle: "Vira ficha técnica e fotos. Deixe em branco o que não souber",
      fields: [
        { id: "material", label: "Material", placeholder: "Ex.: aço inox com pintura fosca" },
        { id: "size", label: "Medidas", placeholder: "Ex.: 25 cm de altura, 7 cm de diâmetro" },
        { id: "weight", label: "Peso", placeholder: "Ex.: 350 g" },
        { id: "colors", label: "Cores e variações", placeholder: "Ex.: preto, branco e verde" },
        { id: "box", label: "O que vem na caixa", placeholder: "Ex.: garrafa, tampa extra e escovinha" },
      ],
    },
    {
      title: "Para quem vende",
      subtitle: "É o que faz o anúncio convencer",
      fields: [
        { id: "audience", label: "Para quem é", placeholder: "Ex.: quem vai pra academia e pro trabalho" },
        { id: "differential", label: "Diferencial", placeholder: "Ex.: tampa antivazamento, 12 h gelada" },
        { id: "problem", label: "Que problema resolve", placeholder: "Ex.: água esquentando no meio do dia", multiline: true },
      ],
    },
  ],
  textPrompt,
  photos,
  videoPrompt,
  faqPrompt,
  bannedTitleWords: [
    "promoção",
    "promocao",
    "oferta",
    "frete grátis",
    "frete gratis",
    "barato",
    "imperdível",
    "imperdivel",
    "melhor preço",
    "queima",
    "liquidação",
    "desconto",
    "black friday",
  ],
};
