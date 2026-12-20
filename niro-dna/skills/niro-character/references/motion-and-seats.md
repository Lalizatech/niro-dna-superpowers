<!-- Source: Lalizatech/niro-portfolio-v2, app.js, main branch. -->
# Seats, idle, poke: how the character stays in the layout

## app.js:286-310 - pickSeat() / onSeatChange(): the character travels to a DOM seat per section
 286| function pickSeat() {
 287|   if (menuOpen || sheetOpen) return null;
 288|   let best = null, bd = 1e9; const H = innerHeight, mid = H * 0.48;
 289|   for (const s of seats) {
 290|     const d = s.querySelector('.seat-dot').getBoundingClientRect();
 291|     if (!d.width) continue;
 292|     if (d.top < 64 || d.bottom > H - 16) continue;
 293|     const dist = Math.abs(d.top + d.height / 2 - mid);
 294|     if (dist < bd) { bd = dist; best = s; }
 295|   }
 296|   return best;
 297| }
 298| function onSeatChange(seat) {
 299|   clearTimeout(seatTimer);
 300|   if (sp && !sp.done && !sp.bubble) stopSpeech();
 301|   if (!seat || !started) return;
 302|   const id = seat.dataset.seat;
 303|   if (said[id]) return;
 304|   seatTimer = setTimeout(() => { if (N.seat === seat && !said[id]) speak(id, $('.say', seat), { onEnd: id === 'intro' ? armIdle : null }); }, 420);
 305| }
 306| // warm the next lines' audio before NIRO gets there
 307| const warmIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) warm(e.target.dataset.seat); }), { rootMargin: '0px 0px 120% 0px' });
 308| seats.forEach(s => warmIO.observe(s));
 309| 
 310| let last = performance.now();

## app.js:379-399 - poke() and armIdle(): touch reaction and the idle line timer
 379| function poke() {
 380|   if (!started) return;
 381|   N.poke = 1; pokeN = pokeN % 3 + 1;
 382|   speak('poke' + pokeN, bubble, { bubble: true });
 383| }
 384| const onNiro = (x, y) => started && N.s > 20 && Math.hypot(x - N.x, y - N.y) < N.s * 0.52;
 385| document.addEventListener('click', e => { if (onNiro(e.clientX, e.clientY) && !e.target.closest('a,button,input,select,textarea,label,.car')) poke(); });
 386| addEventListener('pointermove', e => { document.body.classList.toggle('over-niro', onNiro(e.clientX, e.clientY) && !e.target.closest('a,button')); }, { passive: true });
 387| cv.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poke(); } });
 388| 
 389| /* idle nudge in the hero */
 390| let idleTimer = 0, idleDone = false;
 391| function armIdle() {
 392|   clearTimeout(idleTimer);
 393|   if (idleDone) return;
 394|   idleTimer = setTimeout(() => {
 395|     if (scrollY < 40 && !idleDone && N.seat && N.seat.dataset.seat === 'intro' && (!sp || sp.done)) { idleDone = true; speak('idle', $('.seat-perch .say')); }
 396|   }, 9000);
 397| }
 398| 
 399| /* ===================== LANGUAGE ===================== */
