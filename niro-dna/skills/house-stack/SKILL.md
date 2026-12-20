---
name: house-stack
description: "The default shape of a new MVP repo here: Vite, React, Supabase and Vercel, a shared/ folder for logic the client, the server and the tests all import, timestamped RLS migrations, and three separate test commands. Use when starting a new app, moving an idea past the maquette, or setting up a Supabase schema."
license: See LICENSE (all rights reserved, Issam Kilani)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# House Stack

Had l-shape kayt3awed f `Mwafe9`, `Warcha`, `kannach`. Kol projet jdid kaybda men hna.

## L-shape dyal l-repo

```
index.html            vercel.json          src/          (React app)
shared/               logique li kaysta3mloha l-client w l-server w tests
supabase/migrations/  YYYYMMDDNNNNNN_nom.sql
supabase/tests/       tests dyal RLS (SQL)
tests/unit/  tests/db/  tests/e2e/
scripts/              seed, build steps
dev/                  start-local.sh (Postgres + Auth + PostgREST bla cloud)
```

## L-qawa3id

1. **`shared/` hiya l-akthar 7aja mohimma.** `ledger.js`, `i18n.js`, `products.js`, `pdf.js`,
   `amountInWords.js`, `arabicShaping.js`. Ma tkerrerch l-7sab f l-client w f l-server:
   wa7ed module, joj imports, nfs l-tests.
2. **Migrations b smiya mrattba.** `20261106000001_mwafe9_core.sql` — `YYYYMMDD` + 6 ar9am +
   `snake_case`. Kol migration katkhdem b wa7edha, bla ma tbeddel wa7ed khrba.
3. **RLS 3la kol table, machi 3la chi wa7ed.** `shop_id` f kol table, policy l kol select/insert,
   w `supabase/tests/` kayt7a99 3la l-policies b SQL.
4. **Ledger append-only.** L-entries ma kaytmess7ouch w ma kaytbeddlouch. L-solde kayt7seb mn
   l-entries, ma kaytkhzzench. Audit log 3la kol 7araka.
5. **Tlat test commands mfaslin.** `npm run test:unit` (7sab, format, traductions),
   `test:db` (RLS, append-only, RPC), `test:e2e` (Playwright 3la 360px). Ma tkhellthomch f
   `npm test` wa7ed: mli kayt7el test wa7ed, khass t3ref ach howa.
6. **`vercel.json` fih rewrites + headers.** `/c` → page dyal l-client, headers dyal security.
   Bla rewrites, l-liens kayt7elou 404 f production.
7. **Offline-first mli kayn 7anout.** IndexedDB + sync mli yrje3 l-internet, ids mn l-telephone,
   inserts idempotents. Bla hadchi, l-app kat3ya f l-7anout li l-internet dyalo kayt9ette3.
8. **`AGENTS.md` + `CLAUDE.md` f l-root.** `CLAUDE.md` fih `@AGENTS.md` ghir. L-rules dyal l-repo
   (stack, conventions, "ma tbeddelch X") kayb9aw f blassa wa7da.
9. **README b Darija.** Chno kayn, kifach tkhddmo, tests, deploy, "Mazal / À faire". L-client wla
   l-dev l-jdid kay9ra w kaydir. (chouf `darija-docs`)
10. **`dev/start-local.sh`.** Stack kaml f l-machine bla cloud: Postgres + Auth + PostgREST + l-app
    f port wa7ed. L-demo katkhdem bla internet w bla compte.

## Ma tdirch

- Ma tzidch framework jdid 3la 7sab l-mode: Vite+React wla Next.js. Joj ma kaykhelltouch.
- Ma tdirch "3ndi Supabase, ma 7tajch migrations": l-schema f SQL Editor bo7do = 7aja ma
  kay3rfhach 7ed mn ba3d shhar.
- Ma t7ettch secrets f `.env` m3a l-repo. `.env.example` ghir.

## Verification

- [ ] `npm run test:unit`, `test:db`, `test:e2e` — tlat bihom kaydouzou b wa7edhom.
- [ ] `supabase/tests/` kayt7a99 3la RLS: user A ma kay9rach data dyal user B.
- [ ] L-ledger append-only: `update` wla `delete` 3la entries kayrefusé.
- [ ] `vercel.json` fih rewrites: l-liens l-khrin (/c, /p) ma kayt3tiwch 404 f production.
- [ ] README b Darija: chno kayn, kifach tkhddmo, tests, deploy, mazal.

## References

- `references/repo-layout.md` — README dyal `Mwafe9` + `package.json` (scripts)
- `references/shared-logic.md` — `amountInWords.js`, `arabicShaping.js`
- `references/supabase-rls.md` — smiyat dyal migrations + chno khass t7a99

Source: `Lalizatech/Mwafe9`, `Lalizatech/Warcha`, `Lalizatech/kannach`.
