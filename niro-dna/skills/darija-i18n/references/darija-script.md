<!-- Source: Lalizatech/niro-portfolio-v2 - tools/lines.json (dar block), voice.js (dar), tools/fix_dar.py. -->
# Darija: Latin letters on screen, Arabic script to the voice engine

## tools/lines.json - the dar block: "say" in Latin, "tts" in Arabic script
  76|     "sk_leadgen": {
  77|       "say": "Detective hat. I scan Google Maps and find your next customers. Elementary."
  78|     },
  79|     "sk_mwafe9": {
  80|       "say": "Shop apron. Write it in the notebook, the customer confirms. No more 'I never took that'."
  81|     },
  82|     "sk_allosimo": {
  83|       "say": "Delivery cap! Order in, courier out, cash counted. Allo Simo, on its way."
  84|     },
  85|     "sk_winradar": {
  86|       "say": "Radar on. Beep beep! A winning product, spotted. Data, not vibes."

## tools/fix_dar.py - the exact rewrite that keeps a joke intact in both scripts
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
