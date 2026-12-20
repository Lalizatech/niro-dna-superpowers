<!-- Source: Lalizatech/niro-portfolio-v2, app.js, main branch. -->
# Playing the clip and lighting each word as it is spoken

## app.js:36-60 - one Audio element for the whole site, iOS unlock on the first gesture
  36| let soundOn = localStorage.getItem('niro-sound') !== 'off';
  37| let started = false;
  38| const said = {};
  39| 
  40| /* ===================== AUDIO (one element, iPhone-safe) ===================== */
  41| const A = new Audio();
  42| A.preload = 'auto';
  43| const SILENCE = 'voice/silence.mp3';
  44| let unlocked = false;
  45| const tapBtn = $('#tapSound');
  46| const showTap = () => { if (soundOn && !unlocked && started) tapBtn.hidden = false; };
  47| const hideTap = () => { tapBtn.hidden = true; };
  48| const warmed = {};
  49| function warm(id) { if (!started) return; const v = V[lang] && V[lang][id]; if (!v || !v.f || warmed[v.f]) return; warmed[v.f] = 1; fetch(v.f).catch(() => {}); }
  50| 
  51| // Any first tap unlocks audio on iOS (runs before other click handlers, which may replace src).
  52| function unlockFromGesture() {
  53|   if (unlocked || !soundOn || !started) return;
  54|   if (sp && !sp.done) { resumeAudio(); return; }
  55|   try { A.src = SILENCE; const p = A.play(); if (p) p.then(() => { unlocked = true; hideTap(); }).catch(() => {}); } catch (e) {}
  56| }
  57| ['touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlockFromGesture, { capture: true, passive: true }));
  58| 
  59| /* ===================== SPEECH (voice + words in sync) ===================== */
  60| let sp = null; // current speech

## app.js:61-104 - speak(): word spans, timing table, audio mode with a timer fallback
  61| function wordsHTML(text) { return text.split(/\s+/).filter(Boolean).map(w => `<span class="w">${esc(w)}</span>`).join(' '); }
  62| function fillSay(el, id, done) {
  63|   const v = V[lang][id]; if (!v || !el) return;
  64|   el.innerHTML = wordsHTML(v.t);
  65|   if (done) $$('.w', el).forEach(w => w.classList.add('s'));
  66| }
  67| function timesFor(n, w, ms) {
  68|   if (w && w.length === n) return w;
  69|   const out = []; for (let i = 0; i < n; i++) out.push(w && w.length ? w[Math.round(i * (w.length - 1) / Math.max(1, n - 1))] : i * (ms / n));
  70|   return out;
  71| }
  72| function speak(id, el, opt = {}) {
  73|   const v = V[lang] && V[lang][id]; if (!v || !el) return;
  74|   stopSpeech(true);
  75|   fillSay(el, id, false);
  76|   const ws = $$('.w', el);
  77|   const s = sp = { id, el, ws, times: timesFor(ws.length, v.w, v.ms), ms: v.ms || ws.length * 320, t0: performance.now(), mode: 'timer', done: false, bubble: !!opt.bubble, onEnd: opt.onEnd, src: v.f };
  78|   if (opt.bubble) showBubble();
  79|   setLook(LOOK[id] || (SKINS[id.slice(3)] && SKINS[id.slice(3)].look) || 'happy', 1700);
  80|   if (soundOn && v.f) {
  81|     s.mode = 'audio';
  82|     try {
  83|       A.src = v.f; // play() is called right here, inside the tap when there is one
  84|       const p = A.play();
  85|       if (p) p.then(() => { unlocked = true; hideTap(); }).catch(() => { if (sp === s && !s.done) { s.mode = 'timer'; s.t0 = performance.now(); } showTap(); });
  86|     } catch (e) { s.mode = 'timer'; }
  87|   }
  88| }
  89| function resumeAudio() {
  90|   if (!sp || sp.done || !soundOn || !sp.src) return;
  91|   const s = sp, t = s.mode === 'audio' ? A.currentTime * 1000 : performance.now() - s.t0;
  92|   try {
  93|     if (!A.src || !A.src.endsWith(s.src)) A.src = s.src;
  94|     A.currentTime = t / 1000;
  95|     const p = A.play();
  96|     if (p) p.then(() => { unlocked = true; hideTap(); if (sp === s) s.mode = 'audio'; }).catch(() => {});
  97|   } catch (e) {}
  98| }
  99| A.addEventListener('ended', () => { if (sp && sp.mode === 'audio') finishSpeech(); });
 100| A.addEventListener('error', () => { if (sp && sp.mode === 'audio' && A.src && !A.src.endsWith(SILENCE)) { sp.mode = 'timer'; sp.t0 = performance.now(); } });
 101| function speechTime() {
 102|   if (!sp) return 0;
 103|   return sp.mode === 'audio' ? A.currentTime * 1000 : performance.now() - sp.t0;
 104| }

## app.js:105-138 - tickSpeech(): word highlight + mouth amplitude derived from the timing table
 105| function tickSpeech() {
 106|   if (!sp || sp.done) return 0;
 107|   const t = speechTime();
 108|   let last = -1;
 109|   for (let i = 0; i < sp.ws.length; i++) { if (sp.times[i] <= t + 40) { last = i; if (!sp.ws[i].classList.contains('s')) sp.ws[i].classList.add('s'); } }
 110|   if (sp.mode === 'timer' && t > sp.ms + 250) finishSpeech();
 111|   if (sp && sp.mode === 'audio' && A.paused && A.currentTime > 0 && t >= sp.ms - 80) finishSpeech();
 112|   if (!sp || sp.done) return 0;
 113|   if (sp.mode === 'audio' && A.paused) return 0.05;
 114|   const st = last >= 0 ? sp.times[last] : 0;
 115|   const dt = t - st;
 116|   return clamp(0.25 + 0.75 * Math.exp(-dt / 190) * (0.65 + 0.35 * Math.sin(t / 42)), 0, 1) * (t < sp.ms ? 1 : 0);
 117| }
 118| function finishSpeech() {
 119|   const s = sp; if (!s || s.done) return;
 120|   s.done = true; s.ws.forEach(w => w.classList.add('s'));
 121|   said[s.id] = true;
 122|   setLook(LOOK[s.id] || (SKINS[s.id.slice(3)] && SKINS[s.id.slice(3)].look) || 'happy', 1100);
 123|   if (s.bubble) setTimeout(() => { if (sp === s) hideBubble(); }, 2200);
 124|   const cb = s.onEnd; if (cb) setTimeout(cb, 250);
 125| }
 126| function stopSpeech(silent) {
 127|   const s = sp; if (!s) return;
 128|   if (!s.done) {
 129|     s.done = true;
 130|     try { A.pause(); } catch (e) {}
 131|     if (!said[s.id]) s.ws.forEach(w => w.classList.remove('s'));
 132|   }
 133|   if (s.bubble) hideBubble();
 134|   sp = null;
 135| }
 136| 
 137| /* bubble for lines without a seat (pokes, language, back) */
 138| const bubble = $('#bubble');
