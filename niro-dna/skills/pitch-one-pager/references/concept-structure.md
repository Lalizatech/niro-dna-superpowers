<!-- Source: Lalizatech/Mwafe9 - concept-mwafe9.html (a single self-contained pitch page, 370 KB with inlined mockups). -->
# The concept page skeleton, in order

## The section order as the page renders it
<img class="hero"> + <span class="credit">Photo: Wikimedia Commons</span>
<h1>Mwafe9: deftar l-kridi dyal l-7anout, b mwaf9a dyal l-klyan</h1>
<p class="kicker">Concept dyal produit, BLANAZI, Azilal</p>
<p class="updated">Researched Nov 4, 2026, 11:25pm</p>
<p class="lede">  the whole recommendation in one sentence: build this, but do that first
<ul>  two bullets: what the edge is, what NOT to build in the MVP
<ol class="takeaways">  five numbered findings, each ending in a <a class="src"> chip
<h2>Kifach ghadi tban (mockups)</h2>  five inlined images of the product
<h2>Chkoun kaynafsek</h2>  competitors, with links
<h2>In detail</h2>
<h2>Data model</h2>
<h2>Business model (ta9dir)</h2>  estimate, said as an estimate
<h2>MVP f 2 simanat</h2>
<h2>Validation: 10 as2ila</h2>  the questions to ask before building
<h2>Risques</h2>
<h2>Roadmap</h2>
<h2>3 khatwat had simana</h2>  the next three actions, this week

Rules the page obeys: no server, no build, no external JS; fonts loaded from a CDN;
dark mode through prefers-color-scheme; every claim carries its source link.

## concept-mwafe9.html - the head: tokens, two typefaces, dark mode, .src chips
   1| <!doctype html>
   2| <html lang="ary">
   3| <head>
   4| <meta charset="utf-8">
   5| <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
   6| <title>Mwafe9: deftar l-kridi</title>
   7| <style data-sesame-base>
   8| :root{--ground:#F3F3F3;--card:#FFFFFF;--ink:#141414;--muted:#6E6C68;--rule:#DCDAD5;
   9| --serif:"William Subhead",Georgia,serif;--sans:"ABC Diatype",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--mono:"ABC Diatype Semi-Mono",ui-monospace,Menlo,monospace}
  10| @font-face{font-family:"ABC Diatype";src:url(https://www.sesame.com/fonts/diatype/ABCDiatypeVariable.woff2) format("woff2");font-weight:300 700;font-display:swap}
  11| @font-face{font-family:"William Subhead";src:url(https://www.sesame.com/fonts/william/WilliamSubheadVFRoman.woff2) format("woff2");font-weight:400 700;font-display:swap}
  12| @font-face{font-family:"ABC Diatype Semi-Mono";src:url(https://www.sesame.com/fonts/diatype/ABCDiatypeSemi-Mono-Regular.woff2) format("woff2");font-weight:400;font-display:swap}
  13| @media (prefers-color-scheme:dark){:root{--ground:#0F0F0F;--card:#1B1B1B;--ink:#F1F0EE;--muted:#9C9994;--rule:#2C2C2C;color-scheme:dark}}
  14| *{box-sizing:border-box}img{background:color-mix(in srgb,var(--ground),var(--ink) 6%)}
  15| body{margin:0;background:var(--ground);color:var(--ink);font:15px/1.5 var(--sans);padding:10px 16px 64px}
  16| .wrap{max-width:680px;margin:0 auto}
  17| .masthead{display:flex;align-items:center;justify-content:flex-end;min-height:48px;padding:10px 0}
  18| h1{font:600 clamp(28px,7vw,32px)/1.05 var(--serif);letter-spacing:-.01em;margin:28px 0 8px}
  19| h1,h2,h3,p,li{text-wrap:pretty}h2,.lede{text-wrap:balance}
  20| h2{font:400 26px/1.15 var(--serif);margin:52px 0 14px}
  21| h3{font:600 17px/1.3 var(--sans);margin:0 0 5px}
  22| .kicker{font:19px/1.4 var(--sans);color:var(--muted);margin:0 0 2px}h1+.kicker{margin-top:-2px}h2:has(+.kicker){margin-bottom:0}h2+.kicker{margin-bottom:12px}a.route{display:flex;align-items:center;gap:7px;width:fit-content;margin:0 0 22px}a.route::before{content:"";flex:none;width:16px;height:16px;opacity:.6;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23000' stroke-width='1.4' stroke-linejoin='round'%3E%3Cpath d='M1.5 3.5 5.5 2l5 1.5 4-1.5v10.5l-4 1.5-5-1.5-4 1.5z'/%3E%3Cpath d='M5.5 2v10.5M10.5 3.5V14'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23000' stroke-width='1.4' stroke-linejoin='round'%3E%3Cpath d='M1.5 3.5 5.5 2l5 1.5 4-1.5v10.5l-4 1.5-5-1.5-4 1.5z'/%3E%3Cpath d='M5.5 2v   /* … line truncated, see source */
  23| .updated{font:14px/1.4 var(--sans);color:var(--muted);margin:6px 0 14px}
  24| .lede{font:400 clamp(18px,4.4vw,21px)/1.3 var(--sans);margin:22px 0 26px}.lede:has(+ul){margin-bottom:8px}.lede:not(.lede~.lede){padding-top:16px}.lede+ul{font-size:16px}.lede+ul li::marker{color:color-mix(in srgb,var(--ink) 50%,transparent)}
  25| html{scroll-behavior:smooth}
  26| p{margin:0 0 10px}
  27| a{color:inherit;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:2px;text-decoration-color:color-mix(in srgb,currentColor 30%,transparent);transition:text-decoration-color .15s}a:hover{text-decoration-color:currentColor}
  28| .src{font:11px/1 var(--mono);padding:2px 6px;border:1px solid var(--muted);border-radius:999px;white-space:nowrap;text-decoration:none;margin-left:4px;transition:background-color .15s,color .15s,border-color .15s}@media (hover:hover) and (pointer:fine){.src:hover{background:var(--ink);border-color:var(--ink);color:var(--ground)}}
  29| .card{background:var(--card);border-radius:20px;padding:14px 16px 18px;margin:10px 0;display:grid;gap:4px}.card+.card{margin-top:16px}.card>ul{margin-top:8px}.card h3{font-size:18px;margin-bottom:0}.card h3+.fact{margin-bottom:8px}
  30| .card.top{padding-top:0;overflow:hidden}
