-- 3703 (Misty 18 Dec 17:30: "count on the month it's for"): a government payment made late (its description names a month two or more
-- months before the month it was paid, e.g. "May Pag-ibig + Penalty" paid 17 Dec) is added to THAT month's government dues (Charges),
-- with a note, so it is counted in the month it is for. The usual one-month lag (e.g. "November SSS" paid in December) is unchanged, and so
-- is the BIR rule. Removing or changing the line takes it back out. Backup of the touched month: archive.coe_gov_3703.
alter table coe_gov_link add column if not exists field text not null default 'bir';

create schema if not exists archive;
create table if not exists archive.coe_gov_3703 as select now() as saved_at, g.* from coe_gov g where g.month = '2026-05-01';

create or replace function public.coe_gov_from_expense()
 returns trigger language plpgsql security definer set search_path to 'public'
as $function$
declare lk coe_gov_link; g coe_gov; is_gov boolean; is_bir boolean; is_late boolean := false; amt numeric; mon date; who text := 'auto · from Transactions'; named boolean;
begin
  is_gov := new.kind = 'expense' and new.removed_at is null and lower(coalesce(new.data->>2, '')) = 'government contributions';
  is_bir := is_gov and lower(coalesce(new.data->>1, '')) ~ '(withholding|\mbir\M|\mtax)';
  amt := case when coalesce(new.data->>3, '') ~ '^-?\d+(\.\d+)?$' then (new.data->>3)::numeric end;
  if is_bir and amt > 0 and new.day is not null then mon := coe_gov_month_of(new.data->>1, new.day); end if;
  -- 3703: a late payment of another due (it names a month two or more months back)
  if is_gov and not is_bir and amt > 0 and new.day is not null then
    named := lower(coalesce(new.data->>1, '')) ~ '\m(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\M';
    if named then mon := coe_gov_month_of(new.data->>1, new.day);
      if mon <= (date_trunc('month', new.day) - interval '2 months')::date then is_late := true; else mon := null; end if; end if;
  end if;
  select * into lk from coe_gov_link where ledger_id = new.id;
  if found and lk.month is not distinct from mon and lk.amount = amt then return new; end if;
  if found then
    if lk.filled then
      select * into g from coe_gov where month = lk.month;
      if found and lk.field = 'charges' then
        update coe_gov set charges = greatest(0, coalesce(charges, 0) - lk.amount), updated_by = who, updated_at = now() where month = lk.month;
        insert into coe_gov_log (month, before, after, by_name) select lk.month, to_jsonb(g), to_jsonb(x), who || ' · late payment changed or removed' from coe_gov x where x.month = lk.month;
      elsif found and g.bir = lk.amount then
        update coe_gov set bir = 0, updated_by = who, updated_at = now() where month = lk.month;
        insert into coe_gov_log (month, before, after, by_name) select lk.month, to_jsonb(g), to_jsonb(x), who || ' · expense changed or removed' from coe_gov x where x.month = lk.month;
      end if;
    end if;
    delete from coe_gov_link where ledger_id = new.id;
  end if;
  if mon is null then return new; end if;
  insert into coe_gov (month, sss, pagibig, philhealth, bir, sec, charges, status, note, updated_by)
    values (mon, 0, 0, 0, 0, 0, 0, '', '', who) on conflict (month) do nothing;
  select * into g from coe_gov where month = mon;
  if is_late then
    update coe_gov set charges = coalesce(charges, 0) + amt, updated_by = who, updated_at = now(),
      note = concat_ws(' · ', nullif(note, ''), 'Late payment ₱' || to_char(amt, 'FM999,999,990.00') || ' from Transactions: ' || coalesce(new.data->>1, '') || ' (paid ' || to_char(new.day, 'FMDD Mon YYYY') || ')')
      where month = mon;
    insert into coe_gov_log (month, before, after, by_name) select mon, to_jsonb(g), to_jsonb(x), who || ' · late payment' from coe_gov x where x.month = mon;
    insert into coe_gov_link (ledger_id, month, amount, filled, field) values (new.id, mon, amt, true, 'charges');
  elsif coalesce(g.bir, 0) = 0 then
    update coe_gov set bir = amt, updated_by = who, updated_at = now(),
      note = concat_ws(' · ', nullif(note, ''), 'BIR ₱' || to_char(amt, 'FM999,999,990.00') || ' from Transactions: ' || coalesce(new.data->>1, '') || ' (' || to_char(new.day, 'FMDD Mon YYYY') || ')')
      where month = mon;
    insert into coe_gov_log (month, before, after, by_name) select mon, to_jsonb(g), to_jsonb(x), who from coe_gov x where x.month = mon;
    insert into coe_gov_link (ledger_id, month, amount, filled) values (new.id, mon, amt, true);
  else
    insert into coe_gov_link (ledger_id, month, amount, filled) values (new.id, mon, amt, false);
  end if;
  return new;
exception when others then return new;
end $function$;

-- the one late line already in Transactions (May Pag-ibig + Penalty, ₱1,897.60, paid 17 Dec 2026) → May 2026
do $$ declare l coe_ledger; g coe_gov; begin
  select * into l from coe_ledger where id = '2e678a68-7398-4e93-b507-63cd965b30ec' and removed_at is null;
  if not found or exists (select 1 from coe_gov_link where ledger_id = l.id) then return; end if;
  select * into g from coe_gov where month = '2026-05-01';
  update coe_gov set charges = coalesce(charges, 0) + 1897.60, updated_by = 'auto · from Transactions', updated_at = now(),
    note = concat_ws(' · ', nullif(note, ''), 'Late payment ₱1,897.60 from Transactions: May Pag-ibig + Penalty (paid 17 Dec 2026)') where month = '2026-05-01';
  insert into coe_gov_log (month, before, after, by_name) select '2026-05-01', to_jsonb(g), to_jsonb(x), 'auto · from Transactions · late payment (3703)' from coe_gov x where x.month = '2026-05-01';
  insert into coe_gov_link (ledger_id, month, amount, filled, field) values (l.id, '2026-05-01', 1897.60, true, 'charges');
end $$;
