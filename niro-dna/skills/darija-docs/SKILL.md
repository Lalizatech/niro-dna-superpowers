---
name: darija-docs
description: "Write the README, deploy guide and handover in Darija so the client or the next developer can act on it, with the technical words left in English. Use when documenting a project a Moroccan client or a junior will run, or when a README is written in a language its owner does not read."
license: See LICENSE (all rights reserved, Issam Kilani)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Darija Docs

L-doc li ma kay9rahach l-mol = doc ma kaynch. W l-Darija hiya l-lougha li kay9ra biha.

## L-qawa3id

1. **Titre + jomla wa7da.** `# Mwafe9 — deftar l-kridi dyal l-7anout`. W t7t mnha b l-français
   b jomla wa7da l li ma kay9rach Darija (l-client l-rasmi, l-archive).
2. **"Chno kayn" 9bel "kifach".** Lista dyal li daz, kol wa7ed b `<b>` w l-fonctionnalité kamla
   f jomla. L-mol kaybda mn hna, machi mn l-installation.
3. **Steps b numeros, kol step 3amla 7aja wa7da.** `## 1. 7ett l-projet f GitHub`,
   `## 2. Import f Vercel`. Commandes f code blocks, w chare7 barra.
4. **Termes techniques b English.** repo, build, deploy, commit, env, RLS, migration, cache.
   Ma t9ellebch 3lihom b l-3arbiya: 7ta 7ed ma kay9elleb 3la "المستودع".
5. **L-warning kayb9a f blasto.** "L-QR l-9dam ma kaybanouch f jdid", "s-sout kaykhdem ghir
   b l-internet", "khass juriste + CNDP 9bel l-lancement". Ma tkhbbich l-limite: l-mol ghadi
   ykchfha f l-lancement, w ghadi yb9a 3lik.
6. **"Mazal / À faire" f l-lekher, kol 7aja b sbbha.** Chno ma tdar, w 3lach, w chno kayt7taj
   bach ytdar. Hadi hiya l-lista li kay9raha l-mol mora shhar.
7. **Kifach tkhddmo bla cloud.** `npm install`, `cp .env.example .env.local`, `npm run dev`,
   w ila kayn `dev/start-local.sh` goul bih. L-demo bla compte = thiqa.
8. **Kifach t7ett live.** Supabase (SQL Editor → colli migration → Run), Vercel (import + env
   vars), domaine, w `Redeploy` mora tbdil `NEXT_PUBLIC_SITE_URL` (bla redeploy, sitemap w
   canonical kayb9aw b l-adresse l-9dima).
9. **`GUIDE-*.md` b l-smiya wad7a.** `GUIDE-DEPLOY-DARIJA.md`, `README.md`, `AGENTS.md`.
   L-mol kay3ref chno kayn f l-repo mn l-smiyat.
10. **Screenshots f l-doc mli t9der.** "7ell site f telephone dyalek w chouf l-3arbiya,
    l-français w l-anglais b 3inik" — l-step dyal l-verification khass ykoun f l-doc, machi f rassk.

## Ma tdirch

- Ma tdirch doc b l-français ghir 3la 7sab l-client: l-mol kaykhdem b Darija, w l-doc li ma
  kay9rahach ma kat3awdch t9ra.
- Ma tdirch traduction dyal jomla English b l-3arbiya l-fos7a: hadchi Darija, machi khatba.
- Ma tdirch README kaygoul "coming soon" bla ma ygoul chno ba9i w chkoun khass ydir.

## Verification

- [ ] Kol step fih amr wa7ed; l-commandes f code blocks, w l-chare7 barra.
- [ ] "Chno kayn" 9bel "kifach", w "Mazal / À faire" f l-lekher b sbb kol 7aja.
- [ ] L-warnings ba9yin f blastohom (l-9anon, l-flotes, l-limites).
- [ ] 7ed ma 3ndo l-code 9der ytbe3 l-guide w y7ett l-site live bla ma ysowel.

## References

- `references/doc-voice.md` — `GUIDE-DEPLOY-DARIJA.md` (steps) + `Mwafe9/README.md` (titre)

Source: `Lalizatech/lalizatech` (`GUIDE-DEPLOY-DARIJA.md`), `Lalizatech/Mwafe9` (`README.md`).
