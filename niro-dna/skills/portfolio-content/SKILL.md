---
name: portfolio-content
description: "Model a portfolio's projects as data with four languages, honest status labels, real screenshots and an icon fallback, so the page never shows a 404 or a claim that is not true. Use when building or editing a portfolio, a case-study grid, a \"my work\" section, or when a project needs a status or a screenshot."
license: See LICENSE (all rights reserved, Issam Kilani)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Portfolio Content Model

L-projects data, machi HTML mktoub b l-yed. 3lach: 3ndek 16 projet × 4 loughat × 3 champs.

## L-qawa3id

1. **Wa7ed l-entry, kolchi fiha.**
   `{ id, tag, status, shots:[], logo?, stack:[], name, pitch:{en,fr,dar,ar}, desc:{en,fr,dar,ar}, link? }`.
   Ma t7ettch l-copy f l-HTML: `data-t` l l-UI, `projects.js` l l-projects.
2. **`status` mn 4 values ghir:** `live`, `mvp`, `progress`, `early`. L-labels m3a l-loughat f
   `strings.js` (`st_live`, `st_mvp`, `st_progress`, `st_early`).
3. **L-status khass ykoun s7i7.** Ila machi live, goul "in progress". L-visitor li kay9ra
   "live" w kayklik 3la lien khawi, kayfqed l-thiqa f l-page kamla. `work_p` katgoul b l-3adad:
   "{live} are live, {rest} more are cooking".
4. **`stack` array dyal strings, machi jomla.** Kayt3red b7al chips; kayt9ra b l-3in, w kayt7ssab
   (ch7al mn projet fih Supabase).
5. **`shots` = `img/shots/<id>.webp`.** Ila ma kaynch tsawira: `logo: '<id>'` wla l-fallback
   `icoHTML(p)` — initial f gradient mn `ICON[id]` (`['#16a37a','#0b6b50','K']`). 3omro ma
   t7ett `<img>` bla fallback: 404 f portfolio kayban 3la l-client.
6. **`ORDER` = l-ordre dyal l-3ard, machi l-ordre f l-fichier.** Projects li machi f `ORDER`
   kaymchiw f l-lekher (`filter(p => !ORDER.includes(p.id))`). Kaykhellik tzid projet jdid bla
   ma t9elleb l-array.
7. **`desc` 3-4 jojmal, fihom 7aja t9der tt7a99eq.** "139 tests unitaires w 64 tests browser
   dazou", "live f kannach.ma". Marketing bla ra9m = 7aja ma kayqrahach 7ed.
8. **L-3adad kayt7seb.** `const live = ALL.filter(p => p.status === 'live').length`, machi
   `12` mktouba. Mli tbeddel status, l-jomla katbdel bo7dha.
9. **Pitch ≠ desc.** `pitch` jomla wa7da l l-carousel (li kayt9ra l-character). `desc` l l-fiche
   li katt7ell. Ma tkhlletch l-carousel y9ra l-paragraph kaml.
10. **Sources w credits f l-repo.** Mli katsta3mel tsawira wla ma3lomat mn barra: `SOURCES.md`
    wla `img_credits.json` (b7al `dlil`), m3a l-licence w l-lien. Credit f footer bo7do machi kafi.
11. **Ma tdirch 3adad wla client bla ma ykoun.** L-"non-fabrication" mktouba f
    `BLANI-Brand/docs/HANDOVER_AND_DESIGN_SYSTEM.md`: mli ma kaynch l-ra9m, `[TO PROVIDE]` wla
    "coming soon", machi ra9m msawb.

## Ma tdirch

- Ma tzidch projet b tsawira placeholder mn internet: katban b7al chi 7aja msawba.
- Ma t7ettch `link` l chi 7aja machi live. `status: 'mvp'` + bla lien 7sen mn lien mayet.
- Ma tdirch "6 projects" hardcoded f l-hero.

## Verification

- [ ] Kol projet 3ndo `status` mn l-4, w l-lien kayft7 (wla ma kaynch lien ila machi live).
- [ ] Kol `shots` kayn f `img/shots/`, w ila ma kaynch: l-fallback icon kayban, machi 404.
- [ ] L-3adad f l-hero w f `work_p` kayt7seb mn l-data; bdel status w chouf wach kaytbeddel.
- [ ] L-pitch w l-desc f 4 loughat, machi 3awd nfs l-jomla.

## References

- `references/project-schema.md` — `projects.js` kaml (entry wa7da), `ORDER`, `ICON`, `LOOK`
- `references/honest-status.md` — l-labels, siyaset non-fabrication, `SOURCES.md` dyal `dlil`

Source: `Lalizatech/niro-portfolio-v2` — `projects.js`, `app.js`, `strings.js`.
