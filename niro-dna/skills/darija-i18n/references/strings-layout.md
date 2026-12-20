<!-- Source: Lalizatech/niro-portfolio-v2 - strings.js and app.js, main branch. -->
# One flat key table per language, applied through data attributes

## strings.js:1-24 - flat keys, three languages, no nesting
   1| // v2 interface copy in 3 languages: en, fr, dar (Darija in Latin letters).
   2| // PLACEHOLDERS the owner still fills in live in app.js -> CONFIG (photo, WhatsApp, email).
   3| window.T = {
   4|   en: {
   5|     run_in: 'Run in', press: 'Tap a language to run', skip: 'Skip intro', sound: 'Sound', on: 'On', off: 'Off',
   6|     tap_sound: 'Tap for sound', menu: 'Menu', close: 'Close',
   7|     m_home: 'Home', m_work: 'Work', m_road: 'The road', m_how: 'How I work', m_explore: 'Explore', m_contact: 'Contact',
   8|     hi: "Salam, I'm Issam.", role: 'I build apps, AI agents and websites.',
   9|     hero_p1: 'Founder of BLANAZI, a digital studio in Azilal, Morocco. I help businesses that deserve to be found online.',
  10|     hero_p2: 'Websites and e-commerce, branding, digital marketing and AI automation. Before BLANAZI: Laliza studio, and head of digital at Allo Simo Food.',
  11|     contact: 'Contact', see_work: 'See the work',
  12|     stat_built: 'Projects built', stat_live: 'Live right now', stat_langs: 'Languages', stat_years: 'Years building',
  13|     work_label: 'Built & building',
  14|     f_all: 'All', f_ai: 'AI agents', f_saas: 'Apps & SaaS', f_site: 'Sites & brands', wardrobe: "NIRO's wardrobe", wearing: "NIRO's outfit:", 
  15|     st_live: 'Live', st_mvp: 'Working MVP', st_progress: 'In progress', st_early: 'Early stage',
  16|     work_h: 'I build my own products, end to end.',
  17|     work_p: "{live} are live, {rest} more are cooking. It's the same process I'd bring to yours.",
  18|     work_p2: 'Got an idea that keeps you up at night?', talk: "Let's talk",
  19|     pill: 'Made in Azilal. Built for all of Morocco.',
  20|     m1: 'Too many good businesses in Morocco stay invisible online.',
  21|     m2: 'They deserve software that speaks their language.',
  22|     m3: 'Let me build yours.',
  23|     li_small: 'From his LinkedIn', li_quote: 'Je transforme les idées en impact digital.',
  24|     road_label: 'The road so far', stack_label: 'What I build with', how_label: 'How I work', rule: 'Rule',

## app.js:401-425 - applyLang()/setLang(): <html lang>, dir, [data-t] swap, aria-labels, re-render of dynamic copy
 401| function applyLang() {
 402|   document.documentElement.lang = lang === 'dar' ? 'ary' : lang;
 403|   document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
 404|   $$('[data-t]').forEach(el => { el.textContent = tr(el.dataset.t); });
 405|   $$('[data-setlang]').forEach(b => b.classList.toggle('on', b.dataset.setlang === lang));
 406|   const live = ALL.filter(p => p.status === 'live').length;
 407|   $('#workP').textContent = tr('work_p').replace('{live}', live).replace('{rest}', ALL.length - live);
 408|   $('#muteBtn').setAttribute('aria-label', soundOn ? tr('mute') : tr('unmute'));
 409|   cv.setAttribute('aria-label', tr('poke'));
 410|   $('#wardrobe').setAttribute('aria-label', tr('wardrobe'));
 411|   const sx = $('.sheet-x'); if (sx) sx.setAttribute('aria-label', tr('close'));
 412|   seats.forEach(s => { const id = s.dataset.seat; if (!(sp && sp.el === $('.say', s) && !sp.done)) fillSay($('.say', s), id, !!said[id]); });
 413|   $$('.mani-line').forEach(el => { el.innerHTML = wordsHTML(tr(el.dataset.m)); });
 414|   buildQuotes(); buildCards(); buildDial(); carInfo(true);
 415| }
 416| function setLang(l, announce) {
 417|   if (!V[l]) return;
 418|   lang = l; localStorage.setItem('niro-lang', l);
 419|   if (sp && !sp.done) stopSpeech();
 420|   applyLang();
 421|   if (announce) speak('lang', bubble, { bubble: true });
 422| }
 423| $$('[data-setlang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.setlang, true)));
 424| 
 425| /* ===================== SOUND TOGGLES ===================== */
