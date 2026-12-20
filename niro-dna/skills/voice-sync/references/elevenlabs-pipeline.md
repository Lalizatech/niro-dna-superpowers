<!-- Source: Lalizatech/niro-portfolio-v2, tools/, main branch. Key is read from ~/.config and never committed. -->
# Generating the voice clips and the word timings

## tools/gen_voice.py - with-timestamps endpoint, hash cache, alignment to display words
   1| #!/usr/bin/env python3
   2| """Generate NIRO voice clips with ElevenLabs (key read from ~/.config, never stored in the site).
   3| Usage: gen_voice.py lines.json [only_ids...]
   4| lines.json: {lang: {id: {"say": display text, "tts": optional text sent to TTS}}}
   5| Writes voice/<lang>/<id>.mp3 and voice/manifest.json with ms + word start times for the display words."""
   6| import json, os, sys, base64, hashlib, re, urllib.request
   7| ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
   8| KEY = open(os.path.expanduser('~/.config/elevenlabs/key_warcha')).read().strip()
   9| VOICE = 'I1BR41sdzy8VdfOHE4Lu'  # NIRO (designed voice)
  10| MODEL = os.environ.get('MODEL', 'eleven_multilingual_v2')
  11| lines = json.load(open(sys.argv[1]))
  12| only = set(sys.argv[2:])
  13| man_path = os.path.join(ROOT, 'voice', 'manifest.json')
  14| man = json.load(open(man_path)) if os.path.exists(man_path) else {}
  15| 
  16| def words_of(s):
  17|     return [w for w in s.split(' ') if w]
  18| 
  19| for lang, items in lines.items():
  20|     os.makedirs(os.path.join(ROOT, 'voice', lang), exist_ok=True)
  21|     for lid, it in items.items():
  22|         key = f'{lang}/{lid}'
  23|         if only and key not in only and lid not in only:
  24|             continue
  25|         tts = it.get('tts') or it['say']
  26|         h = hashlib.sha1((MODEL + tts).encode()).hexdigest()[:10]
  27|         if key in man and man[key].get('h') == h and os.path.exists(os.path.join(ROOT, 'voice', lang, lid + '.mp3')):
  28|             continue
  29|         body = json.dumps({'text': tts, 'model_id': MODEL,
  30|                            'voice_settings': {'stability': 0.38, 'similarity_boost': 0.8, 'style': 0.45, 'use_speaker_boost': True}}).encode()
  31|         req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_96',
  32|                                      data=body, headers={'xi-api-key': KEY, 'Content-Type': 'application/json'})
  33|         try:
  34|             d = json.load(urllib.request.urlopen(req, timeout=120))
  35|         except urllib.error.HTTPError as e:
  36|             print('FAIL', key, e.code, e.read()[:300]); continue
  37|         open(os.path.join(ROOT, 'voice', lang, lid + '.mp3'), 'wb').write(base64.b64decode(d['audio_base64']))
  38|         al = d.get('normalized_alignment') or d['alignment']
  39|         chars, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
  40|         ms = int(en[-1] * 1000) if en else 0
  41|         # word starts in the TTS text
  42|         tts_starts, prev_space, in_tag = [], True, False
  43|         for c, s in zip(chars, st):
  44|             if c == '[':
  45|                 in_tag = True; continue
  46|             if in_tag:
  47|                 if c == ']': in_tag = False
  48|                 continue
  49|             if c.isspace() or c in '.,!?…،؟':
  50|                 if c.isspace(): prev_space = True
  51|                 continue
  52|             if False:
  53|                 prev_space = True
  54|             elif prev_space:
  55|                 tts_starts.append(int(s * 1000)); prev_space = False
  56|         disp = words_of(it['say'])
  57|         if len(tts_starts) == len(disp):
  58|             starts = tts_starts
  59|         else:
  60|             # map display words onto the spoken span proportionally by character length
  61|             first = tts_starts[0] if tts_starts else 0
  62|             last = int(en[-1] * 1000) if en else ms
  63|             tot = sum(len(w) + 1 for w in disp)
  64|             acc, starts = 0, []
  65|             for w in disp:
  66|                 starts.append(int(first + (last - first) * acc / tot)); acc += len(w) + 1
  67|         man[key] = {'src': f'voice/{lang}/{lid}.mp3', 'ms': ms, 'words': starts, 'h': h}
  68|         print('ok', key, ms, len(disp), len(tts_starts))
  69|         json.dump(man, open(man_path, 'w'), ensure_ascii=False, indent=1)
  70| json.dump(man, open(man_path, 'w'), ensure_ascii=False, indent=1)
  71| 
  72| 

## tools/build_voice_js.py - lines.json + manifest.json -> voice.js (text-only fallback when a clip is missing)
   1| #!/usr/bin/env python3
   2| """Bundle NIRO's lines (display text + word timings + file) into voice.js.
   3| No API key or secret goes into the output."""
   4| import json, os
   5| ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
   6| lines = json.load(open(os.path.join(ROOT, 'tools', 'lines.json')))
   7| man = json.load(open(os.path.join(ROOT, 'voice', 'manifest.json')))
   8| out = {}
   9| for L, d in lines.items():
  10|     out[L] = {}
  11|     for k, v in d.items():
  12|         m = man.get(f'{L}/{k}')
  13|         if not m or not os.path.exists(os.path.join(ROOT, 'voice', L, k + '.mp3')):
  14|             # no recording yet: text only, NIRO reads it silently (timer)
  15|             print('TEXT ONLY', L, k)
  16|             out[L][k] = {'t': v['say'], 'f': None, 'ms': max(1800, len(v['say'].split()) * 330)}
  17|             continue
  18|         out[L][k] = {'t': v['say'], 'f': f'voice/{L}/{k}.mp3', 'ms': m.get('ms'), 'w': m.get('words')}
  19| open(os.path.join(ROOT, 'voice.js'), 'w').write('window.VOICE=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
  20| print('ok', {L: len(v) for L, v in out.items()})
  21| 
  22| 

## tools/stt.py - Scribe transcription, used to hear what the TTS actually said
   1| #!/usr/bin/env python3
   2| # stt.py file.mp3 [lang]  -> prints ElevenLabs scribe transcript
   3| import sys, os, subprocess, json
   4| K = open(os.path.expanduser('~/.config/elevenlabs/key_warcha')).read().strip()
   5| for f in sys.argv[1:]:
   6|     lang = 'ar' if '/dar/' in f else ('fr' if '/fr/' in f else 'en')
   7|     r = subprocess.run(['curl', '-s', '-m', '120', '-H', f'xi-api-key: {K}', '-F', 'model_id=scribe_v1', '-F', f'language_code={lang}', '-F', f'file=@{f}',
   8|                         'https://api.elevenlabs.io/v1/speech-to-text'], capture_output=True, text=True)
   9|     try:
  10|         print(f, '=>', json.loads(r.stdout).get('text'))
  11|     except Exception:
  12|         print(f, 'ERR', r.stdout[:200])
  13| 
  14| 
