<!-- Sources: Lalizatech/Warcha shared/amountInWords.js, shared/arabicShaping.js; Mwafe9 shared/. -->
# shared/: the business logic that both the screen and the server import

## Warcha shared/amountInWords.js:1-45 - invoice maths in a framework-free module, usable by client, server and tests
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

## Warcha shared/arabicShaping.js:1-22 - Arabic PDF text handled once, in one module
   1| // Arabic contextual shaping for PDFs (jsPDF draws glyphs one by one, without OpenType shaping).
   2| // Each letter is replaced by its presentation form (isolated / final / initial / medial) from its
   3| // neighbours, following the Unicode joining rules:
   4| //  - only letters join: punctuation (، ؛ ؟ . ( )), digits, spaces and Latin text break the join,
   5| //  - harakat (fatha, tanwin, shadda...) are transparent: they do not break the join,
   6| //  - lam + alef becomes the mandatory lam-alef ligature.
   7| // jsPDF's own Arabic parser treats every character of the Arabic block (comma, question mark, digits,
   8| // harakat) as a joining letter, which gave e.g. the initial form of س in "الأطلس،". Its parser leaves
   9| // presentation forms untouched, so text shaped here goes through jsPDF unchanged.
  10| 
  11| // base letter -> [isolated, final, initial, medial] (1 form: non-joining, 2 forms: joins on the right only)
  12| const FORMS = {
  13|   0x0621: [0xfe80],
  14|   0x0622: [0xfe81, 0xfe82],
  15|   0x0623: [0xfe83, 0xfe84],
  16|   0x0624: [0xfe85, 0xfe86],
  17|   0x0625: [0xfe87, 0xfe88],
  18|   0x0626: [0xfe89, 0xfe8a, 0xfe8b, 0xfe8c],
  19|   0x0627: [0xfe8d, 0xfe8e],
  20|   0x0628: [0xfe8f, 0xfe90, 0xfe91, 0xfe92],
  21|   0x0629: [0xfe93, 0xfe94],
  22|   0x062a: [0xfe95, 0xfe96, 0xfe97, 0xfe98],
