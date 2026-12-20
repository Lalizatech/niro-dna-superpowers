<!-- Source: Lalizatech/niro-portfolio-v2 - tools/lines.json, voice.js, tools/fix_dar.py. -->
# The line format: display text and spoken text are two different strings

## tools/lines.json:1-16 - "say" is what the visitor reads, "tts" is what the voice is told to say
   1| {
   2|   "en": {
   3|     "wake": {
   4|       "say": "Oh! Hi! I'm NIRO.",
   5|       "tts": "Oh! Hi! I'm Neero."
   6|     },
   7|     "intro": {
   8|       "say": "Meet Issam, the guy who made me. A few client calls, plenty of mint tea, and here I am!"
   9|     },
  10|     "hero": {
  11|       "say": "He builds apps, AI agents and websites for Moroccan businesses. From Azilal. Yes, Azilal."
  12|     },
  13|     "stats": {
  14|       "say": "These numbers are real. I counted them myself. No fingers, so it took a while."
  15|     },
  16|     "work": {

## voice.js - what the build emits per line: t (text), f (file), ms (duration), w (word start times)
   1| window.VOICE={"en": {"wake": {"t": "Oh! Hi! I'm NIRO.", "f": "voice/en/wake.mp3", "ms": 2403, "w": [0, 534, 1068, 1602]}, "intro": {"t": "Meet Issam, the guy who made me. A few client calls, plenty of mint tea, and here I am!", "f": "voice/en/intro.mp3", "ms": 7549, "w": [0, 428, 1029, 1372, 1715, 2058, 2487, 2830, 3002, 3345, 3946, 4546, 5147, 5404, 5833, 6262, 6605, 7034, 7205]}, "hero": {"t": "He builds apps, AI agents and websites for Moroccan businesses. From Azilal. Yes, Azilal.", "f": "voice/en/hero.mp3", "ms": 8229, "w": [0, 274, 914, 1462, 1737, 2377, 2743, 3565, 3931, 4754, 5851, 6308, 7040, 7497]}, "stats": {"t": "These numbers are real. I counted them myself. No fingers, so it to   /* … line truncated, see source */

## tools/fix_dar.py - patching one line: Darija display in Latin, Darija speech in Arabic script
   1| import json
   2| p='/home/sprite/niro-portfolio/tools/lines.json'
   3| d=json.load(open(p))
   4| d['dar']['stats']['tts']="هاد الأرقام صحاح. حسبتهم أنا بوحدي. وأنا ما عنديش اليدين... داكشي علاش طولت شوية."
   5| d['dar']['stats']['say']="Had l-ar9am s7a7. 7sebthom ana bo7di. W ana ma 3ndich l-yeddin, dakchi 3lach tawlt chwiya."
   6| d['dar']['idle']['tts']="مازال هنا؟ حتى أنا. أنا ساكن هنا أصلا."
   7| d['dar']['idle']['say']="Mazal hna? 7ta ana. Ana sakn hna aslan."
   8| json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)
   9| 
  10| 
