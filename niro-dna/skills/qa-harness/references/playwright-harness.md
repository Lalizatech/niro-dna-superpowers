<!-- Sources: niro-portfolio-v2 tools/qa.mjs and tools/qa_skins.mjs; dlil tools/shots.py. -->
# The screenshot harness: two viewports, zero-error budget, bytes counted

## tools/qa.mjs - full harness
   1| import { chromium } from '/home/sprite/aria/node_modules/playwright/index.mjs';
   2| const base = process.argv[2] || 'http://localhost:8789/';
   3| const out = process.argv[3] || '/home/sprite/niro-portfolio-v2/qa';
   4| import fs from 'fs'; fs.mkdirSync(out, { recursive: true });
   5| const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
   6| for (const [name, vp, mobile] of [['desktop', { width: 1440, height: 900 }, false], ['mobile', { width: 390, height: 844 }, true]]) {
   7|   const ctx = await b.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 2 : 1 });
   8|   const p = await ctx.newPage();
   9|   const errs = []; let bytes = 0; const audio = [];
  10|   p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  11|   p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  12|   p.on('response', async r => { try { const buf = await r.body(); bytes += buf.length; if (r.url().includes('/voice/')) audio.push([r.url().split('/voice/')[1], r.status(), buf.length]); } catch {} });
  13|   p.on('requestfailed', r => errs.push('failed: ' + r.url()));
  14|   await p.goto(base, { waitUntil: 'load' });
  15|   await p.waitForTimeout(3200);
  16|   await p.screenshot({ path: `${out}/${name}-0-gate.png` });
  17|   const initial = bytes;
  18|   await p.click('.run[data-lang="dar"]');
  19|   await p.waitForTimeout(900);
  20|   await p.screenshot({ path: `${out}/${name}-1-born.png` });
  21|   await p.waitForTimeout(6500);
  22|   await p.screenshot({ path: `${out}/${name}-2-hero.png` });
  23|   const info = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, H: document.documentElement.scrollHeight, intro: document.querySelector('.seat-perch .say').textContent }));
  24|   console.log(name, JSON.stringify(info));
  25|   const H = info.H; let i = 3;
  26|   for (let y = vp.height * 0.8; y < H; y += vp.height * 0.8) {
  27|     await p.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), y);
  28|     await p.waitForTimeout(1600);
  29|     await p.screenshot({ path: `${out}/${name}-${String(i++).padStart(2, '0')}.png` });
  30|     if (i > 40) break;
  31|   }
  32|   // open a project
  33|   await p.evaluate(() => document.getElementById('work').scrollIntoView());
  34|   await p.waitForTimeout(800);
  35|   await p.evaluate(() => document.querySelector('.car-item[tabindex="0"]').click());
  36|   await p.waitForTimeout(700);
  37|   await p.screenshot({ path: `${out}/${name}-sheet.png` });
  38|   await p.keyboard.press('Escape');
  39|   await p.click('#menuBtn'); await p.waitForTimeout(600);
  40|   await p.screenshot({ path: `${out}/${name}-menu.png` });
  41|   await p.click('[data-setlang="fr"]'); await p.waitForTimeout(300);
  42|   await p.click('#menuBtn');
  43|   const sw2 = await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  44|   console.log(name, 'scrollW after', sw2, 'initial KB', Math.round(initial / 1024), 'total KB', Math.round(bytes / 1024));
  45|   console.log(name, 'audio', JSON.stringify(audio));
  46|   console.log(name, 'errors', JSON.stringify(errs));
  47|   await ctx.close();
  48| }
  49| await b.close();
  50| 
  51| 

## tools/qa_skins.mjs:1-22 - the same harness pointed at one component, with a poke and a clip shot
   1| import { chromium } from '/home/sprite/mwafe9/node_modules/playwright/index.mjs';
   2| import fs from 'fs';
   3| const base = process.argv[2] || 'http://localhost:8811/';
   4| const out = process.argv[3] || '/home/sprite/niro-skins-work/qa';
   5| fs.mkdirSync(out, { recursive: true });
   6| const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
   7| for (const [name, vp, mobile] of [['desktop', { width: 1440, height: 900 }, false], ['mobile', { width: 390, height: 844 }, true]]) {
   8|   const ctx = await b.newContext({ viewport: vp, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 2 });
   9|   const p = await ctx.newPage();
  10|   const errs = [], audio = [];
  11|   p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
  12|   p.on('pageerror', e => errs.push('pageerror: ' + e.stack));
  13|   p.on('response', r => { if (r.url().includes('/voice/')) audio.push([r.url().split('/voice/')[1], r.status()]); if (r.status() >= 400) errs.push('http ' + r.status() + ' ' + r.url()); });
  14|   p.on('requestfailed', r => errs.push('failed: ' + r.url()));
  15|   await p.goto(base, { waitUntil: 'load' });
  16|   await p.waitForTimeout(2500);
  17|   await p.click('.run[data-lang="' + (process.env.LANG_RUN || 'dar') + '"]');
  18|   await p.waitForTimeout(7000);
  19|   // poke still works in the hero
  20|   const pk = await p.evaluate(() => { const c = document.getElementById('niro').getBoundingClientRect(); return [c.left + c.width / 2, c.top + c.height / 2 - 4]; });
  21|   await p.mouse.click(pk[0], pk[1]); await p.waitForTimeout(400);
  22|   const bub = await p.evaluate(() => document.getElementById('bubble').className + ' | ' + document.getElementById('bubble').textContent);

## dlil tools/shots.py:1-35 - the Python version, fixed at 390x844
   1| import sys, json
   2| from playwright.sync_api import sync_playwright
   3| BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8787/'
   4| OUT = sys.argv[2] if len(sys.argv) > 2 else '/home/sprite/dlil/screenshots'
   5| import os; os.makedirs(OUT, exist_ok=True)
   6| errs = []
   7| with sync_playwright() as p:
   8|     b = p.chromium.launch()
   9|     ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='fr-FR', permissions=['geolocation'], geolocation={'latitude': 34.00676, 'longitude': -6.82318})
  10|     pg = ctx.new_page()
  11|     pg.on('console', lambda m: m.type == 'error' and errs.append(m.text))
  12|     pg.on('pageerror', lambda e: errs.append(str(e)))
  13|     def go(h, name, wait=700, full=False):
  14|         pg.evaluate(f"location.hash='{h}'"); pg.wait_for_timeout(wait); pg.screenshot(path=f'{OUT}/{name}.png', full_page=full)
  15|     pg.goto(BASE); pg.wait_for_timeout(2500)
  16|     pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(2000)
  17|     pg.click('[data-lang=fr]'); pg.wait_for_timeout(300)
  18|     pg.screenshot(path=f'{OUT}/01_accueil_fr.png')
  19|     go('#/map', '02_carte_demo')
  20|     # demo unlock p1 via marker
  21|     pg.click('g.marker[data-p=p1] .pin', force=True); pg.wait_for_timeout(900)
  22|     pg.screenshot(path=f'{OUT}/03_etape1_recit.png')
  23|     # play audio briefly
  24|     pg.click('#play'); pg.wait_for_timeout(1500)
  25|     # wrong answer then right answer
  26|     btns = pg.query_selector_all('.qopt')
  27|     data = json.loads(pg.evaluate("JSON.stringify([...document.querySelectorAll('.qopt')].map(b=>b.dataset.a))"))
  28|     wrong = [i for i, a in enumerate(data) if a != '0'][0]
  29|     btns[wrong].click(); pg.wait_for_timeout(400)
  30|     pg.query_selector('.qopt[data-a=\"0\"]').click(); pg.wait_for_timeout(500)
  31|     pg.evaluate("document.querySelector('.qopt').scrollIntoView({block:'center'})"); pg.wait_for_timeout(200)
  32|     pg.screenshot(path=f'{OUT}/04_quiz.png')
  33|     # photo hunt with a generated image
  34|     pg.set_input_files('#photo', '/home/sprite/dlil/public/img/bab.jpg'); pg.wait_for_timeout(1500)
  35|     pg.screenshot(path=f'{OUT}/05_tampon.png')
