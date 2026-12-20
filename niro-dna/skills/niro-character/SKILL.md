---
name: niro-character
description: "Draw a hand-drawn mascot in canvas with no image assets: a wobbling body built from 36 radial points, squash and stretch, expressions and outfits as tables, a seat per section, poke reactions and reduced-motion respect. Use when a page needs a character that guides the visitor, when someone says mascot, blob, avatar or \"like NIRO\", or when a site needs motion that is drawn rather than recorded."
license: See LICENSE (all rights reserved, Issam Kilani)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Niro Character

Character kaytresem b l-code f canvas. Bla tsawer, bla SVG, bla sprite, bla GSAP.

## Fo9ach

Page portfolio, landing, wla demo l client fiha character kayhdar w kayt7arrek m3a l-scroll.

## L-qawa3id

1. **Canvas wa7ed, 320×320, DPR-scaled.** `<canvas>` fixed m3a `transform-origin:0 0`,
   `pointer-events:none` 3la l-canvas w l-clicks kaymchiw l hit test b l-yed.
   `cv.width = cv.height = Math.round(CS * DPR)`.
2. **L-jism b l-riyadiyat, machi b tsawira.** 36 point 3la da2ira, kol wa7ed radius =
   `R * (1 + 0.028·sin(3a+1.5t) + 0.02·sin(5a−2.1t) + 0.014·sin(2a+0.8t) + talk·0.018·sin(4a+9t))`,
   w mn ba3d `quadraticCurveTo` bin l-nuqat → shape 3dwiya bla sh3ur b l-angles.
3. **Squash & stretch b 3 champs.** `N.sq` (landing), `N.poke` (touch), `N.mouth` (talking) →
   `scale(1 + sq·0.09 + poke·0.12 + talk·0.02, 1 − sq·0.09 − poke·0.1 − talk·0.015)`.
   Ma tsawbch animation dyal kol 7aja b wa7edha: bdl l-champs w l-frame kaydir l-ba9i.
4. **State wa7ed `N`** fih: `x,y,s,vx,vy,vs` (position + spring), `look,lookUntil` (expression),
   `blink,nextBlink`, `mouth`, `poke`, `tilt`, `sq`, `shadow`, `seat`.
5. **Expressions b table, machi b `if`.** `const LOOK = { wake:'surprised', intro:'happy',
   idle:'skeptic', ... }` keyed b nfs id dyal l-jomla li katnTq. `setLook(l, ms)` kaydir
   `lookUntil = now + ms`, w l-frame kayrje3 l `'neutral'` mli ysali.
6. **Outfits (skins) f fichier wa7ed.** Kol skin `draw(c, R, t, o)` katkhdem f body space
   (origin = markaz l-jism, R = radius), katsta3mel nfs helpers (`rr`, `line`, `lin`, `txt`,
   `clothes` bach t-clip 3la l-jism, `dome` l l-qobbe3, `glassesRound`).
   `wearSkin(id)` kaybdel l-outfit b reaction (`N.poke = max(N.poke, 0.7); N.vs -= 40`).
7. **Seats.** Kol section 3ndha `[data-seat="work"]` etc. `pickSeat()` kaykhtar l-seat li 9riba
   l l-viewport, `onSeatChange(seat)` kay7rek l-character b spring, machi b `left/top` tween.
8. **Idle.** `armIdle()` kaybda timer; ila l-user ma dar walo, character kaygoul jomla dyal idle
   (fiha blague 3la rasso: "Mazal hna? 7ta ana. Aslan ana sakn hna.").
9. **Poke.** Hit test: `Math.hypot(x-N.x, y-N.y) < N.s*0.52`. 3 pokes = 3 jojmal mokhtalifin
   (`poke1/2/3`), mn ba3d kayrje3 l-idle.
10. **Reduce motion.** `matchMedia('(prefers-reduced-motion: reduce)').matches` → 7iyyed
    l-motion (spring, wobble, drift), khelli l-fades. Ma t9owwech 3la l-preference.
11. **Mli ma kaynch sound**, character ba9i kayhdar: l-kalmat kaybanou w kaytt7arkou b timer.
    L-character ma kayt3elle9ch 3la l-audio.

## Ma tdirch

- Ma tsta3melch Lottie, Rive, sprite sheet, wla character f `<img>`: kol 7aja katban 3la l-chacha
  khass tkoun f l-code, 7it l-outfits kaytbedlou w kaytzadou b sohoula.
- Ma t7ettch l-character f `position:fixed` bla seats: ghadi yghatti l-content f mobile.
- Ma tzidch expression jdida b `if` f `drawNiro`; zidha f `LOOK` + `setLook`.

## Verification

Ma t9oulch "safi" 7ta:

- [ ] 0 console errors f l-browser, w l-canvas kaytresem (machi farigh).
- [ ] Screenshot dyal l-hero + screenshot mora scroll: l-character kayban, w kayt7arrek m3a l-scroll.
- [ ] Poke: 3 clicks 3la l-jism kaybdlou 3 jojmal, w l-character kayrje3 l-idle.
- [ ] `prefers-reduced-motion: reduce` m3attla f l-test: l-motion kayt7iyyed, l-content kayb9a.
- [ ] 390px: l-character ma kayghattich l-content w ma kaykhrjch mn l-ecran.

## References

- `references/canvas-body.md` — `bodyPath()`, `drawNiro()`, l-state `N`, l-canvas box
- `references/skins-and-looks.md` — helpers dyal l-skins, skin kamla, `LOOK`, `wearSkin()`
- `references/motion-and-seats.md` — `pickSeat()`, `onSeatChange()`, `poke()`, `armIdle()`

Source: `Lalizatech/niro-portfolio-v2` — `app.js`, `skins.js`.
