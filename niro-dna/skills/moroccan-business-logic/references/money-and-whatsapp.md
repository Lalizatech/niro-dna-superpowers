<!-- Source: Lalizatech/Mwafe9 - README.md. -->
# Money in centimes, ryal on screen, WhatsApp by link

## README.md:11-15 - ryal vs dirham, stored in centimes, wa.me instead of a paid API, RLS and an append-only ledger
  11| - **Ryal**: 1 DH = 20 ryal (5 DH = 100 ryal). F Parametres (wla bouton DH/ryal f l-keypad) kaykhtar b ach ykteb w ychouf. L-flous dima mkhzouna b centimes (1 ryal = 5 centimes), ya3ni l-beddel ma kayakol walo. Totals, s-ster, keypad, plafond, WhatsApp (b ryal + l-9ima b DH), CSV (2 colonnes: DH w ryal), w page dyal l-klyan (b l-3omla dyal l-7anout, w l-klyan y9der ybeddel).
  12| - **Page dyal l-klyan** `/c#<token>`: smiya l-oula, 7sab, akhir khlass, tarikh, w bouton **Mwafe9** / **Machi s7i7** 3la kol kridi jdid. Token 128-bit f l-fragment (ma kaywselch l-logs), f la base ghir sha256 dyalou. Lien kayt9der ytbeddel wla ytfa.
  13| - **WhatsApp** b liens wa.me (b la flous): message dyal kridi, khlass, tfkira, lien.
  14| - **Offline**: kolchi kaytsajjel f IndexedDB w kaytsifet mnin yrje3 l-internet, merra wa7da (ids men telephone, inserts idempotents).
  15| - **Backend Supabase** (`supabase/migrations/`): RLS 3la kol table b `shop_id`, ledger append-only (ma kaytms7 walo, ma kaytbeddel walo), solde m7soub (ma kaytkhzench), audit log, rate limit 3la page dyal l-klyan.
