-- Pro com 3 planos (Beta 2.3): Anual R$ 9,90 (mín. 12 meses), Semestral R$ 12,90 (mín. 6 meses),
-- Mensal R$ 19,90 (mín. 1 mês). A lista de espera passa a aceitar o plano semestral.
alter table public.pro_waitlist drop constraint if exists pro_waitlist_plan_check;
alter table public.pro_waitlist add constraint pro_waitlist_plan_check
  check (plan = any (array['yearly'::text, 'semiannual'::text, 'monthly'::text]));
