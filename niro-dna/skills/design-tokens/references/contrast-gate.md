<!-- Source: Lalizatech/aria-v2 - design/contrast.py. -->
# contrast.py: the gate that stops a pretty palette from failing AA

## design/contrast.py:1-58 - WCAG 2.2 maths, thresholds, exit code 1 to fail a build
   1| #!/usr/bin/env python3
   2| """Contrast check for replica-design tokens. Standard library only.
   3| 
   4| Every text colour in your token file, checked against the backgrounds it sits
   5| on, with the WCAG 2 contrast ratio. Run it after every palette change,
   6| including the rebrand, because a new palette is where contrast breaks.
   7| 
   8|     python3 contrast.py replica/design/tokens.json
   9|     python3 contrast.py tokens.json --json
  10|     python3 contrast.py "#6b7280" "#ffffff"        # one pair
  11| 
  12| Pairs come from the token file's "pairs" list: [["text", "bg"], ...], or
  13| [["text-muted", "surface", "large"], ...] for text 24px and up (or 18.66px
  14| bold), which only needs 3:1. Without a pairs list, every colour whose name
  15| has text, fg or on- in it is checked against every colour whose name has bg,
  16| background or surface in it.
  17| 
  18| Thresholds (WCAG 2.2): normal text AA 4.5, AAA 7. Large text AA 3, AAA 4.5.
  19| UI parts and focus rings ("ui" as the third item) need 3.
  20| Exit code 1 when any pair fails AA, so it can gate a build.
  21| """
  22| 
  23| import argparse
  24| import json
  25| import re
  26| import sys
  27| 
  28| HEX = re.compile(r"^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$")
  29| NEEDS = {"normal": (4.5, 7.0), "large": (3.0, 4.5), "ui": (3.0, 3.0)}
  30| 
  31| 
  32| def parse_hex(value):
  33|     m = HEX.match(value.strip())
  34|     if not m:
  35|         raise ValueError("not a hex colour: %r" % value)
  36|     h = m.group(1)
  37|     if len(h) == 3:
  38|         h = "".join(c * 2 for c in h)
  39|     return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
  40| 
  41| 
  42| def luminance(rgb):
  43|     def chan(c):
  44|         c = c / 255.0
  45|         return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
  46|     r, g, b = (chan(c) for c in rgb)
  47|     return 0.2126 * r + 0.7152 * g + 0.0722 * b
  48| 
  49| 
  50| def ratio(fg, bg):
  51|     la, lb = luminance(parse_hex(fg)), luminance(parse_hex(bg))
  52|     hi, lo = max(la, lb), min(la, lb)
  53|     return (hi + 0.05) / (lo + 0.05)
  54| 
  55| 
  56| def flatten(obj, prefix=""):
  57|     """{"color": {"text": {"muted": "#..."}}} -> {"text-muted": "#..."}."""
  58|     out = {}
