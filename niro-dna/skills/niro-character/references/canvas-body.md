<!-- Source of truth: Lalizatech/niro-portfolio-v2, main branch. Excerpts are verbatim, line numbers are from that file. -->
# The blob body, drawn in canvas (no images, no library)

## app.js:143-160 - canvas box, body diameter, character state
 143| const cv = $('#niro'), cx = cv.getContext('2d');
 144| const DPR = Math.min(2, window.devicePixelRatio || 1);
 145| const CS = 320, CH = CS / 2; // canvas box (room for hats and props around the body)
 146| cv.width = cv.height = Math.round(CS * DPR);
 147| const BODY = 172.8; // body diameter in canvas px at scale 1
 148| const N = { x: innerWidth / 2, y: innerHeight / 2, s: 0, vx: 0, vy: 0, vs: 0, look: 'neutral', lookUntil: 0, blink: 1, nextBlink: 1500, gx: 0, gy: 0, tgx: 0, tgy: 0, nextSac: 0, mouth: 0, poke: 0, tilt: 0, sq: 0, shadow: 0, mode: 'hidden', seat: null };
 149| const W = { cur: null, prev: null, t0: 0, pick: null, touched: false };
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

## app.js:163-175 - bodyPath(): 36 radial points, 4 sine harmonics, quadratic smoothing
 163| function bodyPath(R, t, talk) {
 164|   const p = new Path2D(), n = 36, pts = [];
 165|   for (let i = 0; i < n; i++) {
 166|     const a = i / n * Math.PI * 2;
 167|     const r = R * (1 + 0.028 * Math.sin(3 * a + t * 1.5) + 0.02 * Math.sin(5 * a - t * 2.1) + 0.014 * Math.sin(2 * a + t * 0.8) + talk * 0.018 * Math.sin(4 * a + t * 9));
 168|     pts.push([Math.cos(a) * r, Math.sin(a) * r]);
 169|   }
 170|   const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
 171|   let m = mid(pts[n - 1], pts[0]); p.moveTo(m[0], m[1]);
 172|   for (let i = 0; i < n; i++) { const c = pts[i], nx = mid(c, pts[(i + 1) % n]); p.quadraticCurveTo(c[0], c[1], nx[0], nx[1]); }
 173|   p.closePath();
 174|   return p;
 175| }

## app.js:181-200 - drawNiro(): shadow, squash/stretch, radial gradient skin
 181| function drawNiro(t, now) {
 182|   const c = cx; c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, CS, CS);
 183|   const R = BODY / 2, ox = CH, oy = CH - 4 + Math.sin(t * 2.1) * 2.2;
 184|   const look = now < N.lookUntil ? N.look : 'neutral';
 185|   const talk = N.mouth;
 186|   // shadow
 187|   if (N.shadow > 0.02) {
 188|     const g = c.createRadialGradient(ox, CH + R * 1.12, 0, ox, CH + R * 1.12, R * 0.75);
 189|     g.addColorStop(0, `rgba(80,10,10,${0.22 * N.shadow})`); g.addColorStop(1, 'rgba(80,10,10,0)');
 190|     c.save(); c.fillStyle = g; c.beginPath(); c.ellipse(ox, CH + R * 1.1, R * 0.7, R * 0.12, 0, 0, 7); c.fill(); c.restore();
 191|   }
 192|   const sx = 1 + N.sq * 0.09 + N.poke * 0.12 + talk * 0.02, sy = 1 - N.sq * 0.09 - N.poke * 0.1 - talk * 0.015;
 193|   c.save(); c.translate(ox, oy); c.rotate(N.tilt); c.scale(sx, sy);
 194|   const body = bodyPath(R, t, talk);
 195|   c.save(); c.clip(body);
 196|   let g = c.createRadialGradient(-R * 0.35, -R * 0.42, R * 0.05, -R * 0.08, -R * 0.08, R * 1.3);
 197|   g.addColorStop(0, '#ff9b7c'); g.addColorStop(0.34, '#f2493a'); g.addColorStop(0.72, '#c11a23'); g.addColorStop(1, '#740a13');
 198|   c.fillStyle = g; c.fillRect(-R * 1.3, -R * 1.3, R * 2.6, R * 2.6);
 199|   g = c.createRadialGradient(0, R * 1.05, 0, 0, R * 1.05, R * 0.95);
 200|   g.addColorStop(0, 'rgba(255,196,110,.62)'); g.addColorStop(1, 'rgba(255,196,110,0)');
