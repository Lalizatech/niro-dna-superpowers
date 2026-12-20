<!-- Source: Lalizatech/niro-portfolio-v2 - projects.js, app.js, main branch. -->
# The project card model: id, tag, status, stack, four pitches, four descriptions

## projects.js:1-32 - one entry, all copy in four languages, stack as a plain array
   1| // All copy for the site, in 3 languages: en, fr, dar (Darija in Latin letters).
   2| window.PROJECTS = [
   3|   {
   4|     id: 'aria', tag: 'ai', status: 'progress', shots: ['aria.webp'],
   5|     stack: ['Next.js', 'Supabase', 'Gemini', 'Groq', 'Playwright'],
   6|     name: 'Aria',
   7|     pitch: {
   8|       en: 'A personal AI agent made for Morocco. Personal and business editions.',
   9|       fr: "Un agent IA personnel pensé pour le Maroc. Éditions perso et business.",
  10|       dar: 'AI agent dyalek, msawb l l-Maghrib. Version perso w version business.',
  11|       ar: 'وكيل ذكاء اصطناعي شخصي صُنع للمغرب. نسخة شخصية ونسخة للأعمال.'
  12|     },
  13|     desc: {
  14|       en: "Aria talks in the language you pick (Darija, French, Arabic, English and more), and actually does things: PDF invoices, VAT maths, prayer times, reminders, memory, and WhatsApp messages that wait for your approval before they go out. Gemini does the thinking, Groq steps in when Gemini is busy. At one checkpoint it passed 139 unit tests and 64 browser tests. Still in progress on its own    /* … line truncated, see source */
  15|       fr: "Aria parle la langue que vous choisissez (darija, français, arabe, anglais...) et agit vraiment : factures PDF, calcul de TVA, horaires de prière, rappels, mémoire, et messages WhatsApp qui attendent votre accord avant de partir. Gemini réfléchit, Groq prend le relais quand Gemini sature. À une étape, 139 tests unitaires et 64 tests navigateur passaient. Toujours en cours, sur sa propre   /* … line truncated, see source */
  16|       dar: "Aria kayhder b l-lougha li khtariti (Darija, Français, l-3arbiya, English...), w kaydir l-khedma b s7: factures PDF, 7sab TVA, w9at s-salat, rappels, mémoire, w messages WhatsApp ma kaytsiftouch 7ta twafe9. Gemini kayfekker, w Groq kaydkhol mnin Gemini ykoun 3amer. F wa7ed l-mar7ala, 139 test unitaire w 64 test f l-browser dazou. Mazal khddam 3lih f branche bo7do.",
  17|       ar: 'تتحدث Aria باللغة التي تختارها (الدارجة، والفرنسية، والعربية، والإنجليزية وغيرها)، وتنجز فعلاً: فواتير PDF، وحساب الضريبة على القيمة المضافة، ومواقيت الصلاة، والتذكيرات، والذاكرة، ورسائل واتساب تنتظر موافقتك قبل إرسالها. Gemini يفكر، وGroq يتدخل عندما ينشغل Gemini. في إحدى المراحل اجتازت 139 اختبار وحدة و64 اختبار متصفح. العمل مستمر في فرعها الخاص.'
  18|     }
  19|   },
  20|   {
  21|     id: 'titan', tag: 'ai', status: 'progress', shots: [], logo: 'titan',
  22|     stack: ['Node.js', 'Express', 'MongoDB', 'Baileys', 'OpenAI / Gemini / Groq'],
  23|     name: 'TitanAgent',
  24|     pitch: {
  25|       en: 'A WhatsApp AI agent that answers 24/7, qualifies leads and follows up.',
  26|       fr: 'Un agent IA WhatsApp qui répond 24h/24, qualifie les prospects et relance.',
  27|       dar: 'AI agent f WhatsApp kayjaweb 24/24, kayfrez les clients w kay3awd ytsel bihom.',
  28|       ar: 'وكيل ذكاء اصطناعي على واتساب يرد على مدار الساعة، ويؤهّل العملاء المحتملين ويعاود متابعتهم.'
  29|     },
  30|     desc: {
  31|       en: 'Most leads die in the WhatsApp inbox. TitanAgent replies instantly, asks the right questions, and follows up on day 3, 7 and 14 so nobody gets forgotten. It comes with a console, a training studio to teach it your business, and stats. Version 2 is being built now.',
  32|       fr: "La plupart des prospects meurent dans la boîte WhatsApp. TitanAgent répond tout de suite, pose les bonnes questions et relance à J+3, J+7 et J+14. Avec une console, un studio d'entraînement pour lui apprendre votre activité, et des statistiques. La v2 est en construction.",

## app.js:20-33 - display order, fallback order, per-project icon gradient, per-line expression
  20| 
  21| const ORDER = ['kannach', 'titan', 'aria', 'warcha', 'leadgen', 'mwafe9', 'allosimo', 'winradar', 'glass', 'daam', 'darkkitchen', 'triad', 'lalizatech', 'blanazi', 'blani', 'zayle'];
  22| const ALL = ORDER.map(id => window.PROJECTS.find(p => p.id === id)).filter(Boolean)
  23|   .concat(window.PROJECTS.filter(p => !ORDER.includes(p.id)));
  24| const ICON = {
  25|   kannach: ['#16a37a', '#0b6b50', 'K'], titan: ['#2b3446', '#0c111b', 'T'], aria: ['#8b7bff', '#4b33d6', 'A'],
  26|   warcha: ['#ffb53a', '#e0731a', 'W'], leadgen: ['#4f8cff', '#1f4fd6', 'L'], mwafe9: ['#ff5d7a', '#c4123c', 'M'],
  27|   allosimo: ['#ff5a4a', '#c2141c', 'AS'], winradar: ['#9b6bff', '#5b21b6', 'WR'], glass: ['#4cc3ff', '#0b7fc0', 'G'],
  28|   daam: ['#2cc7b5', '#0d7f74', 'D'], darkkitchen: ['#3a3a40', '#111114', 'DK'], triad: ['#8892a6', '#48526a', '3'],
  29|   lalizatech: ['#ff7ac0', '#d0267e', 'LT'], blanazi: ['#e1352a', '#7d0c14', 'B'], blani: ['#2a2a2a', '#000000', 'BL'],
  30|   zayle: ['#d8a446', '#8a5a12', 'Z']
  31| };
  32| const LOOK = { wake: 'surprised', intro: 'happy', idle: 'skeptic', work: 'smug', words: 'wink', reel: 'starry', journey: 'happy', stack: 'skeptic', how: 'smug', contact: 'wink', outro: 'happy', poke1: 'surprised', poke2: 'dizzy', poke3: 'shy', lang: 'happy', stats: 'skeptic', about: 'wink', back: 'surprised' };
  33| 
