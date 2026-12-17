-- Beta: feedback dos testadores + métricas de uso + painel do dono.
-- Já aplicada no projeto "vendeplay" (sa-east-1).
--
-- Privacidade: o app só GRAVA (cada usuário anônimo grava as próprias linhas).
-- Ninguém lê as tabelas pelo navegador; o painel lê tudo agregado pela função
-- beta_dashboard(), que exige a chave do dono. O hash da chave fica em
-- admin_config (inserido à parte, fora do repositório).

-- 1) Eventos de uso ----------------------------------------------------------
create table public.app_events (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  session_id text not null check (char_length(session_id) between 1 and 64),
  name       text not null check (name in (
               'app_open', 'onboarding_complete',
               'lesson_start', 'card_answer', 'lesson_complete', 'lesson_quit', 'out_of_hearts',
               'review_start', 'review_complete',
               'paywall_open', 'pro_waitlist')),
  lesson_id  text check (char_length(lesson_id) <= 64),
  card_id    text check (char_length(card_id) <= 64),
  props      jsonb not null default '{}' check (jsonb_typeof(props) = 'object' and pg_column_size(props) < 4000),
  created_at timestamptz not null default now()
);

comment on table public.app_events is 'VendePlay: eventos de uso do beta (abrir app, lições, respostas, paywall).';

create index app_events_created_idx on public.app_events (created_at);
create index app_events_user_idx on public.app_events (user_id, created_at);
create index app_events_name_lesson_idx on public.app_events (name, lesson_id);

alter table public.app_events enable row level security;

create policy "usuário registra os próprios eventos"
  on public.app_events for insert to authenticated
  with check ((select auth.uid()) = user_id);

revoke all on public.app_events from anon, authenticated;
grant insert on public.app_events to authenticated;

-- 2) Feedback ----------------------------------------------------------------
create table public.feedback (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  context    text not null check (char_length(context) between 1 and 64),
  rating     smallint check (rating between 1 and 5),
  message    text check (char_length(message) <= 1000),
  contact    text check (char_length(contact) <= 120),
  app_info   jsonb not null default '{}' check (jsonb_typeof(app_info) = 'object' and pg_column_size(app_info) < 4000),
  created_at timestamptz not null default now(),
  check (rating is not null or char_length(btrim(coalesce(message, ''))) > 0)
);

comment on table public.feedback is 'VendePlay: notas e comentários dos testadores do beta.';

create index feedback_created_idx on public.feedback (created_at desc);
create index feedback_user_idx on public.feedback (user_id);

alter table public.feedback enable row level security;

create policy "usuário envia o próprio feedback"
  on public.feedback for insert to authenticated
  with check ((select auth.uid()) = user_id);

revoke all on public.feedback from anon, authenticated;
grant insert on public.feedback to authenticated;

-- 3) Chave do painel (só o hash; ninguém lê pelo navegador) -----------------
create table public.admin_config (
  key   text primary key,
  value text not null
);
alter table public.admin_config enable row level security;
revoke all on public.admin_config from anon, authenticated;

-- 4) Painel: tudo agregado num JSON -----------------------------------------
create or replace function public.beta_dashboard(p_key text, p_days int default 30)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  tz    constant text := 'America/Sao_Paulo';
  since timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_days, 30), 365)));
  today date := (now() at time zone tz)::date;
  out   jsonb;
begin
  if not exists (
    select 1 from public.admin_config
    where key = 'dashboard_key_sha256'
      and value = encode(sha256(convert_to(coalesce(p_key, ''), 'UTF8')), 'hex')
  ) then
    perform pg_sleep(1);
    raise exception 'chave inválida' using errcode = '28000';
  end if;

  with ev as (
    select e.*, (e.created_at at time zone tz)::date as day
    from public.app_events e
    where e.created_at >= since
  ),
  first_seen as (
    select user_id, min((created_at at time zone tz)::date) as day
    from public.app_events
    group by user_id
  ),
  user_days as (
    select distinct user_id, day from ev
  ),
  d1 as (
    select
      count(*) filter (where f.day < today) as eligible,
      count(*) filter (where f.day < today and exists (
        select 1 from user_days u where u.user_id = f.user_id and u.day = f.day + 1)) as returned
    from first_seen f
    where f.day >= (since at time zone tz)::date
  ),
  answers as (
    select * from ev where name = 'card_answer' and coalesce((props ->> 'review')::boolean, false) = false
  )
  select jsonb_build_object(
    'generated_at', now(),
    'days', greatest(1, least(coalesce(p_days, 30), 365)),
    'overview', jsonb_build_object(
      'users',          (select count(distinct user_id) from ev),
      'new_users',      (select count(*) from first_seen where day >= (since at time zone tz)::date),
      'active_today',   (select count(distinct user_id) from ev where day = today),
      'active_7d',      (select count(distinct user_id) from ev where day > today - 7),
      'onboarded',      (select count(distinct user_id) from ev where name = 'onboarding_complete'),
      'returning',      (select count(*) from (select user_id from user_days group by user_id having count(*) >= 2) r),
      'd1_eligible',    (select eligible from d1),
      'd1_returned',    (select returned from d1),
      'lessons_done',   (select count(*) from ev where name = 'lesson_complete' and (props ->> 'passed')::boolean),
      'reviews_done',   (select count(*) from ev where name = 'review_complete'),
      'answers',        (select count(*) from answers),
      'accuracy',       (select round(avg(case when (props ->> 'correct')::boolean then 1 else 0 end)::numeric, 3) from answers),
      'paywall_opens',  (select count(*) from ev where name = 'paywall_open'),
      'pro_waitlist',   (select count(distinct user_id) from ev where name = 'pro_waitlist'),
      'out_of_hearts',  (select count(*) from ev where name = 'out_of_hearts')
    ),
    'daily', coalesce((
      select jsonb_agg(jsonb_build_object(
        'day', d.day,
        'active', (select count(distinct user_id) from ev where ev.day = d.day),
        'new', (select count(*) from first_seen f where f.day = d.day),
        'lessons', (select count(*) from ev where ev.day = d.day and name = 'lesson_complete' and (props ->> 'passed')::boolean)
      ) order by d.day)
      from (select generate_series(today - 13, today, interval '1 day')::date as day) d
    ), '[]'::jsonb),
    'lessons', coalesce((
      select jsonb_agg(l order by l ->> 'lesson_id') from (
        select jsonb_build_object(
          'lesson_id', lesson_id,
          'started',   count(distinct user_id) filter (where name = 'lesson_start'),
          'completed', count(distinct user_id) filter (where name = 'lesson_complete' and (props ->> 'passed')::boolean),
          'failed',    count(*) filter (where name = 'lesson_complete' and not (props ->> 'passed')::boolean),
          'quits',     count(*) filter (where name = 'lesson_quit'),
          'no_hearts', count(*) filter (where name = 'out_of_hearts'),
          'accuracy',  round(avg((props ->> 'accuracy')::numeric) filter (where name = 'lesson_complete'), 3),
          'avg_sec',   round(avg((props ->> 'duration_sec')::numeric) filter (where name = 'lesson_complete' and (props ->> 'passed')::boolean))
        ) as l
        from ev
        where lesson_id is not null and name in ('lesson_start', 'lesson_complete', 'lesson_quit', 'out_of_hearts')
        group by lesson_id
      ) x
    ), '[]'::jsonb),
    'quit_at', coalesce((
      select jsonb_agg(q) from (
        select jsonb_build_object('lesson_id', lesson_id, 'card_index', (props ->> 'card_index')::int, 'count', count(*)) as q
        from ev where name = 'lesson_quit'
        group by lesson_id, (props ->> 'card_index')::int
        order by count(*) desc
        limit 15
      ) y
    ), '[]'::jsonb),
    'hard_cards', coalesce((
      select jsonb_agg(c) from (
        select jsonb_build_object(
          'card_id', card_id,
          'lesson_id', min(lesson_id),
          'answers', count(*),
          'wrong', count(*) filter (where not (props ->> 'correct')::boolean),
          'wrong_rate', round(avg(case when (props ->> 'correct')::boolean then 0 else 1 end)::numeric, 3)
        ) as c
        from answers
        where card_id is not null
        group by card_id
        having count(*) filter (where not (props ->> 'correct')::boolean) > 0
        order by avg(case when (props ->> 'correct')::boolean then 0 else 1 end) desc, count(*) desc
        limit 15
      ) z
    ), '[]'::jsonb),
    'onboarding', jsonb_build_object(
      'level', coalesce((select jsonb_object_agg(k, n) from (select props ->> 'level' k, count(*) n from ev where name = 'onboarding_complete' group by 1) a where k is not null), '{}'::jsonb),
      'goal', coalesce((select jsonb_object_agg(k, n) from (select props ->> 'goal' k, count(*) n from ev where name = 'onboarding_complete' group by 1) a where k is not null), '{}'::jsonb),
      'daily_minutes', coalesce((select jsonb_object_agg(k, n) from (select props ->> 'daily_minutes' k, count(*) n from ev where name = 'onboarding_complete' group by 1) a where k is not null), '{}'::jsonb)
    ),
    'feedback', jsonb_build_object(
      'count', (select count(*) from public.feedback where created_at >= since),
      'avg_rating', (select round(avg(rating)::numeric, 2) from public.feedback where created_at >= since),
      'ratings', coalesce((select jsonb_object_agg(rating, n) from (select rating, count(*) n from public.feedback where created_at >= since and rating is not null group by rating) r), '{}'::jsonb),
      'latest', coalesce((
        select jsonb_agg(f) from (
          select jsonb_build_object('at', created_at, 'context', context, 'rating', rating, 'message', message, 'contact', contact, 'user', left(user_id::text, 8)) as f
          from public.feedback
          where created_at >= since
          order by created_at desc
          limit 60
        ) w
      ), '[]'::jsonb)
    )
  ) into out;

  return out;
end;
$$;

revoke all on function public.beta_dashboard(text, int) from public;
grant execute on function public.beta_dashboard(text, int) to anon, authenticated;

-- 5) Sem duplicados: cada evento leva um id gerado no aparelho -------------
alter table public.app_events add column client_id uuid not null default gen_random_uuid();
alter table public.app_events add constraint app_events_client_id_key unique (client_id);
