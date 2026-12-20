<!-- Source: Lalizatech/dar-zellige - src/styles.css and src/i18n/index.tsx. -->
# Real RTL: dir attribute, mirrored type, one dictionary per language

## src/styles.css:73-92 - html[dir=rtl]: Arabic body font, display font swap, letter-spacing reset
  73|     -webkit-text-size-adjust: 100%;
  74|   }
  75|   html[dir='rtl'] body {
  76|     font-family: 'IBM Plex Sans Arabic', var(--font-sans);
  77|   }
  78|   html[dir='rtl'] .font-display,
  79|   html[dir='rtl'] .font-serif {
  80|     font-family: 'Amiri', var(--font-serif);
  81|     letter-spacing: 0;
  82|   }
  83|   html[dir='rtl'] .eyebrow {
  84|     letter-spacing: 0.04em;
  85|   }
  86|   body {
  87|     background: var(--color-paper);
  88|     color: var(--color-ink);
  89|     font-family: var(--font-sans);
  90|     font-size: 16px;
  91|     line-height: 1.6;
  92|     -webkit-font-smoothing: antialiased;

## src/i18n/index.tsx - provider, dictionary lookup, dir switching
   1| import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
   2| 
   3| import { setFormatLocale } from '../lib/format'
   4| import { ar } from './ar'
   5| import { en } from './en'
   6| import { fr } from './fr'
   7| 
   8| export type Lang = 'fr' | 'ar' | 'en'
   9| export type Direction = 'ltr' | 'rtl'
  10| 
  11| const DICTS = { fr, ar, en }
  12| const LANGS: Lang[] = ['fr', 'ar', 'en']
  13| const STORAGE_KEY = 'dz.lang'
  14| 
  15| type I18n = { lang: Lang; setLang: (l: Lang) => void; t: typeof fr; dir: Direction }
  16| 
  17| const Ctx = createContext<I18n | null>(null)
  18| 
  19| function stored(): Lang {
  20|   try {
  21|     const v = localStorage.getItem(STORAGE_KEY)
  22|     if (v && LANGS.includes(v as Lang)) return v as Lang
  23|   } catch {
  24|     /* storage blocked */
  25|   }
  26|   return 'fr'
  27| }
  28| 
  29| export function I18nProvider({ children }: { children: ReactNode }) {
  30|   const [lang, setLang] = useState<Lang>(stored)
  31|   const dir: Direction = lang === 'ar' ? 'rtl' : 'ltr'
  32| 
  33|   useEffect(() => {
  34|     document.documentElement.lang = lang
  35|     document.documentElement.dir = dir
  36|     setFormatLocale(lang)
  37|     try {
  38|       localStorage.setItem(STORAGE_KEY, lang)
  39|     } catch {
  40|       /* storage blocked */
  41|     }
  42|   }, [lang, dir])
  43| 
  44|   const value = useMemo<I18n>(
  45|     () => ({ lang, setLang, t: DICTS[lang] as typeof fr, dir }),
