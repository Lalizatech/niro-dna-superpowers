---
name: darija-i18n
description: "Ship Darija, French, English and Arabic from one flat key table, with Darija in Latin letters on screen and Arabic script to the voice, and real RTL for Arabic. Use for any Moroccan site or app that must speak more than French, when adding a language, translating copy, or fixing right-to-left layout."
license: See LICENSE (all rights reserved, Issam Kilani)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Darija Multilingual

4 loughat: `en`, `fr`, `dar` (Darija b l-latin), `ar` (l-3arbiya). Kol wa7da 3ndha nfs l-keys.

## L-qawa3id

1. **Table wa7da flat.** `window.T = { en:{...}, fr:{...}, dar:{...}, ar:{...} }`. Ma tdirch
   nesting: l-keys flat kayt9ab9ou b `data-t="key"` bla mapping.
2. **Kol key f 4 loughat.** Ila nsiti wa7da, `tr(k)` kat3tik `T.en[k]` b7al fallback — walakin
   had l-fallback kaykhbi l-na9es. Rje3 3la l-fichier b script w chouf l-keys li na9sin.
3. **`data-t` f l-HTML.** `<h2 data-t="work_h"></h2>`. `applyLang()` kaydir
   `$$('[data-t]').forEach(el => el.textContent = tr(el.dataset.t))`.
4. **Dynamic copy kat3awed tresem.** Lists, cards, carousel info, counters: `applyLang()` khass
   y3ayet l `buildCards()`, `buildQuotes()`, `carInfo(true)`... machi ghir l-`data-t`.
5. **Placeholders f l-copy machi f l-code.** `work_p: "{live} are live, {rest} more are
   cooking."` w `tr('work_p').replace('{live}', live).replace('{rest}', rest)`. L-3adad
   kayt7seb mn l-data, machi mktoub f l-jomla.
6. **`<html lang>` b s7.** Darija = `ary`, l-3arbiya = `ar`. `document.documentElement.dir =
   lang === 'ar' ? 'rtl' : 'ltr'` — Darija b l-latin katb9a LTR.
7. **L-choix kayb9a.** `localStorage.getItem('niro-lang')`, default mn `navigator.language`
   (`fr*` → fr, ila la → en). Ma t7ettch default `ar` l chi 7ed ma talbo.
8. **Aria w titles fihom l-lougha.** `setAttribute('aria-label', tr('mute'))`, `title`, `alt`.
   L-accessibility katb9a f l-lougha li khtar l-visitor.
9. **Darija mktouba b l-yed.** Ma tdirch traduction automatique: l-Darija katkhrj m3awja w
   kayban l-visitor bli machi dyalo. Ktebha, 3awd 3liha m3a l-user, w 7ett l-fun fiha
   ("men ba3d" machi "ba3d dhalik").
10. **RTL 7a9i9i.** `html[dir='rtl'] body { font-family: 'IBM Plex Sans Arabic', ... }`,
    l-display font katbdel l wa7ed 3arabi, `letter-spacing: 0` (l-3arbiya ma kate7tajch tracking),
    l-icons kayt9albou, l-arrows dyal l-carousel kaytbedlou.
11. **L-tests b 3inik.** 7ell l-site b 3 loughat w chouf: l-labels, l-buttons, l-carousel,
    l-empty states. Screenshots f `qa-harness`.

## L-haja li katfrc

`say` b l-latin w `tts` b l-3arbiya (chouf `voice-sync`). L-visitor kay9ra b Darija, l-voice
katgoul b l-3arbiya li katkhdem m3a l-TTS. Had l-fasl howa li kaykhelli l-voice matbanch robot.

## Ma tdirch

- Ma t7ettch l-copy f l-code dakh l-components: mli tzid lougha, ghadi t9elleb 3la 50 fichier.
- Ma tdirch `dir="rtl"` l Darija b l-latin: l-punctuation w l-mixed words kayt9albou bla fayda.
- Ma t7ettch lougha f `localStorage` bla ma t7ell biha `<html lang>`: Google w l-screen readers
  kayb9aw 3la l-qdima.

## Verification

- [ ] 4 loughat, nfs l-keys: script kay9aren `Object.keys` dyal kol lougha w kaytle3 l-na9es.
- [ ] Kol switch dyal lougha: l-UI, l-cards, l-carousel w l-aria-labels kaybdlou.
- [ ] `<html lang>` s7i7 (`ary` l Darija, `ar` l l-3arbiya), w `dir="rtl"` ghir l `ar`.
- [ ] Screenshot f `ar`: l-layout ma kaytkessrech, l-icons ma kayt9albouch 3la 7sab.
- [ ] Reload: l-lougha li khtar l-visitor katb9a.

## References

- `references/strings-layout.md` — `strings.js` + `applyLang()` / `setLang()`
- `references/darija-script.md` — `say` vs `tts`, l-Darija b joj scripts
- `references/rtl.md` — `html[dir=rtl]` f `dar-zellige`, `src/i18n/index.tsx`

Source: `Lalizatech/niro-portfolio-v2` (`strings.js`, `app.js`), `Lalizatech/dar-zellige`.
