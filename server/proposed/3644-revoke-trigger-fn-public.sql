-- PROPOSED ONLY · NOT APPLIED (17 Dec 2026 President audit, P0-02). For the maintainer to review and run in a controlled window.
-- App health "Database closed to the public · open: coe_pkg_restore_now_trg" and the Supabase advisor
-- (anon/authenticated SECURITY DEFINER function executable) point at the same thing: PUBLIC has EXECUTE on this trigger function.
-- Postgres refuses to call a trigger function outside a trigger, so no data is reachable through it; this only closes the flag.
-- The trigger zz_coe_pkg_restore_now on coe_packages keeps working (triggers do not need EXECUTE for the caller).
revoke execute on function public.coe_pkg_restore_now_trg() from public, anon, authenticated;
-- check: select proacl from pg_proc where proname = 'coe_pkg_restore_now_trg';   -- expect {postgres=X/postgres,service_role=X/postgres}
-- rollback: grant execute on function public.coe_pkg_restore_now_trg() to public;
