<!-- Sources: Lalizatech/lalizatech GUIDE-DEPLOY-DARIJA.md; Lalizatech/Mwafe9 README.md. -->
# Writing the handover doc in Darija

## GUIDE-DEPLOY-DARIJA.md:1-45 - numbered steps, commands in code blocks, one sentence per action
   1| # Guide: kifach t7ett site LalizaTech live
   2| 
   3| Had l-guide kaywerrik khtwa b khtwa kifach t7ett site f GitHub w Vercel, kifach t7ell l-bi3 f Gumroad, kifach tsjjel site f Google, w chno tdir f SEO mn b3d. Site wajed: `npm run build` kaydouz bla 7ta erreur, w fih sitemap, robots.txt, llms.txt w schema JSON-LD.
   4| 
   5| ## 0. 9bel ma tbda
   6| 
   7| - 3ndek dossier `lalizatech-site` (code) w les zip dyal tsawer. 7ell zip dyal tsawer w 7ett dossier `img` f `public/`, bach yweli `public/img/p/...` w `public/img/brand/...`.
   8| - Dir compte f [GitHub](https://github.com) w f [Vercel](https://vercel.com) (dkhol l Vercel b compte GitHub, ashal).
   9| - Ila bghiti tjerreb f PC dyalek: `npm install` mn b3d `npm run dev`, w 7ell `http://localhost:3000`.
  10| 
  11| ## 1. 7ett l-projet f GitHub
  12| 
  13| 1. F GitHub, wrek 3la **New repository**, smmih `lalizatech-site`, khllih **Private**, w ma tzid 7ta fichier (la README la .gitignore).
  14| 2. F terminal, dkhol l dossier dyal l-projet w kteb:
  15| 
  16| ```bash
  17| cd lalizatech-site
  18| git init
  19| git add .
  20| git commit -m "LalizaTech store"
  21| git branch -M main
  22| git remote add origin https://github.com/SMIYA-DYALEK/lalizatech-site.git
  23| git push -u origin main
  24| ```
  25| 
  26| Bddel `SMIYA-DYALEK` b username dyalek f GitHub. Fichier `.gitignore` kayn dija, w kaymn3 `node_modules` w `.next` ytla3o.
  27| 
  28| ## 2. Import f Vercel
  29| 
  30| 1. F Vercel, wrek 3la **Add New > Project**, w khtar repo `lalizatech-site`.
  31| 2. Vercel kay3ref bli howa Next.js b rasso. Ma tbeddel walou f Build Settings.
  32| 3. 7ell **Environment Variables** w zid:
  33|    - Name: `NEXT_PUBLIC_SITE_URL`
  34|    - Value: l-adresse dyal site bla `/` f lekher. Daba ila ma 3ndekch domaine, kteb l-adresse li ghadi y3tik Vercel (b7al `https://lalizatech-site.vercel.app`). Ila nsitiha, site kayakhod l-adresse dyal Vercel b rasso.
  35| 4. Wrek 3la **Deploy**, w tsenna 1 7ta 2 d9aye9.
  36| 5. 7ell site f telephone dyalek, w chouf l-3arbia, l-françe w l-anglais b 3inik.
  37| 
  38| Tari9a okhra b terminal (Vercel CLI): `npm i -g vercel`, mn b3d `vercel` f dossier dyal l-projet, w `vercel --prod` bach yt7ett live.
  39| 
  40| Kol merra tdir `git push`, Vercel kay3awed y7ett site b rasso.
  41| 
  42| ## 3. Zid domaine (mn b3d)
  43| 
  44| 1. Chri domaine (b7al `lalizatech.com`) mn ay registrar.
  45| 2. F Vercel: **Project > Settings > Domains**, kteb domaine w wrek **Add**. Vercel kaygoul lik chno t7ett f DNS dyal registrar (A record wla CNAME). 7ettha kif katban.

## Mwafe9 README.md:1-8 - title, one-line what-it-is in Darija, French line under it
   1| # Mwafe9 — deftar l-kridi dyal l-7anout
   2| 
   3| MVP dyal Mwafe9 (BLANAZI SARL AU): moul l-7anout kaysajjel l-kridi w l-khlass f 2 taps, w l-klyan kaychouf 7sabou w kaywafe9 3la kol kridi jdid men lien / QR, bla app w bla login.
   4| 
   5| *FR : MVP de Mwafe9. Le commerçant note crédits et paiements en 2 taps ; le client voit son solde et valide chaque nouveau crédit via un lien / QR, sans application ni compte.*
   6| 
   7| ## Chno kayn / Ce qui est fait
   8| 
