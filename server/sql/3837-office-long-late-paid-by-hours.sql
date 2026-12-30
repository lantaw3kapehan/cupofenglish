-- 3837 (Misty 30 Dec 2026 11:29) · LIVE: office staff an hour or more late are paid only from time-in to time-out, with no late deduction; under an hour the contract's ₱50 stays.
-- The time-in is marked "Waived · paid by hours" when it is saved, so payroll, To Do and "My late time-ins" agree. Way back: drop trigger zy_coe_staff_long_late on log_rows;
create or replace function public.coe_staff_long_late() returns trigger language plpgsql security definer set search_path to 'public' as $b$
begin
  if exists (select 1 from staff s where lower(s.name) = lower(btrim(new.data->>1)) and s.role not in ('teacher', 'admin'))
     and coalesce(new.data->>3, '') ~ '^\d{4}-\d{2}-\d{2}T' and coalesce(new.data->>4, '') ~ '^\d{4}-\d{2}-\d{2}T'
     and (new.data->>3)::timestamp - (new.data->>4)::timestamp >= interval '1 hour' then
    new.data := jsonb_set(new.data, '{8}', to_jsonb('Waived · paid by hours · ' || to_char(now() at time zone 'Asia/Manila', 'YYYY-MM-DD')));
  end if;
  return new;
end $b$;
revoke all on function public.coe_staff_long_late() from public, anon, authenticated;
create trigger zy_coe_staff_long_late before insert on public.log_rows for each row
  when (new.tab = 'T-TIMEIN' and new.data->>6 = 'Late' and coalesce(new.data->>13, 'Day') = 'Day' and coalesce(new.data->>8, '') = '')
  execute function public.coe_staff_long_late();
