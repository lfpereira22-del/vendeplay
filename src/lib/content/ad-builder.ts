import { track } from "@/lib/content/track";
import type { AdChannel, AdProduct } from "@/lib/content/types";

/** Gerador de Anúncio da trilha (canais, perguntas e prompts). */
export const adBuilder = track.adBuilder;

export function getChannel(id: string): AdChannel | undefined {
  return adBuilder?.channels.find((c) => c.id === id);
}

/* ------------------------------ Meus produtos ------------------------------ */

/** Fica só no aparelho, como os campos dos Comandos de IA. */
const KEY = "vp:ad-products:v1";

export function emptyProduct(): AdProduct {
  return {
    id: `p-${Date.now().toString(36)}`,
    name: "",
    brand: "",
    price: "",
    channel: adBuilder?.channels[0]?.id ?? "",
    material: "",
    size: "",
    weight: "",
    colors: "",
    box: "",
    audience: "",
    differential: "",
    problem: "",
    updatedAt: new Date().toISOString(),
  };
}

export function loadProducts(): AdProduct[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]") as AdProduct[];
    // Produto salvo por uma versão antiga pode não ter algum campo novo
    return Array.isArray(list) ? list.map((p) => ({ ...emptyProduct(), ...p })) : [];
  } catch {
    return [];
  }
}

function persist(list: AdProduct[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}

/** Salva (ou atualiza) e devolve a lista do mais recente para o mais antigo. */
export function saveProduct(p: AdProduct): AdProduct[] {
  const next = [{ ...p, updatedAt: new Date().toISOString() }, ...loadProducts().filter((x) => x.id !== p.id)];
  persist(next);
  return next;
}

export function deleteProduct(id: string): AdProduct[] {
  const next = loadProducts().filter((x) => x.id !== id);
  persist(next);
  return next;
}

/**
 * Preenche um Comando de IA com os dados de um produto salvo.
 * Cada campo do comando é ligado pelo id (produto, canal, detalhes...).
 */
export function commandValuesFrom(p: AdProduct): Record<string, string> {
  const ch = getChannel(p.channel)?.label ?? "";
  const join = (...v: string[]) =>
    v
      .map((x) => x.trim())
      .filter(Boolean)
      .join(", ");
  return {
    produto: join(p.name, p.brand),
    canal: ch,
    detalhes: join(p.brand, p.differential),
    caracteristicas: join(p.material, p.size, p.weight, p.colors),
    publico: p.audience.trim(),
    problema: p.problem.trim(),
  };
}

/* ------------------------------ Nota do anúncio ------------------------------ */

export interface ScoreCheck {
  ok: boolean;
  label: string;
  /** Como arrumar (quando não está ok). */
  fix?: string;
}

const EMOJI = /[\p{Extended_Pictographic}\u2605\u2606\u2714\u2716\u27A1]/u;

/** Confere o título (e a descrição, se colada) com as regras do canal. Tudo no aparelho, sem IA. */
export function scoreAd(args: { title: string; description?: string; channel: AdChannel; productName?: string }) {
  const title = args.title.trim().replace(/\s+/g, " ");
  const desc = (args.description ?? "").trim();
  const words = title.split(" ").filter(Boolean);
  const lower = title.toLocaleLowerCase("pt-BR");
  const checks: ScoreCheck[] = [];

  const len = title.length;
  checks.push(
    len > args.channel.titleMax
      ? {
          ok: false,
          label: `Título com ${len} caracteres`,
          fix: `Corte para até ${args.channel.titleMax} no ${args.channel.label}. Tire o que não é busca: adjetivos, repetições.`,
        }
      : len < 25
        ? { ok: false, label: `Título com só ${len} caracteres`, fix: "Está curto: inclua marca/modelo e o atributo principal (tamanho, cor, material)." }
        : { ok: true, label: `${len} de ${args.channel.titleMax} caracteres` },
  );

  const banned = adBuilder?.bannedTitleWords.filter((w) => lower.includes(w)) ?? [];
  checks.push(
    banned.length
      ? {
          ok: false,
          label: `Tem "${banned[0]}" no título`,
          fix: "Preço, frete e promoção vão nos campos próprios do anúncio. No título isso ocupa espaço e pode ser barrado.",
        }
      : { ok: true, label: "Sem palavras de promoção" },
  );

  const caps = words.filter((w) => w.length >= 3 && /\p{L}/u.test(w) && w === w.toLocaleUpperCase("pt-BR") && !/\d/.test(w));
  checks.push(
    caps.length >= 2
      ? { ok: false, label: "Palavras em CAIXA ALTA", fix: "Escreva normal: caixa alta parece grito e piora a leitura. Siglas curtas tudo bem." }
      : { ok: true, label: "Sem CAIXA ALTA" },
  );

  checks.push(
    EMOJI.test(title) || /[!]{1,}|\*{2,}/.test(title)
      ? { ok: false, label: "Emoji ou sinal no título", fix: "Tire emojis, estrelas e pontos de exclamação: a busca ignora e alguns canais barram." }
      : { ok: true, label: "Sem emojis nem exclamação" },
  );

  const seen = new Map<string, number>();
  for (const w of words.map((x) => x.toLocaleLowerCase("pt-BR")).filter((x) => x.length > 3)) seen.set(w, (seen.get(w) ?? 0) + 1);
  const rep = [...seen].find(([, n]) => n >= 2);
  checks.push(
    rep
      ? { ok: false, label: `"${rep[0]}" repetida`, fix: "Repetir palavra não ajuda na busca. Troque por outro termo que o cliente digita." }
      : { ok: true, label: "Sem palavras repetidas" },
  );

  const name = (args.productName ?? "").trim().toLocaleLowerCase("pt-BR");
  const firstWord = name.split(" ").find((w) => w.length > 2);
  if (firstWord)
    checks.push(
      lower.startsWith(firstWord)
        ? { ok: true, label: "Começa pelo nome do produto" }
        : { ok: false, label: "Não começa pelo produto", fix: `Comece por "${firstWord}...": é o que o cliente digita primeiro na busca.` },
    );

  if (desc) {
    const lines = desc.split(/\n+/).filter((l) => l.trim()).length;
    checks.push(
      desc.length < 300
        ? { ok: false, label: `Descrição com ${desc.length} caracteres`, fix: "Está curta: inclua benefícios, ficha técnica e perguntas frequentes." }
        : { ok: true, label: "Descrição com bom tamanho" },
    );
    checks.push(
      lines < 5
        ? { ok: false, label: "Descrição num bloco só", fix: "Quebre em blocos curtos e tópicos: no celular, texto corrido ninguém lê." }
        : { ok: true, label: "Descrição em blocos" },
    );
  }

  const ok = checks.filter((c) => c.ok).length;
  return { checks, score: Math.round((ok / checks.length) * 100) };
}
