-- Beta 2.12 · Comandos de IA e Missões práticas
-- 1) Novos eventos: command_use, mission_open, mission_complete
-- 2) beta_dashboard: contadores de missões cumpridas e comandos usados

alter table public.app_events drop constraint app_events_name_check;
alter table public.app_events add constraint app_events_name_check check (name in (
  'app_open', 'onboarding_complete',
  'lesson_start', 'card_answer', 'lesson_complete', 'lesson_quit', 'out_of_hearts',
  'review_start', 'review_complete',
  'paywall_open', 'pro_waitlist',
  'install_prompt', 'app_installed', 'tool_use', 'chapter_open', 'glossary_open',
  'news_open', 'news_read', 'news_share', 'news_cta', 'goal_set',
  'command_use', 'mission_open', 'mission_complete'));

do $mig$
declare
  def text := pg_get_functiondef('public.beta_dashboard(text,integer)'::regprocedure);
  old text := $o$      'tool_uses',      (select count(*) from ev where name = 'tool_use'),$o$;
  new text := $n$      'tool_uses',      (select count(*) from ev where name = 'tool_use'),
      'mission_users',  (select count(distinct user_id) from ev where name = 'mission_complete'),
      'missions_done',  (select count(*) from ev where name = 'mission_complete'),
      'command_users',  (select count(distinct user_id) from ev where name = 'command_use'),
      'command_uses',   (select count(*) from ev where name = 'command_use'),$n$;
begin
  if position('mission_users' in def) > 0 then
    raise notice 'beta_dashboard já tem os contadores de missões';
    return;
  end if;
  if position(old in def) = 0 then
    raise exception 'beta_dashboard: trecho tool_uses não encontrado';
  end if;
  execute replace(def, old, new);
end
$mig$;
