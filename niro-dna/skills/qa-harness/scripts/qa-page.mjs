// qa-page.mjs — the screenshot harness, as a template you copy into a project.
//
// Adapted from Lalizatech/niro-portfolio-v2 tools/qa.mjs (Issam Kilani's own file).
// Difference: the page under test is described by CONFIG instead of being hard-coded,
// and it exits non-zero when the error budget is broken, so it can gate a delivery.
//
//   node qa-page.mjs http://localhost:8789/ ./qa
//
// Needs Node 18+ and Playwright with Chromium:  npm i -D playwright && npx playwright install chromium

import { chromium } from 'playwright';
import fs from 'node:fs';

const CONFIG = {
  url: process.argv[2] || 'http://localhost:8789/',
  out: process.argv[3] || './qa',
  viewports: [
    ['desktop', { width: 1440, height: 900 }, false],
    ['mobile', { width: 390, height: 844 }, true],
  ],
  scrollSteps: 40,        // hard stop on the scroll loop
  settleMs: 1600,         // wait after each scroll before the shot
  // Optional: run your own interactions here, one screenshot each.
  // async interact(page, shot) { await page.click('.run'); await shot('after-click'); },
};

fs.mkdirSync(CONFIG.out, { recursive: true });
const browser = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
let failed = false;

for (const [name, viewport, isMobile] of CONFIG.viewports) {
  const ctx = await browser.newContext({
    viewport, isMobile, hasTouch: isMobile, deviceScaleFactor: isMobile ? 2 : 1,
  });
  const page = await ctx.newPage();
  const errs = [];
  let bytes = 0;

  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(`${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => errs.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => errs.push(`failed: ${r.url()}`));
  page.on('response', async (r) => {
    if (r.status() >= 400) errs.push(`http ${r.status()} ${r.url()}`);
    try { bytes += (await r.body()).length; } catch {}
  });

  const shot = (tag) => page.screenshot({ path: `${CONFIG.out}/${name}-${tag}.png` });
  await page.goto(CONFIG.url, { waitUntil: 'load' });
  await page.waitForTimeout(CONFIG.settleMs);
  await shot('00');
  const initialBytes = bytes;

  const dims = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
  }));
  if (dims.scrollWidth > dims.clientWidth) errs.push(`overflow: scrollWidth ${dims.scrollWidth} > clientWidth ${dims.clientWidth}`);

  let i = 1;
  for (let y = viewport.height * 0.8; y < dims.height && i <= CONFIG.scrollSteps; y += viewport.height * 0.8) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(CONFIG.settleMs);
    await shot(String(i++).padStart(2, '0'));
  }

  if (CONFIG.interact) await CONFIG.interact(page, shot);

  console.log(`${name}: ${i} screenshots, ${Math.round(initialBytes / 1024)} KB initial, ${Math.round(bytes / 1024)} KB total, ${errs.length} errors`);
  for (const e of errs) console.log(`  ${e}`);
  if (errs.length) failed = true;
  await ctx.close();
}

await browser.close();
if (failed) { console.error('FAIL: the error budget is zero.'); process.exit(1); }
console.log('OK: zero errors, screenshots written to', CONFIG.out);
