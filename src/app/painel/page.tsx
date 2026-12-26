"use client";

import { BarChart3, Copy, Crown, Download, KeyRound, LogOut, Mail, MessageCircle, MessageCircleHeart, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { appConfig } from "@/config/app.config";
import { telemetryEnabled } from "@/lib/analytics";
import { getNews } from "@/lib/content/news";
import { allLessons, cardPreview, getCard, getLesson } from "@/lib/content/track";
import { RATINGS } from "@/lib/feedback";
import { getSupabase } from "@/lib/supabase/client";
import { cn } from "@/lib/tones";
import { Button } from "@/components/ui/Button";

/* ------------------------------ dados ------------------------------ */

interface LessonStat {
  lesson_id: string;
  started: number;
  completed: number;
  failed: number;
  quits: number;
  no_hearts: number;
  accuracy: number | null;
  avg_sec: number | null;
}

interface Dashboard {
  generated_at: string;
  days: number;
  overview: {
    users: number;
    new_users: number;
    active_today: number;
    active_7d: number;
    onboarded: number;
    returning: number;
    d1_eligible: number;
    d1_returned: number;
    lessons_done: number;
    reviews_done: number;
    answers: number;
    accuracy: number | null;
    paywall_opens: number;
    pro_waitlist: number;
    out_of_hearts: number;
    installed?: number;
    tool_users?: number;
    tool_uses?: number;
    mission_users?: number;
    missions_done?: number;
    command_users?: number;
    command_uses?: number;
    glossary_users?: number;
    chapter_users?: number;
    install_shown?: number;
    install_accepted?: number;
  };
  daily: { day: string; active: number; new: number; lessons: number }[];
  lessons: LessonStat[];
  quit_at: { lesson_id: string; card_index: number | null; count: number }[];
  hard_cards: { card_id: string; lesson_id: string; answers: number; wrong: number; wrong_rate: number }[];
  onboarding: { level: Record<string, number>; goal: Record<string, number>; daily_minutes: Record<string, number> };
  feedback: {
    count: number;
    avg_rating: number | null;
    ratings: Record<string, number>;
    latest: { at: string; context: string; rating: number | null; message: string | null; contact: string | null; user: string }[];
  };
  /** Funil da trilha (Beta 2.9). Ausente em versões antigas da função. */
  funnel?: { opened: number; onboarded: number; started: number; first: number; three: number; ten: number; returned: number };
  /** Novidades: por artigo (Beta 2.9). */
  news?: { readers: number; visitors: number; articles: { slug: string; opens: number; reads: number; shares: number; cta: number }[] };
  /** Lista de espera do Pro (formulário). Ausente em versões antigas da função. */
  waitlist?: { count: number; new: number; entries: WaitlistEntry[] };
}

interface WaitlistEntry {
  at: string;
  name: string;
  whatsapp: string;
  email: string;
  comment: string | null;
  plan: "yearly" | "semiannual" | "monthly" | null;
  context: string | null;
  user: string;
}

const KEY_STORE = "vp:painel-key";
const NO_TRACK = "vp:no-telemetry";
const TZ = "America/Sao_Paulo";

const pct = (v: number | null | undefined) => (v == null ? "—" : `${Math.round(v * 100)}%`);
const ratio = (a: number, b: number) => (b > 0 ? a / b : null);

function fmtDate(iso: string, withTime = false) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: TZ,
    day: "2-digit",
    month: "2-digit",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(new Date(iso));
}

function fmtDuration(sec: number | null) {
  if (!sec) return "—";
  if (sec < 60) return `${sec}s`;
  return `${Math.floor(sec / 60)}min${sec % 60 ? ` ${String(sec % 60).padStart(2, "0")}s` : ""}`;
}

function lessonName(id: string) {
  const ref = getLesson(id);
  return ref ? `${ref.lesson.code} · ${ref.lesson.title}` : id;
}

function contextLabel(ctx: string) {
  if (ctx.startsWith("licao:")) return `Lição ${lessonName(ctx.slice(6))}`;
  return { perfil: "Perfil", rodape: "Rodapé", sobre: "Página Sobre" }[ctx] ?? ctx;
}

function contactHref(c: string) {
  if (c.includes("@")) return `mailto:${c}`;
  const digits = c.replace(/\D/g, "");
  if (digits.length >= 10) return `https://wa.me/${digits.length <= 11 ? `55${digits}` : digits}`;
  return undefined;
}

/* ------------------------------ página ------------------------------ */

export default function PainelPage() {
  const [key, setKey] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Dashboard | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setKey(localStorage.getItem(KEY_STORE));
    } catch {}
  }, []);

  const load = useCallback(async (k: string, d: number) => {
    const sb = getSupabase();
    if (!sb) {
      setError("Supabase não configurado neste ambiente.");
      return;
    }
    setLoading(true);
    setError(null);
    const { data: res, error: err } = await sb.rpc("beta_dashboard", { p_key: k, p_days: d });
    setLoading(false);
    if (err) {
      if (/chave/i.test(err.message)) {
        setError("Chave inválida.");
        setKey(null);
        try {
          localStorage.removeItem(KEY_STORE);
        } catch {}
      } else setError("Não deu pra carregar agora. Tenta de novo.");
      return;
    }
    setData(res as Dashboard);
  }, []);

  useEffect(() => {
    if (key) void load(key, days);
  }, [key, days, load]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    const k = draft.trim();
    if (!k) return;
    try {
      localStorage.setItem(KEY_STORE, k);
    } catch {}
    setKey(k);
  };

  const logout = () => {
    try {
      localStorage.removeItem(KEY_STORE);
    } catch {}
    setKey(null);
    setData(null);
    setDraft("");
  };

  if (!key) {
    return (
      <main className="flex min-h-dvh flex-col justify-center px-6 py-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary text-white">
          <BarChart3 size={32} />
        </span>
        <h1 className="mt-4 text-center text-2xl font-black text-ink">Painel do beta</h1>
        <p className="mt-1 text-center font-semibold text-muted">Só para o dono do {appConfig.name}.</p>
        <form onSubmit={login} className="mt-6 space-y-3">
          <label className="block">
            <span className="text-sm font-extrabold text-slate-700">Chave de acesso</span>
            <div className="relative mt-1.5">
              <KeyRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                autoComplete="current-password"
                placeholder="vp-xxxx-xxxx-xxxx-xxxx"
                className="h-12 w-full rounded-2xl border-2 border-line bg-white pl-11 pr-4 text-base font-bold text-ink outline-none focus:border-primary"
              />
            </div>
          </label>
          {error && <p className="rounded-2xl bg-danger-soft px-4 py-2.5 text-sm font-bold text-danger-dark">{error}</p>}
          <Button full type="submit" disabled={!draft.trim()}>
            Entrar
          </Button>
        </form>
        <Link href="/" className="mt-6 text-center text-sm font-black text-primary">
          Voltar pro app
        </Link>
      </main>
    );
  }

  return (
    <main className="px-4 pb-16 pt-[max(env(safe-area-inset-top),16px)]">
      <header className="flex items-center gap-2">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl font-black text-ink">Painel do beta</h1>
          <p className="text-xs font-bold text-muted">{data ? `Atualizado ${fmtDate(data.generated_at, true)}` : "Carregando…"}</p>
        </div>
        <button
          onClick={() => key && void load(key, days)}
          aria-label="Atualizar"
          className={cn("flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100", loading && "animate-spin")}
        >
          <RefreshCw size={19} />
        </button>
        <button
          onClick={logout}
          aria-label="Sair do painel"
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
        >
          <LogOut size={19} />
        </button>
      </header>

      <div className="mt-3 flex gap-2" role="group" aria-label="Período">
        {[7, 30, 90].map((d) => (
          <button
            key={d}
            onClick={() => setDays(d)}
            aria-pressed={days === d}
            className={cn(
              "h-9 flex-1 rounded-xl border-2 text-sm font-black transition",
              days === d ? "border-primary bg-primary-soft text-primary" : "border-line bg-white text-slate-600",
            )}
          >
            {d} dias
          </button>
        ))}
      </div>

      {error && <p className="mt-4 rounded-2xl bg-danger-soft px-4 py-2.5 text-sm font-bold text-danger-dark">{error}</p>}

      {data && <DashboardView data={data} />}

      <NoTrackToggle />
    </main>
  );
}

/* ------------------------------ seções ------------------------------ */

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h2 className="px-1 text-xs font-black uppercase tracking-wider text-muted">{title}</h2>
      {hint && <p className="mt-0.5 px-1 text-xs font-semibold text-slate-400">{hint}</p>}
      <div className="mt-2.5">{children}</div>
    </section>
  );
}

function Tile({ label, value, sub, tone = "text-ink" }: { label: string; value: string | number; sub?: string; tone?: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-3.5">
      <p className="text-xs font-extrabold text-muted">{label}</p>
      <p className={cn("mt-0.5 text-[26px] font-black leading-tight", tone)}>{value}</p>
      {sub && <p className="mt-0.5 text-xs font-semibold text-slate-500">{sub}</p>}
    </div>
  );
}

/** Barra horizontal de uma série só (cor primária). */
function Meter({ value, max, className }: { value: number; max: number; className?: string }) {
  const w = max > 0 ? Math.max(value > 0 ? 3 : 0, (value / max) * 100) : 0;
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-slate-100", className)}>
      <div className="h-full rounded-full bg-primary" style={{ width: `${w}%` }} />
    </div>
  );
}

function DashboardView({ data }: { data: Dashboard }) {
  const o = data.overview;
  const empty = o.users === 0 && data.feedback.count === 0;
  const d1 = ratio(o.d1_returned, o.d1_eligible);

  return (
    <>
      {empty && (
        <p className="mt-5 rounded-3xl border border-line bg-white p-5 text-center font-semibold text-muted">
          Ainda sem dados nesse período. Assim que alguém usar o app em <span className="font-black text-ink">{new URL(appConfig.url).hostname}</span>, os
          números aparecem aqui.
        </p>
      )}

      <Section title="Visão geral" hint={`Últimos ${data.days} dias · cada aparelho conta como 1 testador`}>
        <div className="grid grid-cols-2 gap-2.5">
          <Tile label="Testadores" value={o.users} sub={`${o.new_users} novos · ${o.onboarded} fizeram o cadastro`} />
          <Tile label="Ativos hoje" value={o.active_today} sub={`${o.active_7d} nos últimos 7 dias`} />
          <Tile
            label="Voltaram no dia seguinte"
            value={pct(d1)}
            sub={o.d1_eligible ? `${o.d1_returned} de ${o.d1_eligible}` : "precisa de 1 dia de uso"}
            tone={d1 == null ? "text-ink" : d1 >= 0.4 ? "text-success-dark" : d1 >= 0.2 ? "text-xp-dark" : "text-danger-dark"}
          />
          <Tile label="Usaram em 2+ dias" value={o.returning} sub={o.users ? `${pct(ratio(o.returning, o.users))} dos testadores` : undefined} />
          <Tile label="Lições concluídas" value={o.lessons_done} sub={`${o.reviews_done} revisões feitas`} />
          <Tile label="Acerto nas respostas" value={pct(o.accuracy)} sub={`${o.answers} respostas`} />
          <Tile
            label="Nota média"
            value={data.feedback.avg_rating ? `${data.feedback.avg_rating.toFixed(1).replace(".", ",")} / 5` : "—"}
            sub={`${data.feedback.count} avaliações`}
          />
          <Tile
            label="Lista do Pro"
            value={data.waitlist?.count ?? o.pro_waitlist}
            sub={`${data.waitlist ? `${data.waitlist.new} no período · ` : ""}${o.paywall_opens} abriram a tela do Pro · ${o.out_of_hearts}× sem vidas`}
          />
          <Tile
            label="Instalaram o app"
            value={o.installed ?? 0}
            sub={`${o.users ? `${pct(ratio(o.installed ?? 0, o.users))} dos testadores · ` : ""}${o.install_shown ?? 0} viram o convite`}
          />
          <Tile
            label="Usaram a calculadora"
            value={o.tool_users ?? 0}
            sub={`${o.users ? `${pct(ratio(o.tool_users ?? 0, o.users))} dos testadores · ` : ""}${o.tool_uses ?? 0} usos`}
          />
          <Tile
            label="Cumpriram uma missão"
            value={o.mission_users ?? 0}
            sub={`${o.users ? `${pct(ratio(o.mission_users ?? 0, o.users))} dos testadores · ` : ""}${o.missions_done ?? 0} missões`}
          />
          <Tile
            label="Usaram um comando de IA"
            value={o.command_users ?? 0}
            sub={`${o.users ? `${pct(ratio(o.command_users ?? 0, o.users))} dos testadores · ` : ""}${o.command_uses ?? 0} usos`}
          />
          <Tile
            label="Abriram o dicionário"
            value={o.glossary_users ?? 0}
            sub={o.users ? `${pct(ratio(o.glossary_users ?? 0, o.users))} dos testadores` : "na trilha ou no menu"}
          />
          <Tile
            label="Leram um capítulo"
            value={o.chapter_users ?? 0}
            sub={o.users ? `${pct(ratio(o.chapter_users ?? 0, o.users))} dos testadores` : "abertura das fases"}
          />
        </div>
      </Section>

      {data.funnel && (
        <Section title="Funil da trilha" hint="Quantos testadores do período chegaram a cada passo">
          <TrackFunnel f={data.funnel} />
        </Section>
      )}

      <Section title="Atividade" hint="Testadores ativos por dia · toque numa barra">
        <DailyChart daily={data.daily} />
      </Section>

      <Section title="Funil por lição" hint="Quantos começaram e quantos concluíram cada lição">
        <LessonFunnel lessons={data.lessons} />
      </Section>

      {data.quit_at.length > 0 && (
        <Section title="Onde desistem" hint="Saíram da lição no meio (botão X)">
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {[...data.quit_at]
              .sort((a, b) => b.count - a.count)
              .map((q) => {
                const total = getLesson(q.lesson_id)?.lesson.cards.length;
                return (
                  <li key={`${q.lesson_id}-${q.card_index}`} className="flex items-center gap-3 px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-ink">{lessonName(q.lesson_id)}</p>
                      <p className="text-xs font-semibold text-muted">
                        no card {(q.card_index ?? 0) + 1}
                        {total ? ` de ${total}` : ""}
                      </p>
                    </div>
                    <span className="text-lg font-black text-ink">{q.count}×</span>
                  </li>
                );
              })}
          </ul>
        </Section>
      )}

      {data.hard_cards.length > 0 && (
        <Section title="Perguntas mais difíceis" hint="Primeira tentativa, fora da revisão · ordem: % de erro">
          <ul className="space-y-2">
            {[...data.hard_cards]
              .sort((a, b) => b.wrong_rate - a.wrong_rate || b.answers - a.answers)
              .map((c) => {
                const found = getCard(c.card_id);
                return (
                  <li key={c.card_id} className="rounded-2xl border border-line bg-white p-3.5">
                    <div className="flex items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-black uppercase tracking-wider text-muted">{found ? `Lição ${found.lesson.code}` : c.lesson_id}</p>
                        <p className="mt-0.5 line-clamp-2 text-sm font-bold text-ink">{found ? cardPreview(found.card) : c.card_id}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-lg font-black text-danger-dark">{pct(c.wrong_rate)}</p>
                        <p className="text-[11px] font-bold text-muted">
                          {c.wrong} de {c.answers} erraram
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
          </ul>
        </Section>
      )}

      {data.news && (
        <Section title="Novidades" hint="Abriram, leram até o fim, compartilharam e clicaram no botão de cada artigo">
          <NewsStats news={data.news} />
        </Section>
      )}

      <Section title="Quem são os testadores" hint="Respostas do cadastro inicial">
        <div className="space-y-2.5">
          <Distribution
            title="Experiência"
            counts={data.onboarding.level}
            labels={Object.fromEntries(appConfig.track.onboarding.levels.map((l) => [l.id, l.label]))}
          />
          <Distribution
            title="Objetivo"
            counts={data.onboarding.goal}
            labels={Object.fromEntries(appConfig.track.onboarding.goals.map((g) => [g.id, g.label]))}
          />
          <Distribution
            title="Meta diária"
            counts={data.onboarding.daily_minutes}
            labels={Object.fromEntries(appConfig.game.dailyGoals.map((g) => [String(g.minutes), `${g.minutes} min · ${g.label}`]))}
          />
        </div>
      </Section>

      {data.waitlist && (
        <Section title="Lista de espera do Pro" hint="Quem deixou contato pra ser avisado do lançamento · todo o período">
          <WaitlistList entries={data.waitlist.entries} />
        </Section>
      )}

      <Section title="Feedback" hint="Notas e comentários dos testadores">
        <FeedbackList feedback={data.feedback} />
      </Section>
    </>
  );
}

function DailyChart({ daily }: { daily: Dashboard["daily"] }) {
  const [sel, setSel] = useState(daily.length - 1);
  const max = Math.max(1, ...daily.map((d) => d.active));
  const cur = daily[sel] ?? daily[daily.length - 1];
  if (!cur) return null;
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <div className="flex h-32 items-end gap-1" role="list" aria-label="Testadores ativos por dia">
        {daily.map((d, i) => (
          <button
            key={d.day}
            type="button"
            role="listitem"
            onClick={() => setSel(i)}
            onMouseEnter={() => setSel(i)}
            aria-label={`${fmtDay(d.day)}: ${d.active} ativos, ${d.new} novos, ${d.lessons} lições`}
            className="group flex h-full flex-1 flex-col justify-end"
          >
            <span
              className={cn("block w-full rounded-t-[4px] transition-colors", i === sel ? "bg-primary" : "bg-primary/35 group-hover:bg-primary/60")}
              style={{ height: `${d.active ? Math.max(4, (d.active / max) * 100) : 0}%` }}
            />
            <span className="block h-px w-full bg-slate-200" />
          </button>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] font-bold text-slate-400">
        <span>{fmtDay(daily[0].day)}</span>
        <span>hoje</span>
      </div>
      <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700">
        <span className="font-black text-ink">{fmtDay(cur.day)}</span> · {cur.active} {cur.active === 1 ? "ativo" : "ativos"} · {cur.new}{" "}
        {cur.new === 1 ? "novo" : "novos"} · {cur.lessons} {cur.lessons === 1 ? "lição" : "lições"}
      </p>
    </div>
  );
}

function fmtDay(day: string) {
  const [, m, d] = day.split("-");
  return `${d}/${m}`;
}

/** Do 1º acesso à 10ª aula: mostra onde as pessoas param. */
function TrackFunnel({ f }: { f: NonNullable<Dashboard["funnel"]> }) {
  const steps = [
    { label: "Abriram o app", n: f.opened },
    { label: "Fizeram o cadastro inicial", n: f.onboarded },
    { label: "Começaram uma aula", n: f.started },
    { label: "Concluíram a 1ª aula", n: f.first },
    { label: "Concluíram 3 aulas", n: f.three },
    { label: "Concluíram 10 aulas", n: f.ten },
  ];
  // Maior queda entre dois passos seguidos (com pelo menos 3 pessoas no passo de cima)
  let worst = -1;
  let worstDrop = 0;
  steps.forEach((s, i) => {
    if (i === 0 || steps[i - 1].n < 3) return;
    const drop = 1 - s.n / steps[i - 1].n;
    if (drop > worstDrop) {
      worstDrop = drop;
      worst = i;
    }
  });
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <ul className="space-y-3">
        {steps.map((s, i) => (
          <li key={s.label}>
            <div className="flex items-baseline gap-2">
              <p className="min-w-0 flex-1 text-sm font-extrabold text-ink">{s.label}</p>
              <p className="shrink-0 text-sm font-black text-ink">
                {s.n}
                <span className="ml-1.5 text-xs font-bold text-muted">{i === 0 ? "" : pct(ratio(s.n, steps[0].n))}</span>
              </p>
            </div>
            <Meter value={s.n} max={steps[0].n} className="mt-1.5" />
            {i > 0 && steps[i - 1].n > 0 && (
              <p className={cn("mt-1 text-xs font-semibold", i === worst ? "font-black text-danger-dark" : "text-muted")}>
                {pct(ratio(s.n, steps[i - 1].n))} do passo anterior{i === worst ? " · maior queda" : ""}
              </p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-line pt-3 text-xs font-semibold text-muted">
        <span className="font-black text-ink">{f.returned}</span> voltaram em outro dia ({pct(ratio(f.returned, f.opened))} de quem abriu).
      </p>
    </div>
  );
}

function NewsStats({ news }: { news: NonNullable<Dashboard["news"]> }) {
  if (!news.articles.length) {
    return <p className="rounded-2xl border border-line bg-white p-4 text-sm font-semibold text-muted">Ninguém abriu um artigo ainda nesse período.</p>;
  }
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5">
        <Tile label="Leram Novidades" value={news.readers} sub="testadores que abriram um artigo" />
        <Tile label="Chegaram por link" value={news.visitors} sub="abriram um artigo antes do cadastro" />
      </div>
      <ul className="mt-2.5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {news.articles.map((a) => (
          <li key={a.slug} className="px-4 py-3">
            <div className="flex items-baseline gap-2">
              <p className="min-w-0 flex-1 truncate text-sm font-extrabold text-ink">{getNews(a.slug)?.title ?? a.slug}</p>
              <p className="shrink-0 text-sm font-black text-ink">{pct(ratio(a.reads, a.opens))}</p>
            </div>
            <Meter value={a.reads} max={a.opens} className="mt-1.5" />
            <p className="mt-1 text-xs font-semibold text-muted">
              {a.reads} de {a.opens} leram até o fim · {a.shares} {a.shares === 1 ? "compartilhamento" : "compartilhamentos"} · {a.cta}{" "}
              {a.cta === 1 ? "clique" : "cliques"} no botão
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

function LessonFunnel({ lessons }: { lessons: LessonStat[] }) {
  const byId = useMemo(() => new Map(lessons.map((l) => [l.lesson_id, l])), [lessons]);
  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {allLessons.map(({ lesson }) => {
        const s = byId.get(lesson.id);
        const rate = s ? ratio(s.completed, s.started) : null;
        const notes = s
          ? [
              s.accuracy != null && `acerto ${pct(s.accuracy)}`,
              s.avg_sec && `~${fmtDuration(s.avg_sec)}`,
              s.quits > 0 && `${s.quits} ${s.quits === 1 ? "desistência" : "desistências"}`,
              s.no_hearts > 0 && `${s.no_hearts}× sem vidas`,
              s.failed > 0 && `${s.failed} ${s.failed === 1 ? "reprovação" : "reprovações"}`,
            ].filter(Boolean)
          : [];
        return (
          <li key={lesson.id} className={cn("px-4 py-3", !s && "opacity-50")}>
            <div className="flex items-baseline gap-2">
              <p className="min-w-0 flex-1 truncate text-sm font-extrabold text-ink">
                {lesson.code} · {lesson.title}
              </p>
              <p className="shrink-0 text-sm font-black text-ink">{s ? pct(rate) : "—"}</p>
            </div>
            <Meter value={s?.completed ?? 0} max={s?.started ?? 0} className="mt-1.5" />
            <p className="mt-1 text-xs font-semibold text-muted">
              {s ? `${s.completed} de ${s.started} concluíram` : "ninguém começou ainda"}
              {notes.length > 0 && ` · ${notes.join(" · ")}`}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

function Distribution({ title, counts, labels }: { title: string; counts: Record<string, number>; labels: Record<string, string> }) {
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((s, [, n]) => s + n, 0);
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="text-sm font-black text-ink">{title}</p>
      {total === 0 ? (
        <p className="mt-1 text-xs font-semibold text-muted">Sem respostas ainda.</p>
      ) : (
        <ul className="mt-2 space-y-2">
          {entries.map(([k, n]) => (
            <li key={k}>
              <div className="flex justify-between text-xs font-bold text-slate-600">
                <span>{labels[k] ?? k}</span>
                <span className="font-black text-ink">
                  {n} · {pct(n / total)}
                </span>
              </div>
              <Meter value={n} max={total} className="mt-1" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function FeedbackList({ feedback }: { feedback: Dashboard["feedback"] }) {
  const [onlyText, setOnlyText] = useState(true);
  const maxR = Math.max(1, ...Object.values(feedback.ratings));
  const items = feedback.latest.filter((f) => !onlyText || (f.message && f.message.trim()));

  return (
    <div className="space-y-2.5">
      <div className="rounded-2xl border border-line bg-white p-4">
        <ul className="space-y-1.5">
          {[...RATINGS].reverse().map((r) => {
            const n = feedback.ratings[String(r.value)] ?? 0;
            return (
              <li key={r.value} className="flex items-center gap-2.5">
                <span className="w-7 text-xl leading-none" title={r.label}>
                  {r.emoji}
                </span>
                <Meter value={n} max={maxR} className="flex-1" />
                <span className="w-6 text-right text-sm font-black text-ink">{n}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <label className="flex items-center gap-2 px-1 text-sm font-bold text-slate-600">
        <input type="checkbox" checked={onlyText} onChange={(e) => setOnlyText(e.target.checked)} className="h-4 w-4 accent-[var(--vp-primary)]" />
        Mostrar só os que têm comentário
      </label>

      {items.length === 0 ? (
        <p className="rounded-2xl border border-line bg-white p-4 text-center text-sm font-semibold text-muted">
          <MessageCircleHeart size={20} className="mx-auto mb-1 text-slate-300" />
          Nenhum comentário ainda.
        </p>
      ) : (
        <ul className="space-y-2">
          {items.map((f, i) => {
            const r = RATINGS.find((x) => x.value === f.rating);
            const href = f.contact ? contactHref(f.contact) : undefined;
            return (
              <li key={`${f.at}-${i}`} className="rounded-2xl border border-line bg-white p-3.5">
                <div className="flex items-center gap-2 text-xs font-bold text-muted">
                  {r && (
                    <span className="text-lg leading-none" title={r.label}>
                      {r.emoji}
                    </span>
                  )}
                  <span className="min-w-0 flex-1 truncate">{contextLabel(f.context)}</span>
                  <span className="shrink-0">{fmtDate(f.at, true)}</span>
                </div>
                {f.message && <p className="mt-1.5 whitespace-pre-wrap text-[15px] font-semibold leading-snug text-ink">{f.message}</p>}
                {f.contact && (
                  <p className="mt-1.5 text-xs font-bold text-slate-500">
                    Contato:{" "}
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className="font-black text-primary underline-offset-2 hover:underline">
                        {f.contact}
                      </a>
                    ) : (
                      f.contact
                    )}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

const PLAN_LABEL = { yearly: "Anual", semiannual: "Semestral", monthly: "Mensal" } as const;

function fmtPhone(d: string) {
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return d;
}

function waitlistCsv(entries: WaitlistEntry[]) {
  const esc = (v: string | null) => `"${(v ?? "").replace(/"/g, '""')}"`;
  const head = ["Data", "Nome", "WhatsApp", "E-mail", "Plano", "Comentário"].join(";");
  const full = (iso: string) => new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, dateStyle: "short", timeStyle: "short" }).format(new Date(iso));
  const rows = entries.map((e) => [full(e.at), e.name, fmtPhone(e.whatsapp), e.email, e.plan ? PLAN_LABEL[e.plan] : "", e.comment].map(esc).join(";"));
  return [head, ...rows].join("\r\n");
}

function WaitlistList({ entries }: { entries: WaitlistEntry[] }) {
  const [copied, setCopied] = useState(false);
  if (entries.length === 0) {
    return (
      <p className="rounded-2xl border border-line bg-white p-4 text-center text-sm font-semibold text-muted">
        <Crown size={20} className="mx-auto mb-1 text-slate-300" />
        Ninguém na lista ainda. O formulário abre no botão “Quero ser Pro”.
      </p>
    );
  }
  const download = () => {
    // BOM pra o Excel abrir os acentos certinho
    const blob = new Blob(["\ufeff" + waitlistCsv(entries)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `lista-pro-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(waitlistCsv(entries));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <div className="space-y-2.5">
      <div className="flex gap-2">
        <Button size="md" variant="white" className="flex-1 whitespace-nowrap !px-3 !normal-case" onClick={download}>
          <Download size={16} /> Baixar planilha
        </Button>
        <Button size="md" variant="white" className="flex-1 whitespace-nowrap !px-3 !normal-case" onClick={copy}>
          <Copy size={16} /> {copied ? "Copiado!" : "Copiar tudo"}
        </Button>
      </div>
      <ul className="space-y-2">
        {entries.map((e) => (
          <li key={`${e.user}-${e.at}`} className="rounded-2xl border border-line bg-white p-3.5">
            <div className="flex items-center gap-2">
              <p className="min-w-0 flex-1 truncate font-black text-ink">{e.name}</p>
              {e.plan && <span className="shrink-0 rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-black text-primary">{PLAN_LABEL[e.plan]}</span>}
              <span className="shrink-0 text-xs font-bold text-muted">{fmtDate(e.at, true)}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
              <a href={`https://wa.me/55${e.whatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-success-dark hover:underline">
                <MessageCircle size={15} strokeWidth={2.6} /> {fmtPhone(e.whatsapp)}
              </a>
              <a href={`mailto:${e.email}`} className="flex min-w-0 items-center gap-1 text-primary hover:underline">
                <Mail size={15} strokeWidth={2.6} /> <span className="truncate">{e.email}</span>
              </a>
            </div>
            {e.comment && <p className="mt-1.5 whitespace-pre-wrap text-[15px] font-semibold leading-snug text-slate-700">{e.comment}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** O dono testando o app não deve virar "testador" nos números. */
function NoTrackToggle() {
  const [off, setOff] = useState(false);
  const [official, setOfficial] = useState(true);
  useEffect(() => {
    try {
      setOff(localStorage.getItem(NO_TRACK) === "1");
    } catch {}
    setOfficial(telemetryEnabled() || localStorage.getItem(NO_TRACK) === "1");
  }, []);
  const toggle = (v: boolean) => {
    setOff(v);
    try {
      if (v) localStorage.setItem(NO_TRACK, "1");
      else localStorage.removeItem(NO_TRACK);
    } catch {}
  };
  if (!official) return null;
  return (
    <label className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
      <input type="checkbox" checked={off} onChange={(e) => toggle(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--vp-primary)]" />
      <span>
        <span className="block text-sm font-black text-ink">Não contar meu uso neste aparelho</span>
        <span className="block text-xs font-semibold text-muted">Marque no seu celular para que os seus testes não entrem nos números.</span>
      </span>
    </label>
  );
}
