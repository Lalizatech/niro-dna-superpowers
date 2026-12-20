<!-- Source: Lalizatech/Mwafe9 - README.md and package.json. -->
# The house stack: Vite + React + Supabase + Vercel, with the same folders every time

## README.md:1-40 - what the project is, in Darija then French, then the feature list
   1| # Mwafe9 — deftar l-kridi dyal l-7anout
   2| 
   3| MVP dyal Mwafe9 (BLANAZI SARL AU): moul l-7anout kaysajjel l-kridi w l-khlass f 2 taps, w l-klyan kaychouf 7sabou w kaywafe9 3la kol kridi jdid men lien / QR, bla app w bla login.
   4| 
   5| *FR : MVP de Mwafe9. Le commerçant note crédits et paiements en 2 taps ; le client voit son solde et valide chaque nouveau crédit via un lien / QR, sans application ni compte.*
   6| 
   7| ## Chno kayn / Ce qui est fait
   8| 
   9| - **App dyal moul l-7anout** (PWA, offline-first, Darija / العربية / Français): lista dyal l-klyan b recherche, total l-kridi, "Kbar kridi", "Fat 30 yom", "Machi s7i7"; kridi / khlass b keypad kbir w chips dyal s-sel3a dyalo; solde de départ mn l-karnet; annuler (s-ster kaybe9a mktoub b khatt); plafond; PIN 4 ar9am; export CSV.
  10| - **S-sel3a dyalo** (Parametres → Beddel s-sel3a, wla "+ Zid sel3a" f écran dyal kridi): kayzid s-sel3a b l-kteba wla b s-sout (🎤, Darija/العربية wla Français, Web Speech API dyal Chrome; bzaf f merra: "zit w sukkar" / "zit, sukkar"). Kaybeddel s-smiya, kayms7 (soft delete, l-kridi l-9dim ma kaytbeddelch), kayrtteb (↑↓) wla "li katbi3 bzaf louwla". Offline w sync b7al l-ba9i, table `products` b RL   /* … line truncated, see source */
  11| - **Ryal**: 1 DH = 20 ryal (5 DH = 100 ryal). F Parametres (wla bouton DH/ryal f l-keypad) kaykhtar b ach ykteb w ychouf. L-flous dima mkhzouna b centimes (1 ryal = 5 centimes), ya3ni l-beddel ma kayakol walo. Totals, s-ster, keypad, plafond, WhatsApp (b ryal + l-9ima b DH), CSV (2 colonnes: DH w ryal), w page dyal l-klyan (b l-3omla dyal l-7anout, w l-klyan y9der ybeddel).
  12| - **Page dyal l-klyan** `/c#<token>`: smiya l-oula, 7sab, akhir khlass, tarikh, w bouton **Mwafe9** / **Machi s7i7** 3la kol kridi jdid. Token 128-bit f l-fragment (ma kaywselch l-logs), f la base ghir sha256 dyalou. Lien kayt9der ytbeddel wla ytfa.
  13| - **WhatsApp** b liens wa.me (b la flous): message dyal kridi, khlass, tfkira, lien.
  14| - **Offline**: kolchi kaytsajjel f IndexedDB w kaytsifet mnin yrje3 l-internet, merra wa7da (ids men telephone, inserts idempotents).
  15| - **Backend Supabase** (`supabase/migrations/`): RLS 3la kol table b `shop_id`, ledger append-only (ma kaytms7 walo, ma kaytbeddel walo), solde m7soub (ma kaytkhzench), audit log, rate limit 3la page dyal l-klyan.
  16| 
  17| ## Kannach
  18| 
  19| Ma tbeddel walo f Kannach. Mwafe9 projet bou7do. Kaykhddem b nfs l-stack (Vite + React + Supabase + Vercel) w kay9der ytsta3mel **nfs l-projet Supabase** dyal Kannach: smiyat dyal les tables mkhtalfin (`shops`, `customers`, `entries`...), w l-compte (auth.users) howa howa. Ghedda l-7anout t9der ttla3 l Kannach b nfs l-compte (`shops.kannach_company_id` m-wjjed).
  20| 
  21| ## Tkhddmo f l-PC / Lancer en local
  22| 
  23| ```bash
  24| npm install
  25| cp .env.example .env.local     # 3mmer VITE_SUPABASE_URL w VITE_SUPABASE_ANON_KEY
  26| npm run dev                    # http://localhost:5173
  27| ```
  28| 
  29| Bla Supabase (demo f had l-VM): `dev/start-local.sh` kaytl3 Postgres + Supabase Auth + PostgREST + l-app 3la `http://127.0.0.1:55400` (`--tunnel` kay3ti lien public mo2a99at).
  30| 
  31| ## Tests
  32| 
  33| ```bash
  34| npm run test:unit   # 16 tests: 7sab, "fat 30 yom", flous, ryal, s-sel3a, numeros, traductions
  35| npm run test:db     # 17 tests: RLS, append-only, s-sel3a, ryal, page l-klyan, QR, rate limit (stack local)
  36| npm run build && npm run test:e2e   # 12 tests Playwright 3la écran 360px (s-sout mfaké f les tests)
  37| ```
  38| 
  39| ## Deploy / Mise en ligne
  40| 

## package.json - scripts: unit, db, e2e are three separate commands
   1| {
   2|   "name": "mwafe9",
   3|   "private": true,
   4|   "version": "0.1.0",
   5|   "description": "Mwafe9 — deftar l-kridi dyal l-7anout, b mwaf9a dyal l-klyan (BLANAZI)",
   6|   "type": "module",
   7|   "scripts": {
   8|     "dev": "vite",
   9|     "build": "vite build",
  10|     "preview": "vite preview",
  11|     "lint": "eslint .",
  12|     "test:unit": "node --test tests/unit/*.test.js",
  13|     "test:db": "node scripts/db-reset.mjs && node --test --test-concurrency=1 tests/db/*.test.js",
  14|     "test:e2e": "node --test --test-concurrency=1 tests/e2e/*.test.js",
  15|     "test": "npm run test:unit && npm run test:db",
  16|     "seed:demo": "node scripts/seed-demo.mjs",
  17|     "serve": "node scripts/serve.mjs"
  18|   },
  19|   "dependencies": {
  20|     "@supabase/auth-js": "^2.119.0",
  21|     "@supabase/postgrest-js": "^2.119.0",
  22|     "qrcode-generator": "^2.0.4",
  23|     "react": "^19.2.0",
  24|     "react-dom": "^19.2.0"
  25|   },
  26|   "devDependencies": {
  27|     "@eslint/js": "^9.39.1",
  28|     "@vitejs/plugin-react": "^5.1.1",
  29|     "eslint": "^9.39.1",
  30|     "eslint-plugin-react-hooks": "^7.0.1",
  31|     "fake-indexeddb": "^6.0.0",
  32|     "globals": "^16.5.0",
  33|     "pg": "^8.23.1",
  34|     "playwright": "1.64.0",
  35|     "vite": "^7.2.4",
  36|     "vite-plugin-pwa": "^1.2.0"
  37|   },
  38|   "engines": {
  39|     "node": ">=20"
  40|   }
