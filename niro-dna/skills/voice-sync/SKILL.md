---
name: voice-sync
description: "Pre-generate voice clips with word timings, then light each word on screen as it is spoken, with a silent timer fallback when audio is blocked. Use for a talking character, a narrated tour, voice-over captions, ElevenLabs work, or any page where the text and the voice must stay in step."
license: See LICENSE (all rights reserved, Issam Kilani)
compatibility: "Needs an ElevenLabs key on the machine that generates the clips; the page itself needs no key."
metadata:
  author: Issam Kilani
  version: "2.0"
  source: github.com/Lalizatech
---

# Voice Sync

L-voice katsba9, machi live TTS. L-timings kayjiw m3a l-clip, w l-page kat7seb 3lihom.

## L-qawa3id

1. **L-lines f `tools/lines.json`, machi f l-code.** Kol ligne: `{"say": "...", "tts": "..."}`.
   `say` = li kay9ra l-visitor. `tts` = li kaytgoul l-moteur (ghir ila bghiti 7aja khrba:
   smiya b l-français, Darija b l-3arbiya).
2. **ElevenLabs `/with-timestamps`, machi `/stream`.** Model `eleven_multilingual_v2`, voice id
   msawba l l-character, settings `stability 0.38 / similarity_boost 0.8 / style 0.45 /
   use_speaker_boost true`. L-key mn `~/.config`, 3omro ma kaydkhol f l-repo.
3. **Cache b hash.** `sha1(model + tts)[:10]` f `manifest.json`. Ila l-hash ma tbeddelch w l-mp3
   kayn → skip. Bla hadchi kat3awed tkhelles 3la kol build.
4. **Alignment → word starts.** `normalized_alignment.character_start_times_seconds` kayt9ra
   char b char; l-badya dyal kol kelma = l-char li 9bel mnha space. Ila 3adad l-kalmat
   mTayb9ch m3a l-`say`, distribution proportionnelle 3la tool l-kalma (fallback li khddam).
5. **Build kayjme3 `voice.js`.** `{lang: {id: {t, f, ms, w}}}` — `t` text, `f` file, `ms`
   duration, `w` word start times. Ila ma kaynch clip: `t` + `ms` estimé, `f: null`
   (l-character kay9ra b timer). Ma t7besch l-build 3la clip na9es.
6. **Audio wa7ed l l-site kaml.** `const A = new Audio(); A.preload='auto'`. Ma tsawbch
   `Audio()` jdid f kol jomla: iOS kaymne3 l-audio mn ghir gesture, w l-element li t7ell merra
   wa7da kayb9a m7ell.
7. **Unlock f l-awal gesture.** `['touchend','click','keydown'].forEach(ev =>
   document.addEventListener(ev, unlockFromGesture, {capture:true, passive:true}))` w kayplay
   `voice/silence.mp3`. Capture phase 3lach: l-handlers l-khrin kaybdlou `src`.
8. **Play mni kayn gesture.** `A.src = v.f; A.play()` f dakh l-click. Ila `play()` trefda →
   `mode='timer'` w l-page katkemel. Ma tdirch `await` 9bel ma tbda.
9. **Highlight b `tickSpeech()`.** Kol kelma `<span class="w">`, w `times[i] <= t + 40` →
   class `.s`. `t` = `A.currentTime*1000` f audio mode, `performance.now()-t0` f timer mode.
10. **L-fom kayt7seb mn l-timings, machi mn l-micro.** `mouth = clamp(0.25 + 0.75·exp(-dt/190)·
    (0.65 + 0.35·sin(t/42)), 0, 1)` fach `dt` = l-wa9t mn bdaya dyal l-kelma. Bla analyser,
    bla AudioContext, bla CPU.
11. **Error/ended → timer.** `A.addEventListener('error', ...)` w `'ended'` kaybdlou l `timer`
    w kaykemlou mn nfs l-blassa. L-page ma kat7besch 3la l-audio.
12. **Warm up.** `fetch(v.f)` mli l-section 9riba tb9a, bach l-clip ykoun f l-cache 9bel l-click.

## L-haja li katfrc

`say` mktouba b Darija b l-latin, `tts` b l-3arbiya. L-visitor kay9ra "Had l-ar9am s7a7",
l-voice katgoul "هاد الأرقام صحاح". Bla had l-fasl, l-TTS kay9ra l-Darija b7al l-français w
katkhrj ghalt.

## Ma tdirch

- Ma tdirch browser TTS (`speechSynthesis`) f site public: l-voice kaytbeddel mn device l device.
- Ma t7ettch timings mktoubin b l-yed: kayb9aw ghaltin mli tbeddel l-jomla. `build_voice_js.py`
  kay3awed yjme3hom.
- Ma tkhzzench l-key f l-repo wla f l-client. Fichier f `~/.config`, w `.gitignore` 3la `voice/`
  ila kayn 3aqd m3a l-client.

## Verification

- [ ] Kol ligne f `lines.json` 3ndha clip wla `f: null` m3a `ms` (l-build ma t7besch 3la na9es).
- [ ] `voice.js` fih `w` b nfs 3adad dyal l-kalmat dyal `t` (l-highlight ma kayb9ach ykhtlef).
- [ ] F l-browser: l-audio kaybda mn l-awal click, l-kalmat kaytt7arkou m3a l-voice, w mora l-akhir kayw9ef.
- [ ] B `soundOn = false`: l-kalmat kaytt7arkou b timer, w l-page ma kat7besch.
- [ ] 0 requests fashla 3la `voice/*.mp3`.

## References

- `references/elevenlabs-pipeline.md` — `gen_voice.py`, `build_voice_js.py`, `stt.py`
- `references/sync-runtime.md` — unlock, `speak()`, `tickSpeech()`
- `references/lines-format.md` — `lines.json` / `voice.js` / `fix_dar.py`

Source: `Lalizatech/niro-portfolio-v2` — `tools/`, `voice.js`, `app.js`.
