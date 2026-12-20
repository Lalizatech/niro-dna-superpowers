---
name: design-tokens
description: "Keep one token file that drives CSS, Tailwind and a live style guide, and fail the build with a standard-library script when a colour pair breaks WCAG contrast. Use when a UI build starts, after a rebrand, or when colours, type, radius, shadow or motion values are being chosen."
license: See LICENSE (all rights reserved, Issam Kilani)
compatibility: "The contrast gate is Python 3, standard library only. The Tailwind route needs Tailwind v4."
allowed-tools: Bash(python3:*)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Design Tokens

Tokens f fichier wa7ed. Kol 7aja katsre9 mno: CSS, Tailwind, l-styleguide. W script kayqfel
l-build ila l-contrast t7el.

## L-qawa3id

1. **`design/tokens.json` howa l-masdar.** Groups: `color`, `pairs`, `color-dark`, `font`,
   `radius`, `shadow`, `motion`. Smiyat semantic (`bg`, `surface`, `text`, `text-muted`,
   `accent`, `on-accent`, `danger`...), machi `blue-500`.
2. **`pairs` f nfs l-fichier.** `[["text","bg"],["text-muted","surface"],["on-accent","accent"],
   ["border-input","bg","ui"]]`. Had l-lista hiya li kayqraha l-gate; bla biha, l-gate ma
   kat3refch 3la chno tcheck.
3. **`contrast.py` kayqfel l-build.** `python3 design/contrast.py design/tokens.json` →
   exit 1 ila chi pair ma dazch AA. Thresholds: normal 4.5 / AAA 7, large 3 / 4.5, UI 3.
   Kaykhdem b stdlib ghir, bla dépendance.
4. **Tailwind v4: `@theme`.** Kol token kayweli utility (`--color-ink` → `text-ink`,
   `bg-paper`). Ma t7ettch couleurs f `tailwind.config` w f CSS f nfs l-waqt: ghadi ykhtlefou.
5. **Bla build: `:root`.** Page statique: `:root{--ink:#121212;--red:#e1352a;--w-1120px;
   --ease:cubic-bezier(.22,1,.36,1)}` w `var(--...)` f kol blassa. Nfs l-smiyat.
6. **Style guide live, machi fichier Word.** Route `/styleguide` kat3red l-components b7aqi9i
   (buttons, fields, badges) m3a l-tokens. Mli tbeddel token, l-page katbdel bo7dha.
7. **Dark mode b set kamla, machi inversion.** `color-dark` f nfs l-fichier, kol pair
   m3awda fih. Ila ma 3ndkch set, ma tdirch dark mode.
8. **Rebrand = bdel l-values, khelli l-smiyat.** `_note` f l-fichier kaygoul hadchi b s7:
   l-accent dyal l-original kayb9a "role", machi value mnsoukha.
9. **Motion tokens.** `--duration-fast/base/slow/hero`, `--ease-out-soft`,
   `--ease-in-out-soft`. L-animations kayt3awdou 3lihom, machi `0.3s ease` f 40 blassa.
10. **Mli tzid couleur, zidha f `pairs`.** Couleur bla pair = couleur li ghadi t7el contrast
    w ma 7ed ghadi y3ref.

## Ma tdirch

- Ma tkhzzench palette f tsawira wla f Figma bo7dha: l-code howa l-masdar.
- Ma tsta3melch `opacity` bach t7ell contrast: kaybdel l-print w l-screens.
- Ma tdirch `!important` bach t9owwe9 chi token: bdel l-token.

## Verification

- [ ] `python3 scripts/contrast.py design/tokens.json` kayrje3 0 (exit code), kol pair daz AA.
- [ ] Ma kayn 7ta couleur f l-code machi f tokens: `grep` 3la `#` f l-CSS/TSX kaytle3 ghir l-tokens.
- [ ] L-style guide kat3red l-components b7aqi9i, machi tsawer.
- [ ] Rebrand: bdel l-values, khelli l-names, w l-gate daz mn jdid.

## References

- `references/tokens-json.md` — `aria-v2/design/tokens.json` kaml (colors, pairs, dark, fonts)
- `references/contrast-gate.md` — `contrast.py`: maths WCAG, thresholds, exit code
- `references/token-wiring.md` — Tailwind `@theme`, `:root` dyal NIRO, doctrine dyal BLANI

Source: `Lalizatech/aria-v2` (`design/`), `Lalizatech/dar-zellige` (`src/styles.css`),
`Lalizatech/niro-portfolio-v2` (`style.css`), `Lalizatech/BLANI-Brand` (`docs/`).
