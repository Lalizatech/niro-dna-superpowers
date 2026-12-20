<!-- Sources: aria-v2 AGENT_V2.md; rio-portfolio api/chat.js; Mwafe9 README. -->
# Untrusted input, a key that never reaches the browser, a customer who confirms

## rio-portfolio api/chat.js:1-30 - serverless proxy: key server-side only, per-IP and daily caps, fail-closed on quota
   1| // RIO chat proxy. Disabled until GEMINI_API_KEY is set in the Vercel project env.
   2| // Key never reaches the browser; visitor text goes only to Gemini over this POST.
   3| // Abuse controls (best-effort on serverless: state is per warm instance):
   4| //   - 500-char input cap, 150-token output cap
   5| //   - per-IP: max 5 requests / 10 min
   6| //   - global: max 40 requests / day per warm instance (serverless state is per instance; Google quota 500/day chat + 10/day TTS 429s as the fail-closed backstop, no billing configured)
   7| const ipHits = new Map();   // ip -> [timestamps]
   8| let dayStamp = ''; let dayCount = 0;
   9| 
  10| function limited(ip) {
  11|   const now = Date.now();
  12|   const today = new Date().toISOString().slice(0, 10);
  13|   if (dayStamp !== today) { dayStamp = today; dayCount = 0; }
  14|   if (dayCount >= 40) return true; // per warm instance; Google's own free-tier daily quota (500 chat / 10 TTS) is the fail-closed hard stop - no billing is configured, excess gets 429, never charges
  15|   const arr = (ipHits.get(ip) || []).filter(t => now - t < 600000);
  16|   if (arr.length >= 5) return true;
  17|   arr.push(now); ipHits.set(ip, arr); dayCount++;
  18|   return false;
  19| }
  20| 
  21| export default async function handler(req, res) {
  22|   if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  23|   const key = process.env.GEMINI_API_KEY;
  24|   if (!key) return res.status(503).json({ error: 'not_configured' });
  25| 
  26|   const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  27|   if (limited(ip)) return res.status(429).json({ error: 'rate_limited' });
  28| 
  29|   let body = req.body;
  30|   if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }

## Mwafe9 README:12 - the customer approval page: token in the URL fragment, only its sha256 stored
  12| - **Page dyal l-klyan** `/c#<token>`: smiya l-oula, 7sab, akhir khlass, tarikh, w bouton **Mwafe9** / **Machi s7i7** 3la kol kridi jdid. Token 128-bit f l-fragment (ma kaywselch l-logs), f la base ghir sha256 dyalou. Lien kayt9der ytbeddel wla ytfa.
