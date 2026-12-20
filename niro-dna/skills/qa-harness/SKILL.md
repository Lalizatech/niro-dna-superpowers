---
name: qa-harness
description: "Prove a page works before saying it works: Playwright at desktop and phone viewports, a zero-error budget, bytes counted, overflow checked, screenshots in reading order. Use when delivering any page, after any change to one, or when someone asks whether a build is ready."
license: See LICENSE (all rights reserved, Issam Kilani)
compatibility: "Needs Node 18+ and Playwright with Chromium installed. Screenshots are written to disk."
allowed-tools: Bash(npx playwright:*) Bash(node:*)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Screenshot QA Harness

Ma tgoulch "khddam" 7ta l-harness ydouz: 0 errors, screenshots mrattbin, w l-bytes m7soubin.

## L-qawa3id

1. **Joj viewports dima.** `1440×900` desktop w `390×844` mobile (`isMobile:true,
   hasTouch:true, deviceScaleFactor:2`). Page li dazt f desktop w t7elt f mobile = page ma daztch.
2. **Audio f l-test.** `chromium.launch({args:['--autoplay-policy=no-user-gesture-required']})`.
   Bla had l-flag, kol test dyal page fiha voice kayt7el 3la l-unlock.
3. **Errs mn 4 blayes.** `console` (error **w** warning), `pageerror`, `requestfailed`,
   w `response.status() >= 400`. L-budget: **0**. Ma tdirch `catch` 3la l-errors bach ydouz.
4. **L-bytes m7soubin.** `p.on('response', async r => bytes += (await r.body()).length)`.
   Kay3tik "initial KB" (9bel l-interaction) w "total KB" (mora kolchi). Had l-ra9m howa li
   kaydkhol f l-report, machi "sghir".
5. **Scroll loop b screenshots mrattbin.** `for (let y = vp.height*0.8; y < H; y += vp.height*0.8)`
   → screenshot `${name}-${String(i++).padStart(2,'0')}.png`. L-ism kaykhelli l-tartib
   yb9a m3rouf mora l-run.
6. **Overflow check.** `document.documentElement.scrollWidth` vs `clientWidth` — 9bel w **men
   ba3d** tbdil l-lougha. L-RTL w l-copy t-twal kayzido overflow bla ma t7ess.
7. **Interactions mktoubin, machi "jereb" b l-yed.** Click 3la card → screenshot dyal l-fiche,
   `Escape` → screenshot, menu, switch dyal lougha, poke 3la l-character. Kol wa7ed 3ndo
   screenshot f l-dossier.
8. **Component wa7ed = harness wa7ed.** `qa_skins.mjs` kaydir nfs l-7aja 3la l-wardrobe ghir:
   click `#next` 4 merrat, w kay9ra l-text mora kol click (`carName`, `carSkin`, l-jomla).
   Kayt7a99 b l-`console.log`, machi b l-3in ghir.
9. **Python mli l-projet machi Node.** `dlil/tools/shots.py` kaydir nfs l-7aja 3la `390×844`.
   L-harness khass ykhdem m3a l-stack dyal l-projet, machi l-3aks.
10. **L-screenshots kayt7etto f l-livraison.** L-mol kaychouf 6 screenshots, machi 6 jojmal.
    Ila chi 7aja ma banatch, goulha: "mobile ma tchaafa9ch" 7sen mn "kolchi mzyan".

## Ma tdirch

- Ma tdirch `waitForTimeout` kbir bach "ytsawb": 1600ms f kol scroll kaykfi, 8 seconds kaykhed l-wa9t.
- Ma tdirch test wa7ed kaydir kolchi: mli yt7el, ma kat3refch fin.
- Ma tdirch screenshot bla ma tchoufha. L-harness kayjme3, w nta li kat9ra l-tsawer.

## Verification

- [ ] `errs` khawi f desktop w f mobile: 0 console errors, 0 failed requests, 0 HTTP >= 400.
- [ ] Screenshots mrattbin (`00`, `01`, ...) w nta chftihom b 3inik.
- [ ] `scrollWidth === clientWidth` 9bel w mora tbdil l-lougha.
- [ ] L-bytes mktoubin f l-report (initial w total), machi "sghir".

## References

- `references/playwright-harness.md` — `tools/qa.mjs` kaml, `qa_skins.mjs`, `dlil/tools/shots.py`

Source: `Lalizatech/niro-portfolio-v2` (`tools/qa.mjs`, `tools/qa_skins.mjs`),
`Lalizatech/dlil` (`tools/shots.py`).
