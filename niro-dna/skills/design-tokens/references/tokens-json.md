<!-- Source: Lalizatech/aria-v2 - design/tokens.json. -->
# tokens.json: colours, the pairs that must pass contrast, dark set, fonts

## design/tokens.json - full file
   1| {
   2|   "_about": "Design tokens for the personal-agent clone. Values are a neutral starting point built from the recon; verify against real screens during /replica-build. replica-brand swaps the accent and neutrals for your own. Names stay, values change. Gate: python contrast.py replica/design/tokens.json",
   3|   "_note": "accent is a deliberate placeholder (graphite) - the original's blue is recorded as a ROLE only, never copied as a value.",
   4|   "color": {
   5|     "bg": "#fbfbfd",
   6|     "surface": "#ffffff",
   7|     "surface-2": "#f2f4f7",
   8|     "border": "#e4e7ec",
   9|     "border-input": "#8b929e",
  10|     "text": "#14181f",
  11|     "text-muted": "#59616d",
  12|     "text-faint": "#6a7280",
  13|     "accent": "#333c4d",
  14|     "on-accent": "#ffffff",
  15|     "accent-soft": "#eceef2",
  16|     "danger": "#b3261e",
  17|     "on-danger": "#ffffff",
  18|     "success": "#1a7f4b",
  19|     "warning": "#8a5a00",
  20|     "info": "#1f5fbf"
  21|   },
  22|   "pairs": [
  23|     ["text", "bg"],
  24|     ["text", "surface"],
  25|     ["text", "surface-2"],
  26|     ["text-muted", "bg"],
  27|     ["text-muted", "surface"],
  28|     ["text-muted", "surface-2"],
  29|     ["text-faint", "bg"],
  30|     ["on-accent", "accent"],
  31|     ["accent", "bg"],
  32|     ["accent", "surface"],
  33|     ["danger", "bg"],
  34|     ["success", "bg"],
  35|     ["warning", "bg"],
  36|     ["info", "bg"],
  37|     ["on-danger", "danger"],
  38|     ["border-input", "bg", "ui"]
  39|   ],
  40|   "color-dark": {
  41|     "bg": "#0e1014",
  42|     "surface": "#16191f",
  43|     "surface-2": "#1e222a",
  44|     "border": "#2a2f38",
  45|     "border-input": "#6b7480",
  46|     "text": "#f2f4f7",
  47|     "text-muted": "#a3abb8",
  48|     "text-faint": "#929aa6",
  49|     "accent": "#cdd5e0",
  50|     "on-accent": "#10131a",
  51|     "accent-soft": "#232833",
  52|     "danger": "#ff6b6b",
  53|     "on-danger": "#3a0d0b",
  54|     "success": "#4ade80",
  55|     "warning": "#f5c451",
  56|     "info": "#7aa7ff"
  57|   },
  58|   "font": {
  59|     "sans": "Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
  60|     "mono": "ui-monospace, SFMono-Regular, Menlo, monospace"
  61|   },
  62|   "type": {
  63|     "xs": {"size": 12, "line": 16, "weight": 500},
  64|     "sm": {"size": 14, "line": 20, "weight": 400},
  65|     "base": {"size": 16, "line": 24, "weight": 400},
  66|     "lg": {"size": 20, "line": 28, "weight": 600},
  67|     "xl": {"size": 28, "line": 34, "weight": 700},
  68|     "display": {"size": 40, "line": 44, "weight": 700}
  69|   },
  70|   "space": [0, 4, 8, 12, 16, 24, 32, 48, 64],
  71|   "radius": {"sm": 6, "md": 10, "lg": 16, "xl": 24, "pill": 999},
  72|   "shadow": {
  73|     "card": "0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.10)",
  74|     "pop": "0 12px 32px rgba(16,24,40,.16)"
  75|   },
