/**
 * SÍNTESE DE SOM (Web Audio, sem arquivos)
 * ---------------------------------------------------------------
 * Efeitos e a música de fundo são gerados na hora pelo navegador:
 * zero bytes de download, sem licença de trilha e sem repetição
 * idêntica (a melodia é sorteada a cada volta).
 *
 * Este arquivo não conhece React nem localStorage: recebe um
 * AudioContext e um destino. Assim dá para renderizar offline
 * (OfflineAudioContext) e medir volume nos testes.
 */

export type SfxName = "tap" | "correct" | "wrong" | "complete" | "fail" | "medal";

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

interface ToneOpts {
  freq: number;
  t: number;
  dur: number;
  gain: number;
  type?: OscillatorType;
  attack?: number;
  /** Desliza a frequência até este valor durante a nota. */
  freqEnd?: number;
  detune?: number;
}

/** Uma nota com envelope (ataque rápido, queda exponencial). */
function tone(ctx: BaseAudioContext, dest: AudioNode, o: ToneOpts) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.freq, o.t);
  if (o.freqEnd) osc.frequency.exponentialRampToValueAtTime(o.freqEnd, o.t + o.dur);
  if (o.detune) osc.detune.value = o.detune;
  const a = o.attack ?? 0.005;
  g.gain.setValueAtTime(0.0001, o.t);
  g.gain.exponentialRampToValueAtTime(o.gain, o.t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, o.t + o.dur);
  osc.connect(g).connect(dest);
  osc.start(o.t);
  osc.stop(o.t + o.dur + 0.05);
}

/** Reverb de sala pequena: resposta ao impulso feita de ruído com queda. */
export function createReverb(ctx: BaseAudioContext, seconds = 2.4) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2;
  }
  const conv = ctx.createConvolver();
  conv.buffer = buf;
  return conv;
}

/* ------------------------------------------------------------------ */
/* Efeitos                                                              */
/* ------------------------------------------------------------------ */

/**
 * Toca um efeito em `t`. `dry` é a saída direta; `wet` vai para o reverb.
 * Volumes pensados para soar presentes sem assustar no fone.
 */
export function playSfxAt(ctx: BaseAudioContext, dry: AudioNode, wet: AudioNode, name: SfxName, t: number) {
  switch (name) {
    case "tap": {
      // "tic" curtinho de botão
      tone(ctx, dry, { freq: 1250, freqEnd: 820, t, dur: 0.045, gain: 0.05, type: "sine", attack: 0.002 });
      break;
    }
    case "correct": {
      // "di-ding!" subindo (Lá → Mi), com um brilho uma oitava acima
      const notes = [81, 88];
      notes.forEach((m, i) => {
        const at = t + i * 0.085;
        const dur = i === 0 ? 0.16 : 0.45;
        tone(ctx, dry, { freq: hz(m), t: at, dur, gain: 0.16, type: "triangle" });
        tone(ctx, dry, { freq: hz(m + 12), t: at, dur: dur * 0.6, gain: 0.04, type: "sine" });
        tone(ctx, wet, { freq: hz(m), t: at, dur, gain: 0.06, type: "sine" });
      });
      break;
    }
    case "wrong": {
      // "bum-bum" grave e macio: avisa sem dar bronca
      [63, 58].forEach((m, i) => {
        const at = t + i * 0.13;
        tone(ctx, dry, { freq: hz(m), freqEnd: hz(m - 0.6), t: at, dur: 0.22, gain: 0.17, type: "triangle", attack: 0.008 });
        tone(ctx, dry, { freq: hz(m - 12), t: at, dur: 0.2, gain: 0.08, type: "sine", attack: 0.008 });
      });
      break;
    }
    case "complete": {
      // Fanfarra: arpejo Dó-Mi-Sol-Dó e acorde final com brilho
      const arp = [72, 76, 79, 84];
      arp.forEach((m, i) => {
        const at = t + i * 0.1;
        tone(ctx, dry, { freq: hz(m), t: at, dur: 0.22, gain: 0.13, type: "triangle" });
        tone(ctx, wet, { freq: hz(m), t: at, dur: 0.3, gain: 0.05, type: "sine" });
      });
      const end = t + arp.length * 0.1;
      [72, 76, 79, 84, 88].forEach((m) => {
        tone(ctx, dry, { freq: hz(m), t: end, dur: 1.3, gain: 0.055, type: "triangle", attack: 0.01 });
        tone(ctx, wet, { freq: hz(m), t: end, dur: 1.6, gain: 0.035, type: "sine", attack: 0.01 });
      });
      [96, 100, 103].forEach((m, i) => tone(ctx, wet, { freq: hz(m), t: end + 0.15 + i * 0.07, dur: 0.5, gain: 0.03, type: "sine" }));
      break;
    }
    case "fail": {
      // "Quase…": três notas descendo devagar, sem drama
      [67, 64, 60].forEach((m, i) => {
        const at = t + i * 0.2;
        tone(ctx, dry, { freq: hz(m), t: at, dur: i === 2 ? 0.8 : 0.3, gain: 0.11, type: "triangle", attack: 0.01 });
        tone(ctx, wet, { freq: hz(m), t: at, dur: 0.6, gain: 0.04, type: "sine" });
      });
      break;
    }
    case "medal": {
      // Brilho de medalha: escala pentatônica subindo rápido
      [84, 86, 88, 91, 93, 96, 98].forEach((m, i) => {
        const at = t + i * 0.055;
        tone(ctx, dry, { freq: hz(m), t: at, dur: 0.35, gain: 0.08, type: "sine" });
        tone(ctx, wet, { freq: hz(m), t: at, dur: 0.6, gain: 0.06, type: "sine" });
      });
      break;
    }
  }
}

/* ------------------------------------------------------------------ */
/* Música de fundo                                                      */
/* ------------------------------------------------------------------ */

/** Lo-fi tranquilo, 76 BPM, levemente "swingado". */
const BPM = 76;
const EIGHTH = 60 / BPM / 2;
const STEPS_PER_CHORD = 16; // 2 compassos de colcheias

interface Chord {
  pad: number[];
  bass: number;
}

/** Duas progressões em Dó maior; a cada volta sorteia uma. */
const PROGRESSIONS: Chord[][] = [
  // Fmaj7 → Em7 → Dm7 → Cmaj7 (a "descida" clássica do lo-fi)
  [
    { pad: [53, 57, 60, 64], bass: 41 },
    { pad: [52, 55, 59, 62], bass: 40 },
    { pad: [50, 53, 57, 60], bass: 38 },
    { pad: [52, 55, 59, 60], bass: 36 },
  ],
  // Am7 → Dm7 → G7sus → Cmaj7
  [
    { pad: [55, 57, 60, 64], bass: 45 },
    { pad: [53, 57, 60, 62], bass: 38 },
    { pad: [53, 55, 60, 62], bass: 43 },
    { pad: [52, 55, 59, 60], bass: 36 },
  ],
];

/** Notas que a "mão direita" do piano pode tocar (pentatônica de Dó, 2 oitavas). */
const MELODY = [72, 74, 76, 79, 81, 84, 86, 88];

export interface MusicRun {
  /** Agenda tudo que cabe até `until` (segundos no relógio do contexto). */
  scheduleUntil(until: number): void;
  /** Some em `fade` segundos e libera os nós. */
  stop(fade?: number): void;
}

/**
 * Começa uma "execução" da música em `start`. Cada execução tem o seu
 * próprio volume: parar uma não corta a próxima. `reverb` é a entrada
 * de um reverb só da música (a saída dele vai para o mesmo destino).
 */
export function startMusic(
  ctx: BaseAudioContext,
  dest: AudioNode,
  reverb: AudioNode,
  start: number,
  opts: { fadeIn?: number; random?: () => number } = {},
): MusicRun {
  const rnd = opts.random ?? Math.random;
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, start);
  out.gain.exponentialRampToValueAtTime(1, start + (opts.fadeIn ?? 3));
  out.connect(dest);

  // Abafado (cara de lo-fi) e com eco suave
  const tone$ = ctx.createBiquadFilter();
  tone$.type = "lowpass";
  tone$.frequency.value = 2600;
  tone$.Q.value = 0.4;
  tone$.connect(out);

  const wet = ctx.createGain();
  wet.gain.value = 0.9;
  wet.connect(reverb);
  const delay = ctx.createDelay(2);
  delay.delayTime.value = EIGHTH * 3; // colcheia pontuada
  const fb = ctx.createGain();
  fb.gain.value = 0.28;
  delay.connect(fb).connect(delay);
  delay.connect(tone$);

  let step = 0;
  let chordIdx = 0;
  let prog = PROGRESSIONS[0];
  let next = start + 0.05;
  let lastNote = 2;
  let stopped = false;

  const pad = (chord: Chord, t: number) => {
    const len = STEPS_PER_CHORD * EIGHTH;
    for (const m of chord.pad) {
      for (const det of [-5, 5]) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = hz(m);
        osc.detune.value = det;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.017, t + 1.4);
        g.gain.setValueAtTime(0.017, t + len - 0.2);
        g.gain.linearRampToValueAtTime(0.0001, t + len + 1.2);
        osc.connect(g);
        g.connect(tone$);
        g.connect(wet);
        osc.start(t);
        osc.stop(t + len + 1.3);
      }
    }
  };

  const bass = (m: number, t: number, beats: number) => {
    const dur = beats * EIGHTH * 2;
    const osc = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = hz(m);
    lp.type = "lowpass";
    lp.frequency.value = 380;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.05, t + dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(lp).connect(g).connect(tone$);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  };

  // Piano elétrico: fundamental + oitava + "tine" curtinho no ataque
  const keys = (m: number, t: number, vel: number) => {
    const f = hz(m);
    const g = ctx.createGain();
    g.gain.value = vel;
    g.connect(tone$);
    g.connect(wet);
    const sendDelay = ctx.createGain();
    sendDelay.gain.value = 0.35;
    g.connect(sendDelay).connect(delay);
    tone(ctx, g, { freq: f, t, dur: 1.6, gain: 0.07, attack: 0.006 });
    tone(ctx, g, { freq: f * 2, t, dur: 0.6, gain: 0.018, attack: 0.004 });
    tone(ctx, g, { freq: f * 4, t, dur: 0.08, gain: 0.012, attack: 0.002 });
  };

  // Chocalho bem baixinho nas colcheias (dá o balanço)
  let noise: AudioBuffer | null = null;
  const shaker = (t: number, accent: boolean) => {
    if (!noise) {
      noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.08), ctx.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 7000;
    const g = ctx.createGain();
    const peak = accent ? 0.012 : 0.006;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    src.connect(hp).connect(g).connect(out);
    src.start(t);
  };

  const scheduleStep = (t: number) => {
    const inChord = step % STEPS_PER_CHORD;
    if (inChord === 0) {
      if (chordIdx === 0) prog = PROGRESSIONS[rnd() < 0.5 ? 0 : 1];
      pad(prog[chordIdx], t);
    }
    const chord = prog[chordIdx];
    // Baixo: tempo 1 de cada compasso, às vezes um toque no tempo 3
    if (inChord % 8 === 0) bass(chord.bass, t, 2.5);
    else if (inChord % 8 === 4 && rnd() < 0.45) bass(chord.bass + (rnd() < 0.5 ? 7 : 12), t, 1.2);

    // A cada 4 acordes, um deixa a melodia "respirar"
    const resting = chordIdx === 3 && step % (STEPS_PER_CHORD * 8) >= STEPS_PER_CHORD * 4;
    const onBeat = inChord % 2 === 0;
    if (!resting && rnd() < (onBeat ? 0.4 : 0.22)) {
      lastNote = Math.max(0, Math.min(MELODY.length - 1, lastNote + Math.round((rnd() - 0.5) * 4)));
      keys(MELODY[lastNote], t, onBeat ? 1 : 0.7);
    }
    shaker(t, onBeat);

    step++;
    if (step % STEPS_PER_CHORD === 0) chordIdx = (chordIdx + 1) % prog.length;
  };

  return {
    scheduleUntil(until: number) {
      if (stopped) return;
      while (next < until) {
        // swing: colcheias "de contratempo" atrasam um pouquinho
        const swing = step % 2 === 1 ? EIGHTH * 0.16 : 0;
        scheduleStep(next + swing);
        next += EIGHTH;
      }
    },
    stop(fade = 0.8) {
      if (stopped) return;
      stopped = true;
      const now = ctx.currentTime;
      out.gain.cancelScheduledValues(now);
      out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), now);
      out.gain.exponentialRampToValueAtTime(0.0001, now + fade);
      wet.gain.cancelScheduledValues(now);
      wet.gain.setValueAtTime(wet.gain.value, now);
      wet.gain.linearRampToValueAtTime(0, now + fade);
      setTimeout(
        () => {
          try {
            out.disconnect();
            wet.disconnect();
          } catch {}
        },
        (fade + 2) * 1000,
      );
    },
  };
}
