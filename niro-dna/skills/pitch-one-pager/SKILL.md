---
name: pitch-one-pager
description: "Write a product or client pitch as one self-contained HTML page that opens with the recommendation, backs every claim with a source link and ends with three actions for this week. Use when pitching a concept, a redesign, a new product idea or a devis, before anything is built."
license: See LICENSE (all rights reserved, Issam Kilani)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Pitch One-Pager

Page wa7da HTML, bla build, bla server, bla JS mn barra. Katft7 3la l-wasiya, machi 3la l-moqaddima.

## L-tartib (ma tbeddelch)

1. **Hero** — tsawira kbira + `<span class="credit">` b l-masdar.
2. **`<h1>`** — smiyat l-produit + l-farq f nfs l-jomla:
   "Mwafe9: deftar l-kridi dyal l-7anout, b mwaf9a dyal l-klyan".
3. **`<p class="kicker">`** — Concept dyal produit, BLANAZI, Azilal. (chkoun, fin, chno howa)
4. **`<p class="updated">`** — Researched Nov 4, 2026, 11:25pm. L-ta2rikh kaybni l-thiqa.
5. **`<p class="lede">`** — **l-wasiya kamla f jomla wa7da**, m3a l-chart:
   "Bni X 3la code dyal Y, walakin dir 10 entretiens 9bel: A w B deja kay3tiw had l-khidma."
   Hadi hiya l-akthar 7aja li kay9raha l-client. Ila ma ktebtihach, l-page kamla ma 3ndhach ra2i.
6. **2 bullets** — l-farq dyalek (chno ma 3ndch l-mnafis) + chno ma tdirch f l-MVP.
7. **5 takeaways** — `<ol class="takeaways">`, kol wa7ed: `<b>` ra2i2s + dalil + `<a class="src">`
   l l-masdar. Ra9m 3la l-yasar b counter, machi b `<li>` default.
8. **Kifach ghadi tban (mockups)** — 5 tsawer mDakhlin (base64) dyal l-produit.
9. **Chkoun kaynafsek** — l-mnafis b liens, w l-fra9 f jomla.
10. **In detail** — l-fonctionnalités, kol wa7ed f `<details class="more">` bach l-page tb9a 9sira.
11. **Data model** — l-tables w l-relations (bach l-client ychouf l-khedma).
12. **Business model (ta9dir)** — l-flous, w "ta9dir" mktouba b s7.
13. **MVP f X simanat** — chno kaydkhol, chno kayb9a l ba3d.
14. **Validation: 10 as2ila** — l-as2ila li ghadi tsawel 9bel ma tbni.
15. **Risques** — 3la 9ad ma kayn, machi lista farigha.
16. **Roadmap** — mora l-MVP.
17. **3 khatwat had simana** — 3 actions b l-asm, had l-simana.

## L-qawa3id

- **Kol ra2i b masdar.** `<a class="src" href="...">` chip sghir 7da l-jomla. Lien l l-wazir, l
  l-bank, l l-CNDP, l l-Play Store. Bla lien, l-jomla katweli ra2i dyal chi 7ed.
- **L-flous w l-9anon b ra9m w b ta2rikh.** "0,23 DH l message mn 1 oktobr 2026",
  "déclaration 3and CNDP 9bel l-lancement", "agrément mn Bank Al-Maghrib".
- **Darija f l-kteba, English/Français f l-termes.** "RLS", "MVP", "wa.me", "ledger" ma
  kayt9albouch. L-chare7 b Darija.
- **L-ta9dir kayt9al b s7.** "ta9dir", "ghir mithal", "incha Allah" f l-blassa dyal l-raqm li
  ma 3ndkch.
- **Fonts mn CDN, kolchi akhor dakhli.** Wa7ed l-fichier, `prefers-color-scheme: dark`,
  tokens f `:root`.
- **L-mockups mDakhlin.** Ma tdirch liens l Figma f pitch: l-client kayft7 3la telephone w
  khass ychouf l-produit f nfs l-page.

## Deploy

Static. Vercel wla Cloudflare Pages. Lien l l-client, machi zip. L-client kayft7, kay9ra
l-lede, w kayjaweb.

## Verification

- [ ] L-lede kaygoul l-wasiya f jomla wa7da, m3a l-chart (dir hadchi, walakin 3mel hadchi 9bel).
- [ ] Kol takeaway 3ndo `<a class="src">` kayft7 3la masdar 7a9i9i.
- [ ] L-mockups kaybanou f l-page (machi liens l Figma), w l-page katft7 offline.
- [ ] L-3adad w l-flous 3ndhom ta2rikh wla "ta9dir"; ma kayn 7ta ra9m msawb.
- [ ] F telephone: l-page kat9ra bla zoom, w l-lede kayban 9bel l-scroll.

## References

- `references/concept-structure.md` — l-skeleton kaml + l-head (tokens, fonts, dark mode)
- `references/evidence-chips.md` — l-lede, l-takeaways, l-`.src` chip

Source: `Lalizatech/Mwafe9` — `concept-mwafe9.html` (page wa7da, 370 KB b l-mockups).
