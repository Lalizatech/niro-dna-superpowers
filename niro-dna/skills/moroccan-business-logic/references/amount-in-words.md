<!-- Source: Lalizatech/Warcha - shared/amountInWords.js. -->
# "Montant en lettres" for Moroccan invoices, spelled the way invoices spell it

## shared/amountInWords.js:1-50
   1| // "Montant en lettres" in French for Moroccan invoices (dirhams / centimes).
   2| // Classic spelling used on invoices: vingt et un, soixante et onze, quatre-vingts,
   3| // deux cents, mille invariable.
   4| 
   5| const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix',
   6|   'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf']
   7| const TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt']
   8| 
   9| function below100(n) {
  10|   if (n < 20) return UNITS[n]
  11|   const t = Math.floor(n / 10)
  12|   let u = n % 10
  13|   if (t === 7 || t === 9) u += 10 // soixante-dix, quatre-vingt-dix...
  14|   let word = TENS[t]
  15|   if (u === 0) return t === 8 ? 'quatre-vingts' : word
  16|   if ((u === 1 || u === 11) && t !== 8 && t !== 9) return `${word} et ${UNITS[u]}`
  17|   return `${word}-${UNITS[u]}`
  18| }
  19| 
  20| function below1000(n, isEndOfNumber) {
  21|   const h = Math.floor(n / 100)
  22|   const r = n % 100
  23|   let out = ''
  24|   if (h > 0) out = h === 1 ? 'cent' : `${UNITS[h]} cent${r === 0 && isEndOfNumber ? 's' : ''}`
  25|   if (r > 0) {
  26|     let words = below100(r)
  27|     // quatre-vingts loses its s when followed by another word (mille, etc.)
  28|     if (!isEndOfNumber && words === 'quatre-vingts') words = 'quatre-vingt'
  29|     out = out ? `${out} ${words}` : words
  30|   }
  31|   return out
  32| }
  33| 
  34| /** Integer (0 .. 999 999 999 999) to French words. */
  35| export function integerToFrench(n) {
  36|   if (!Number.isInteger(n) || n < 0 || n > 999_999_999_999) throw new RangeError(`unsupported amount: ${n}`)
  37|   if (n === 0) return 'zéro'
  38|   const parts = []
  39|   const billions = Math.floor(n / 1e9)
  40|   const millions = Math.floor((n % 1e9) / 1e6)
  41|   const thousands = Math.floor((n % 1e6) / 1e3)
  42|   const rest = n % 1e3
  43|   if (billions) parts.push(`${below1000(billions, true)} milliard${billions > 1 ? 's' : ''}`)
  44|   if (millions) parts.push(`${below1000(millions, true)} million${millions > 1 ? 's' : ''}`)
  45|   if (thousands) parts.push(thousands === 1 ? 'mille' : `${below1000(thousands, false)} mille`)
  46|   if (rest) parts.push(below1000(rest, true))
  47|   return parts.join(' ')
  48| }
  49| 
  50| /** 1234.5 -> "mille deux cent trente-quatre dirhams et cinquante centimes" */
