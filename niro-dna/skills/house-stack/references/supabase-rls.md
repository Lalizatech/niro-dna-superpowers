<!-- Source: Lalizatech/kannach and Lalizatech/Mwafe9 - supabase/migrations/ and README. -->
# Migrations: timestamped files, RLS on every table, append-only ledger

## File naming (both repos)
kannach/supabase/migrations/
  20261028000001_core.sql
  20261028000002_reminders_api_rls.sql
  20261028000003_draft_lines_rpc.sql
  20261113000001_subscriptions.sql
  20261113000002_admin_internal_and_signups.sql
  20261114000001_leads.sql
  ...
Mwafe9/supabase/migrations/
  20261106000001_mwafe9_core.sql
  20261106000002_products_currency.sql

Convention: YYYYMMDD + 6-digit sequence + snake_case description.
kannach also keeps supabase/tests/ and supabase/email-templates/.

## Mwafe9 README:15 - what the migrations are required to guarantee
  15| - **Backend Supabase** (`supabase/migrations/`): RLS 3la kol table b `shop_id`, ledger append-only (ma kaytms7 walo, ma kaytbeddel walo), solde m7soub (ma kaytkhzench), audit log, rate limit 3la page dyal l-klyan.
