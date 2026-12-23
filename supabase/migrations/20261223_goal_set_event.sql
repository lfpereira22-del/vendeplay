-- Beta 2.9 · Início curto: o objetivo saiu do cadastro e é perguntado na 1ª vitória.
-- 1) Novo evento goal_set
-- 2) beta_dashboard: a distribuição de "Objetivo" soma o cadastro antigo e o goal_set

alter table public.app_events drop constraint app_events_name_check;
alter table public.app_events add constraint app_events_name_check check (name in (
  'app_open', 'onboarding_complete',
  'lesson_start', 'card_answer', 'lesson_complete', 'lesson_quit', 'out_of_hearts',
  'review_start', 'review_complete',
  'paywall_open', 'pro_waitlist',
  'install_prompt', 'app_installed', 'tool_use', 'chapter_open', 'glossary_open',
  'news_open', 'news_read', 'news_share', 'news_cta', 'goal_set'));

do $mig$
declare
  def text := pg_get_functiondef('public.beta_dashboard(text,integer)'::regprocedure);
  old text := $o$select props ->> 'goal' k, count(*) n from ev where name = 'onboarding_complete' group by 1$o$;
  new text := $n$select props ->> 'goal' k, count(*) n from ev where name in ('onboarding_complete', 'goal_set') group by 1$n$;
begin
  if position(new in def) > 0 then
    raise notice 'beta_dashboard já soma goal_set';
    return;
  end if;
  if position(old in def) = 0 then
    raise exception 'beta_dashboard: trecho do objetivo não encontrado';
  end if;
  execute replace(def, old, new);
end
$mig$;
