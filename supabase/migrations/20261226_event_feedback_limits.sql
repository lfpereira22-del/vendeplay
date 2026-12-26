-- Proteção contra abuso: limite de volume por pessoa (uma conta anônima não enche o banco).
-- O que passar do limite é ignorado sem erro (o app não fica reenviando em loop).
-- Uso real hoje: pico de 37 eventos por pessoa em uma hora.

create or replace function public.app_events_limit()
returns trigger language plpgsql security definer set search_path to '' as $$
begin
  new.created_at := now(); -- hora do servidor: ninguém escapa do limite mandando data antiga
  if (select count(*) from public.app_events
      where user_id = new.user_id and created_at > now() - interval '1 hour') >= 600 then
    return null;
  end if;
  return new;
end $$;

drop trigger if exists app_events_limit on public.app_events;
create trigger app_events_limit before insert on public.app_events
  for each row execute function public.app_events_limit();

create or replace function public.feedback_limit()
returns trigger language plpgsql security definer set search_path to '' as $$
begin
  new.created_at := now();
  if (select count(*) from public.feedback
      where user_id = new.user_id and created_at > now() - interval '1 day') >= 30 then
    return null;
  end if;
  return new;
end $$;

drop trigger if exists feedback_limit on public.feedback;
create trigger feedback_limit before insert on public.feedback
  for each row execute function public.feedback_limit();

-- Funções de gatilho não precisam ser chamadas pela API
revoke execute on function public.app_events_limit() from public, anon, authenticated;
revoke execute on function public.feedback_limit() from public, anon, authenticated;
