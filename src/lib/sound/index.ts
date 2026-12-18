/**
 * SOM DO APP
 * ---------------------------------------------------------------
 * - `playSfx("correct")` em qualquer lugar.
 * - Preferências (música / efeitos) ficam neste aparelho, em localStorage.
 * - Navegadores só liberam áudio depois de um toque: o SoundProvider
 *   chama `unlockAudio()` no primeiro toque e a música começa ali.
 * - Aba em segundo plano: a música para; volta quando a pessoa volta.
 */
import { createReverb, playSfxAt, startMusic, type MusicRun, type SfxName } from "./synth";

export type { SfxName };

export interface SoundSettings {
  music: boolean;
  sfx: boolean;
}

const KEY = "vp:sound";
/** Volume final de cada canal (0–1). Música bem de fundo. */
const MUSIC_LEVEL = 0.45;
const SFX_LEVEL = 1.6;
const DEFAULTS: SoundSettings = { music: true, sfx: true };

/* ---------------- preferências (store simples p/ useSyncExternalStore) ---------------- */

let settings: SoundSettings = DEFAULTS;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) settings = { ...DEFAULTS, ...JSON.parse(raw) };
  } catch {}
}

export function getSoundSettings(): SoundSettings {
  load();
  return settings;
}
export const getServerSoundSettings = () => DEFAULTS;

export function subscribeSound(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setSoundSettings(patch: Partial<SoundSettings>) {
  load();
  settings = { ...settings, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {}
  listeners.forEach((l) => l());
  syncMusic();
}

/* ---------------- motor ---------------- */

let ctx: AudioContext | null = null;
let sfxBus: GainNode;
let sfxReverb: ConvolverNode;
let musicBus: GainNode;
let musicReverb: ConvolverNode;
let run: MusicRun | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
let unlocked = false;

function ensureCtx() {
  if (ctx || typeof window === "undefined") return ctx;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  // iPhone: "ambient" respeita a chave do silencioso e não para a música do próprio usuário
  try {
    const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "ambient";
  } catch {}
  ctx = new AC({ latencyHint: "interactive" });

  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 3;
  comp.connect(ctx.destination);

  sfxBus = ctx.createGain();
  sfxBus.gain.value = SFX_LEVEL;
  sfxBus.connect(comp);
  sfxReverb = createReverb(ctx, 1.6);
  const sfxWet = ctx.createGain();
  sfxWet.gain.value = 0.6;
  sfxReverb.connect(sfxWet).connect(sfxBus);

  musicBus = ctx.createGain();
  musicBus.gain.value = MUSIC_LEVEL;
  musicBus.connect(comp);
  musicReverb = createReverb(ctx, 2.6);
  const musicWet = ctx.createGain();
  musicWet.gain.value = 0.55;
  musicReverb.connect(musicWet).connect(musicBus);
  return ctx;
}

/** Chamar dentro de um toque/clique: libera o áudio no navegador. */
export function unlockAudio() {
  const c = ensureCtx();
  if (!c) return;
  if (c.state === "suspended" && !document.hidden) void c.resume().catch(() => undefined);
  if (!unlocked) {
    unlocked = true;
    syncMusic();
  }
}

/** Abaixa a música um instante para o efeito aparecer. */
function duck() {
  if (!ctx || !run) return;
  const now = ctx.currentTime;
  musicBus.gain.cancelScheduledValues(now);
  musicBus.gain.setTargetAtTime(MUSIC_LEVEL * 0.45, now, 0.03);
  musicBus.gain.setTargetAtTime(MUSIC_LEVEL, now + 0.5, 0.35);
}

export function playSfx(name: SfxName, delaySec = 0) {
  if (!getSoundSettings().sfx) return;
  const c = ensureCtx();
  if (!c || c.state !== "running") return;
  if (name !== "tap") duck();
  playSfxAt(c, sfxBus, sfxReverb, name, c.currentTime + 0.01 + delaySec);
}

function startLoop() {
  if (!ctx || run) return;
  run = startMusic(ctx, musicBus, musicReverb, ctx.currentTime + 0.05, { fadeIn: 3.5 });
  const tick = () => ctx && run?.scheduleUntil(ctx.currentTime + 0.6);
  tick();
  timer = setInterval(tick, 120);
}

function stopLoop(fade = 0.8) {
  if (timer) clearInterval(timer);
  timer = null;
  run?.stop(fade);
  run = null;
}

/** Liga/desliga a música conforme preferência, toque inicial e aba visível. */
function syncMusic() {
  if (typeof document === "undefined") return;
  const want = unlocked && getSoundSettings().music && !document.hidden;
  if (want) {
    const c = ensureCtx();
    if (c?.state === "suspended") void c.resume().catch(() => undefined);
    startLoop();
  } else {
    stopLoop();
  }
}

let wired = false;
/** Pausa tudo com a aba escondida (economiza bateria) e retoma na volta. */
export function wireVisibility() {
  if (wired || typeof document === "undefined") return;
  wired = true;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopLoop(0.2);
      setTimeout(() => {
        if (document.hidden) void ctx?.suspend().catch(() => undefined);
      }, 300);
    } else if (unlocked) {
      void ctx?.resume().catch(() => undefined);
      syncMusic();
    }
  });
}
