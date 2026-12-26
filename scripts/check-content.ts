/**
 * Verificação do conteúdo da trilha (rode com: npm run check:content).
 *
 * ERROS (impedem publicar): ids repetidos, Raio-X mal montado, fase
 * apontando para módulo que não existe, selo do Dicionário com termo inexistente,
 * quiz sem 4 opções, mais de 2 cartões de leitura seguidos e desafio de margem
 * sem resposta possível no slider (ou que já começa na resposta certa).
 */
import { appConfig } from "@/config/app.config";
import type { Card, MarginChallengeCard } from "@/lib/content/types";
import { judgePrice, simulatePrice } from "@/lib/game/pricing";

const track = appConfig.track;
const errors: string[] = [];

/** Preços (por unidade) do slider que dão "ok", por oferta. */
function sliderOk(c: MarginChallengeCard, units: number): number[] {
  const { min, max, step } = c.mode;
  const ok: number[] = [];
  for (let u = min; u <= max + 1e-9; u = +(u + step).toFixed(2)) {
    if (c.competitorPrice && u > c.competitorPrice + 1e-9) continue;
    if (judgePrice(simulatePrice(+(u * units).toFixed(2), c.params, units), c.targetMarginPct) === "ok") ok.push(u);
  }
  return ok;
}

const lessonIds = new Set<string>();
const cardIds = new Set<string>();
let cards = 0;

for (const m of track.modules) {
  for (const l of m.lessons) {
    if (lessonIds.has(l.id)) errors.push(`Aula com id repetido: ${l.id}`);
    lessonIds.add(l.id);

    let readingRun = 0;
    l.cards.forEach((c: Card) => {
      cards++;
      if (cardIds.has(c.id)) errors.push(`Cartão com id repetido: ${c.id} (aula ${l.id})`);
      cardIds.add(c.id);

      readingRun = c.type === "chat_pill" ? readingRun + 1 : 0;
      if (readingRun === 3) errors.push(`${l.code} ${l.title}: mais de 2 cartões de leitura seguidos (a partir de ${c.id})`);

      if (c.type === "multiple_choice") {
        if (c.options.length !== 4) errors.push(`${c.id}: quiz precisa de 4 opções (tem ${c.options.length}) · aula ${l.code}`);
        if (new Set(c.options.map((o) => o.id)).size !== c.options.length) errors.push(`${c.id}: opções com id repetido`);
        if (!c.options.some((o) => o.id === c.correctId)) errors.push(`${c.id}: correctId "${c.correctId}" não existe nas opções`);
      }
      if (c.type === "margin_challenge") {
        const { min, max, start } = c.mode;
        const offers = c.mode.offers ?? [{ label: "", units: 1 }];
        if (start < min || start > max) errors.push(`${c.id}: o slider começa fora da faixa (${start} fora de ${min}–${max})`);
        if (!offers.some((o) => sliderOk(c, o.units).length)) errors.push(`${c.id}: nenhum preço do slider bate a meta`);
        if (sliderOk(c, offers[0].units).includes(start)) errors.push(`${c.id}: o slider já começa na resposta certa`);
      }

      if (c.type === "xray") {
        const errs = c.zones.filter((z) => z.isError).length;
        const req = c.requiredErrors ?? errs;
        if (c.zones.length < 5 || c.zones.length > 6) errors.push(`${c.id}: Raio-X precisa de 5 a 6 zonas (tem ${c.zones.length})`);
        if (req > errs) errors.push(`${c.id}: pede ${req} erros mas só ${errs} zonas são erro`);
        if (errs === c.zones.length) errors.push(`${c.id}: Raio-X sem nenhuma zona certa`);
        const zids = new Set(c.zones.map((z) => z.id));
        if (zids.size !== c.zones.length) errors.push(`${c.id}: zonas com id repetido`);
      }
    });
  }
}

if (!lessonIds.has(track.onboarding.firstLessonId)) errors.push(`onboarding.firstLessonId "${track.onboarding.firstLessonId}" não existe`);

for (const p of track.phases ?? []) {
  for (const id of p.moduleIds) if (!track.modules.some((m) => m.id === id)) errors.push(`${p.id}: módulo "${id}" não existe`);
}
const inPhases = (track.phases ?? []).flatMap((p) => p.moduleIds);
if (new Set(inPhases).size !== inPhases.length) errors.push("Um módulo está em mais de uma fase");

// Dicionário: termos sem id repetido; selos "Traduzindo" e o mapa seenIn apontando para termos/aulas que existem
const termIds = new Set<string>();
for (const t of track.glossary?.terms ?? []) {
  if (termIds.has(t.id)) errors.push(`Dicionário: termo com id repetido: ${t.id}`);
  termIds.add(t.id);
}
for (const m of track.modules)
  for (const l of m.lessons)
    for (const c of l.cards) {
      const callouts = [
        c.type === "chat_pill" ? c.callout : undefined,
        c.type === "chat_pill" ? c.creatorVariant?.callout : undefined,
        c.type === "boss_chat" ? c.callout : undefined,
        "explanation" in c ? c.explanation.callout : undefined,
      ];
      for (const co of callouts)
        if (co?.glossaryTermId && !termIds.has(co.glossaryTermId))
          errors.push(`${c.id}: selo aponta para o termo "${co.glossaryTermId}", que não está no Dicionário`);
    }
for (const [term, lessons] of Object.entries(track.glossary?.seenIn ?? {})) {
  if (!termIds.has(term)) errors.push(`Dicionário (seenIn): termo "${term}" não existe`);
  for (const id of lessons) if (!lessonIds.has(id)) errors.push(`Dicionário (seenIn): aula "${id}" não existe (termo ${term})`);
}

// Comandos de IA: ids únicos, cada {campo} do modelo existe, aula de referência existe
const commandIds = new Set<string>();
for (const c of track.commands?.items ?? []) {
  if (commandIds.has(c.id)) errors.push(`Comando com id repetido: ${c.id}`);
  commandIds.add(c.id);
  if (!track.commands?.categories.some((k) => k.id === c.category)) errors.push(`Comando ${c.id}: categoria "${c.category}" não existe`);
  const fields = new Set(c.fields.map((f) => f.id));
  for (const [, id] of c.template.matchAll(/\{(\w+)\}/g)) if (!fields.has(id)) errors.push(`Comando ${c.id}: o modelo usa {${id}}, mas não há campo com esse id`);
  for (const f of fields) if (!c.template.includes(`{${f}}`)) errors.push(`Comando ${c.id}: o campo "${f}" não aparece no modelo`);
  if (c.lessonId && !lessonIds.has(c.lessonId)) errors.push(`Comando ${c.id}: aula "${c.lessonId}" não existe`);
}
// Missões práticas: ids únicos, aula que libera existe (uma missão por aula), comando existe
const missionIds = new Set<string>();
const missionLessons = new Set<string>();
for (const m of track.missions ?? []) {
  if (missionIds.has(m.id)) errors.push(`Missão com id repetido: ${m.id}`);
  missionIds.add(m.id);
  if (!lessonIds.has(m.afterLessonId)) errors.push(`Missão ${m.id}: aula "${m.afterLessonId}" não existe`);
  if (missionLessons.has(m.afterLessonId)) errors.push(`Missão ${m.id}: já existe outra missão liberada pela aula ${m.afterLessonId}`);
  missionLessons.add(m.afterLessonId);
  if (m.commandId && !commandIds.has(m.commandId)) errors.push(`Missão ${m.id}: comando "${m.commandId}" não existe`);
  if (new Set(m.steps.map((s) => s.id)).size !== m.steps.length) errors.push(`Missão ${m.id}: passos com id repetido`);
}

// Gerador de Anúncio: canais únicos e com limite de título
const ab = track.adBuilder;
if (ab) {
  const ch = new Set<string>();
  for (const c of ab.channels) {
    if (ch.has(c.id)) errors.push(`Gerador: canal com id repetido: ${c.id}`);
    ch.add(c.id);
    if (!(c.titleMax > 20)) errors.push(`Gerador: canal ${c.id} sem limite de título`);
  }
  if (!ab.steps.some((s) => s.fields.some((f) => f.id === "name" && f.required))) errors.push("Gerador: o campo Produto precisa ser obrigatório");
}

console.log(
  `Trilha: ${track.modules.length} módulos, ${lessonIds.size} aulas, ${cards} cartões, ${(track.phases ?? []).length} fases, ${termIds.size} termos no Dicionário, ${commandIds.size} comandos de IA, ${missionIds.size} missões, ${track.adBuilder?.channels.length ?? 0} canais no Gerador.`,
);
if (errors.length) {
  console.log(`\nERROS: ${errors.length}`);
  errors.forEach((e) => console.log(`  - ${e}`));
}
const failed = errors.length > 0;
console.log(failed ? "\nFalhou." : "\nOK.");
process.exit(failed ? 1 : 0);
