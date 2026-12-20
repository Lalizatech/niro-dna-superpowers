---
name: moroccan-business-logic
description: "The money, document and messaging details Moroccan clients actually check: centimes storage, dirham and ryal, montant en lettres, Arabic shaping in PDFs, wa.me instead of a paid API, cash on delivery and +212 validation. Use for invoicing, shop credit, e-commerce, or any app built for a Moroccan business."
license: See LICENSE (all rights reserved, Issam Kilani)
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Moroccan Business Logic

L-client ma kaychoufch l-code. Kaychouf l-flous, l-facture, w l-message f WhatsApp.

## L-flous

1. **Khzzen b centimes, integer.** 1 DH = 100 centimes. `12.50 DH` → `1250`. Ma tkhzzench
   `float`: `0.1 + 0.2` f facture = client 3ndo 7a9 yt9ad.
2. **Ryal f l-3ard ghir.** 1 DH = 20 ryal, ya3ni 1 ryal = 5 centimes. L-beddel kaydir ghir
   f l-affichage (`1 ryal = 5 centimes`), l-base katb9a b centimes. `5 DH = 100 ryal`.
3. **L-3omla f kol blassa.** Totals, l-extrait, l-keypad, l-plafond, WhatsApp, CSV (joj colonnes:
   DH w ryal), w page dyal l-client b l-3omla dyal l-7anout.
4. **Montant en lettres, b l-français classique.** `vingt et un`, `soixante et onze`,
   `quatre-vingts` (b s f l-lekher), `deux cents` / `deux cent mille`, `mille` invariable.
   `shared/amountInWords.js` — `integerToFrench(n)` m3a `RangeError` 3la > 999 999 999 999.

## L-wata2iq

5. **L-3arbiya f l-PDF kat7taj shaping.** `shared/arabicShaping.js` 9bel ma t7ett l-text f l-PDF:
   l-7orouf kayt9albou w kaytkesserou bla biha. Ma t7awelch t9adha mn ba3d.
6. **L-facture: numéro, ICE, TVA, ta2rikh.** Ma t7ettch `TVA 20%` hardcoded: ila l-client machi
   assujetti, l-facture katb9a ghalta.
7. **Numéro marocain.** `+212 6...` / `+212 7...`. Validation b regex 3la l-prefix, machi
   `type="tel"` w safi.
8. **COD howa l-primaire, CMI placeholder.** Cash on delivery 3ndo l-akthariya; CMI (card) kayb9a
   `placeholder` 7ta ykoun 3nd l-client contrat m3a l-bank. Ma tdirch "online payment" ka2enno
   khddam.
9. **CNDP 9bel l-lancement.** Page confidentialité + déclaration. Ila l-app katjme3 ta2rikh
   téléphone wla smiyat, hadchi ma kayt3awedch 3lih.

## WhatsApp

10. **`wa.me` f l-MVP, 0 DH.** Message m3a l-ma3loumat: kridi, khlass, tfkira, lien. Kayft7
    l-app dyal l-user, w l-message kayban b l-3arbiya/Darija kif ma ktebtih.
11. **Cloud API ghir mli l-client ykhelles.** Utility message ~`$0.0230` mn 1 oktobr 2026,
    w l-plan khass ykoun Pro. Ma t7ettch Cloud API f l-MVP "bach ykoun automatique": kayweli
    flous kol chhar 3la 7anout sghir.
12. **L-lien dyal l-client b token.** `/c#<token>`: 128-bit f l-fragment (ma kaywselch l l-logs
    dyal l-server), f la base ghir `sha256`. Bouton **Mwafe9** / **Machi s7i7**.

## Ma tdirch

- Ma t7ettch `Intl.NumberFormat('fr-MA')` w t7seb 3lih f l-7sab: l-format dyal l-3ard ghir.
- Ma tdirch "flous f float w nqad f l-lekher": l-lekher kayji b 3 dyal centimes 3la 1000 facture.
- Ma tdirch WhatsApp b API khalsa 9bel ma t7seb m3a l-client.

## Verification

- [ ] Ma kayn 7ta `float` f l-7sab dyal l-flous: kolchi centimes (integers).
- [ ] 1 DH = 20 ryal w 1 ryal = 5 centimes: bdel l-3omla w l-totals kayb9aw s7a7.
- [ ] `integerToFrench()` 3la 1, 21, 71, 80, 200, 1000, 1000000: kayt9ra b7al l-facture.
- [ ] WhatsApp b `wa.me` f l-MVP; l-Cloud API ghir ila l-client khelles.
- [ ] Numéro `+212 6/7` kaydaz l-validation, w l-facture fiha ICE w TVA mn l-data.

## References

- `references/amount-in-words.md` — `shared/amountInWords.js` (l-qawa3id dyal l-français)
- `references/money-and-whatsapp.md` — ryal/DH, centimes, wa.me, RLS, ledger

Source: `Lalizatech/Warcha` (`shared/`), `Lalizatech/Mwafe9` (`README.md`, `shared/`).
