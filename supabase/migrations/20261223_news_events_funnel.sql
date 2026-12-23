-- Beta 2.9 · Métricas das Novidades e funil da trilha
-- 1) Novos eventos: news_open, news_read, news_share, news_cta
-- 2) beta_dashboard ganha 'funnel' (do 1º acesso à 10ª aula) e 'news' (por artigo)
--    A função é alterada no lugar: o bloco novo entra antes de 'feedback'.

alter table public.app_events drop constraint app_events_name_check;
alter table public.app_events add constraint app_events_name_check check (name in (
  'app_open', 'onboarding_complete',
  'lesson_start', 'card_answer', 'lesson_complete', 'lesson_quit', 'out_of_hearts',
  'review_start', 'review_complete',
  'paywall_open', 'pro_waitlist',
  'install_prompt', 'app_installed', 'tool_use', 'chapter_open', 'glossary_open',
  'news_open', 'news_read', 'news_share', 'news_cta'));

do $mig$
declare
  def    text := pg_get_functiondef('public.beta_dashboard(text,integer)'::regprocedure);
  anchor text := E'    ''feedback'', jsonb_build_object(';
  block  text := $blk$
    -- Funil da trilha: testadores do período em cada passo
    'funnel', (
      with per as (
        select user_id,
          bool_or(name = 'app_open') as opened,
          bool_or(name = 'onboarding_complete') as onboarded,
          bool_or(name = 'lesson_start') as started,
          count(distinct lesson_id) filter (where name = 'lesson_complete' and (props ->> 'passed')::boolean) as passed,
          count(distinct day) as days
        from ev group by user_id
      )
      select jsonb_build_object(
        'opened',    count(*) filter (where opened),
        'onboarded', count(*) filter (where onboarded),
        'started',   count(*) filter (where started),
        'first',     count(*) filter (where passed >= 1),
        'three',     count(*) filter (where passed >= 3),
        'ten',       count(*) filter (where passed >= 10),
        'returned',  count(*) filter (where days >= 2)
      ) from per
    ),
    -- Novidades: aberturas, leituras até o fim, compartilhamentos e cliques no botão
    'news', jsonb_build_object(
      'readers',  (select count(distinct user_id) from ev where name = 'news_open'),
      'visitors', (select count(distinct user_id) from ev where name = 'news_open' and props ->> 'member' = 'false'),
      'articles', coalesce((
        select jsonb_agg(a order by (a ->> 'opens')::int desc) from (
          select jsonb_build_object(
            'slug',   props ->> 'slug',
            'opens',  count(distinct user_id) filter (where name = 'news_open'),
            'reads',  count(distinct user_id) filter (where name = 'news_read'),
            'shares', count(*) filter (where name = 'news_share'),
            'cta',    count(*) filter (where name = 'news_cta')
          ) as a
          from ev
          where name in ('news_open', 'news_read', 'news_share', 'news_cta') and props ? 'slug'
          group by props ->> 'slug'
        ) n
      ), '[]'::jsonb)
    ),
$blk$;
begin
  if position(anchor in def) = 0 then
    raise exception 'beta_dashboard: ponto de inserção não encontrado';
  end if;
  if position($q$'funnel'$q$ in def) > 0 then
    raise notice 'beta_dashboard já tem funnel: nada a fazer';
    return;
  end if;
  execute replace(def, anchor, block || anchor);
end
$mig$;
