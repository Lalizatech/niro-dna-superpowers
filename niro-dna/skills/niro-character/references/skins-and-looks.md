<!-- Source: Lalizatech/niro-portfolio-v2 - skins.js and app.js, main branch. -->
# Outfits (skins) and expressions (looks)

## skins.js:1-27 - drawing helpers every skin reuses (rr, line, lin, txt, clothes, dome, glassesRound)
   1| /* NIRO's wardrobe: one outfit per project, drawn in canvas (no images).
   2|    Each draw(c, R, t, o) runs in NIRO's body space: origin = body centre, R = body radius.
   3|    o = { body: Path2D of the body, fx, fy: face offset, ey: eye line, look } */
   4| (() => {
   5| 'use strict';
   6| const INK = '#2a0a0b';
   7| const TAU = Math.PI * 2;
   8| function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
   9| function line(c, R, w, col) { c.lineWidth = R * w; c.strokeStyle = col || INK; c.lineCap = 'round'; c.lineJoin = 'round'; }
  10| function lin(c, x0, y0, x1, y1, stops) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
  11| function txt(c, s, x, y, size, col, weight) { c.fillStyle = col; c.font = `${weight || 800} ${size}px ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); }
  12| // clothes that sit on the lower body: clip to the body shape
  13| function clothes(c, o, fn) { c.save(); c.clip(o.body); fn(); c.restore(); }
  14| // a simple dome hat (helmet, cap) sitting on the head
  15| function dome(c, R, cx, cy, rx, ry, fill) { c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, Math.PI, TAU); c.closePath(); c.fillStyle = fill; c.fill(); line(c, R, 0.035); c.stroke(); }
  16| function glassesRound(c, R, o, col) {
  17|   const y = o.ey, xl = o.fx - R * 0.27, xr = o.fx + R * 0.27, r = R * 0.17;
  18|   line(c, R, 0.05, col);
  19|   c.beginPath(); c.arc(xl, y, r, 0, TAU); c.moveTo(xr + r, y); c.arc(xr, y, r, 0, TAU); c.stroke();
  20|   c.beginPath(); c.moveTo(xl + r, y - R * 0.02); c.quadraticCurveTo(o.fx, y - R * 0.08, xr - r, y - R * 0.02); c.stroke();
  21|   c.beginPath(); c.moveTo(xl - r, y - R * 0.02); c.lineTo(-R * 0.97, y - R * 0.08); c.moveTo(xr + r, y - R * 0.02); c.lineTo(R * 0.97, y - R * 0.08); c.stroke();
  22|   c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(xl, y, r * 0.92, 0, TAU); c.arc(xr, y, r * 0.92, 0, TAU); c.fill();
  23|   c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = R * 0.02; c.beginPath(); c.arc(xl, y, r * 0.65, -2.4, -1.7); c.moveTo(xr + Math.cos(-2.4) * r * 0.65, y + Math.sin(-2.4) * r * 0.65); c.arc(xr, y, r * 0.65, -2.4, -1.7); c.stroke();
  24| }
  25| 
  26| const SKINS = {
  27|   // Kannach: accountant glasses + calculator

## skins.js:28-39 - one skin, drawn in body space: origin = body centre, R = body radius
  28|   kannach: { name: { en: 'Accountant glasses', fr: 'Lunettes de comptable', dar: 'Ndader dyal comptable', ar: 'نظارات المحاسبة' }, look: 'smug',
  29|     draw(c, R, t, o) {
  30|       glassesRound(c, R, o, '#c8902e');
  31|       c.save(); c.translate(R * 0.74, R * 0.5); c.rotate(0.28 + Math.sin(t * 2) * 0.04);
  32|       rr(c, -R * 0.24, -R * 0.32, R * 0.48, R * 0.64, R * 0.08); c.fillStyle = lin(c, 0, -R * 0.3, 0, R * 0.3, [[0, '#1bb486'], [1, '#0b6b50']]); c.fill(); line(c, R, 0.03); c.stroke();
  33|       rr(c, -R * 0.18, -R * 0.26, R * 0.36, R * 0.15, R * 0.03); c.fillStyle = '#d9fbe6'; c.fill();
  34|       txt(c, '1250 DH', 0, -R * 0.185, R * 0.075, '#0b4d3a', 800);
  35|       c.fillStyle = '#f4f1e8';
  36|       for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(-R * 0.12 + i * R * 0.12, -R * 0.02 + j * R * 0.1, R * 0.036, 0, TAU); c.fill(); }
  37|       c.restore();
  38|     } },
  39|   // TitanAgent: robot antenna, bolts, a WhatsApp-green 24/7 bubble

## app.js:32 - one expression per spoken line, keyed by the line id
  32| const LOOK = { wake: 'surprised', intro: 'happy', idle: 'skeptic', work: 'smug', words: 'wink', reel: 'starry', journey: 'happy', stack: 'skeptic', how: 'smug', contact: 'wink', outro: 'happy', poke1: 'surprised', poke2: 'dizzy', poke3: 'shy', lang: 'happy', stats: 'skeptic', about: 'wink', back: 'surprised' };

## app.js:150-161 - wearSkin(): swap outfit with a poke reaction, no reload
 150| function wearSkin(id) {
 151|   if (!SKINS[id]) id = null;
 152|   if (id === W.cur) return false;
 153|   W.prev = W.cur; W.cur = id; W.t0 = performance.now();
 154|   N.poke = Math.max(N.poke, 0.7); N.vs -= 40;
 155|   return true;
 156| }
 157| let pointer = { x: 0, y: 0, t: -1e9 };
 158| addEventListener('pointermove', e => { pointer = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
 159| addEventListener('pointerdown', e => { pointer = { x: e.clientX, y: e.clientY, t: performance.now() }; }, { passive: true });
 160| 
 161| function setLook(l, ms) { N.look = l; N.lookUntil = performance.now() + ms; }
