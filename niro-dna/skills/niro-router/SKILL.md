---
name: niro-router
description: Pick which skill in this pack fits the situation and load it. Use when someone asks what the pack can do, which skill applies, or starts a task without naming one.
license: See LICENSE (all rights reserved, Issam Kilani)
disable-model-invocation: true
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Niro Router

Nta kat9elleb f l-pack. L-khedma: 3ref l-maw9if, w 3ayet l skill wa7ed (wla joj).

## L-maw9if → l-skill

| L-maw9if | L-skill |
| --- | --- |
| "Bghit character kayhdar f page", mascot, blob, "b7al NIRO" | `niro-character` |
| "Bghit s-sout", narration, voice-over, klip m3a l-kalmat | `voice-sync` |
| Lougha jdida, Darija, RTL, traduction, "l-page kat9ra ghir b l-français" | `darija-i18n` |
| Portfolio, "l-khedma dyali", cards dyal projects, status dyal projet | `portfolio-content` |
| Pitch, concept, devis, "n9elleb l client", mockup l client | `pitch-one-pager` |
| Couleurs, typo, tokens, rebrand, contrast, dark mode | `design-tokens` |
| Projet jdid, MVP, Supabase, RLS, migrations, "bda l-app" | `house-stack` |
| AI agent kaydir actions, approval, "3ndo l-7a9 ydir hadchi?" | `approve-before-act` |
| "Wach khddam?", screenshots, tests dyal page, mobile | `qa-harness` |
| Flous, facture, ryal, montant en lettres, COD, WhatsApp | `moroccan-business-logic` |
| README, guide dyal deploy, handover l client | `darija-docs` |
| Projet jdid men ziro (page + design + deploy) | `pitch-one-pager` → `design-tokens` → `qa-harness` |
| Page fiha character + voice + 4 loughat | `niro-character` + `voice-sync` + `darija-i18n` |

## L-qawa3id

1. **Skill wa7ed l l-maw9if.** Ila 7tajiti joj, goul l-tartib (l-oula 9bel).
2. **L-skill kat3tik l-qawa3id w l-maraji3.** L-code l-7a9i9i f l-repo dyal l-client, machi f l-pack.
3. **L-verification f l-lekher dyal kol skill.** Ma tgoulch "salat" 9bel ma t3adi l-lista.
4. **Ila l-maw9if machi f l-lista**, khdem b l-mabda dyal l-pack: 7aja wa7da, b dalil, b verification, w b Darija ila l-mol kay9ra b Darija.
5. **`niro-reviewer`** (agent) kaydouz 3la l-deliverable 9bel ma tsiftih l l-client.

## Ma kaynch f l-pack

- WordPress / WooCommerce: ma kayn ta code dyalhom f l-org, w ma tsawbch skill bla masdar.
- Backend dyal AI (prompt engineering 3am): hadchi machi DNA dyal had l-pack.

## References

Ma 3ndo references. L-ma3lomat fih bo7do.
