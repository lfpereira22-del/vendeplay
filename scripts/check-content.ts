/**
 * Verificação do conteúdo da trilha (rode com: npm run check:content).
 *
 * ERROS (impedem publicar): ids repetidos, Raio-X mal montado, fase
 * apontando para módulo que não existe, selo do Dicionário com termo inexistente.
 * PENDÊNCIAS da Beta 2.0 (só avisam): quiz sem 4 opções, desafio de margem
 * sem slider, mais de 2 cartões de leitura seguidos. Na Sprint 3 elas viram erro.
 *
 * Use --strict para tratar as pendências como erro.
 */
import { appConfig } from "@/config/app.config";
import type { Card } from "@/lib/content/types";

const strict = process.argv.includes("--strict");
const track = appConfig.track;
const errors: string[] = [];
const pending: Record<string, string[]> = { quiz4: [], slider: [], reading: [] };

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
      if (readingRun === 3) pending.reading.push(`${l.code} ${l.title} (a partir de ${c.id})`);

      if (c.type === "multiple_choice") {
        if (c.options.length !== 4) pending.quiz4.push(`${c.id} (${c.options.length} opções) · aula ${l.code}`);
        if (!c.options.some((o) => o.id === c.correctId)) errors.push(`${c.id}: correctId "${c.correctId}" não existe nas opções`);
      }
      if (c.type === "margin_challenge" && c.mode.kind !== "slider") pending.slider.push(`${c.id} · aula ${l.code}`);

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

const pendingLabels: Record<string, string> = {
  quiz4: "Quiz sem 4 opções",
  slider: "Desafio de margem sem slider livre",
  reading: "Mais de 2 cartões de leitura seguidos",
};

console.log(
  `Trilha: ${track.modules.length} módulos, ${lessonIds.size} aulas, ${cards} cartões, ${(track.phases ?? []).length} fases, ${termIds.size} termos no Dicionário.`,
);
for (const [k, list] of Object.entries(pending)) {
  if (!list.length) continue;
  console.log(`\n${strict ? "ERRO" : "Pendência"} · ${pendingLabels[k]}: ${list.length}`);
  list.forEach((x) => console.log(`  - ${x}`));
}
if (errors.length) {
  console.log(`\nERROS: ${errors.length}`);
  errors.forEach((e) => console.log(`  - ${e}`));
}
const pendingCount = Object.values(pending).reduce((a, l) => a + l.length, 0);
const failed = errors.length > 0 || (strict && pendingCount > 0);
console.log(failed ? "\nFalhou." : `\nOK${pendingCount ? ` (${pendingCount} pendências para a Sprint 3)` : ""}.`);
process.exit(failed ? 1 : 0);
