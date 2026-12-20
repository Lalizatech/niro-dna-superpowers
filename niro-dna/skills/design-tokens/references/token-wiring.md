<!-- Sources: dar-zellige src/styles.css; niro-portfolio-v2 style.css; BLANI-Brand docs/HANDOVER_AND_DESIGN_SYSTEM.md. -->
# Three ways the same token set gets wired in

## dar-zellige src/styles.css:1-50 - Tailwind v4 @theme block, documented live at /styleguide
   1| @import 'tailwindcss';
   2| 
   3| /* Design tokens. Every colour, font, radius, shadow and motion value the site
   4|    uses is declared here and documented live at /styleguide. */
   5| @theme {
   6|   --font-sans: 'DM Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
   7|   --font-serif: 'Cormorant Garamond', 'Cormorant', 'Iowan Old Style', Georgia, serif;
   8| 
   9|   --color-paper: #f5f1eb;
  10|   --color-surface: #fbf9f5;
  11|   --color-sand: #ebe4d9;
  12|   --color-line: #e0d8cc;
  13|   --color-line-strong: #c9bfb0;
  14|   --color-ink: #1b1916;
  15|   --color-ink-2: #2e2a25;
  16|   --color-muted: #665f56;
  17|   --color-faint: #8f877c;
  18|   --color-brass: #765a36;
  19|   --color-brass-soft: #efe6d8;
  20|   --color-success: #3c6a4c;
  21|   --color-danger: #a33f2e;
  22|   --color-scrim: #14110d;
  23| 
  24|   --text-2xs: 0.6875rem;
  25|   --text-display: clamp(3.5rem, 2rem + 5.4vw, 6.25rem);
  26|   --text-display--line-height: 1.02;
  27| 
  28|   --radius-xs: 2px;
  29|   --radius-sm: 4px;
  30|   --radius-md: 8px;
  31|   --radius-lg: 14px;
  32| 
  33|   --shadow-card: 0 1px 2px rgb(27 25 22 / 0.05), 0 18px 40px -24px rgb(27 25 22 / 0.28);
  34|   --shadow-float: 0 2px 6px rgb(27 25 22 / 0.08), 0 30px 70px -30px rgb(27 25 22 / 0.45);
  35|   --shadow-focus: 0 0 0 3px rgb(133 102 63 / 0.35);
  36| 
  37|   --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
  38|   --ease-in-out-soft: cubic-bezier(0.65, 0, 0.35, 1);
  39|   --duration-fast: 160ms;
  40|   --duration-base: 280ms;
  41|   --duration-slow: 600ms;
  42|   --duration-hero: 1200ms;
  43|   --duration-ken-burns: 9s;
  44| 
  45|   --animate-ken-burns: ken-burns var(--duration-ken-burns) linear both;
  46|   --animate-fade-up: fade-up var(--duration-slow) var(--ease-out-soft) both;
  47|   --animate-shimmer: shimmer 1.4s linear infinite;
  48| 
  49|   @keyframes ken-burns {
  50|     from { transform: scale(1.04) translate3d(0, 0, 0); }

## niro-portfolio-v2 style.css:1-9 - plain CSS variables for a no-build page
   1| :root{
   2|   --ink:#121212; --mute:#8c8c8a; --faint:#c9c9c6; --line:#ececea; --soft:#f4f4f1; --bg:#fff;
   3|   --red:#e1352a; --red2:#b8141d; --gold:#f1b443; --mint:#2f9e7a;
   4|   --w:1120px; --pad:clamp(20px,4vw,40px);
   5|   --ease:cubic-bezier(.22,1,.36,1);
   6| }
   7| *{box-sizing:border-box;margin:0;padding:0}
   8| [hidden]{display:none!important}
   9| html{-webkit-text-size-adjust:100%;scroll-behavior:smooth;overflow-x:clip}

## BLANI-Brand docs/HANDOVER_AND_DESIGN_SYSTEM.md:22-32 - the palette written as doctrine, one accent only
  22| ### 2. Design System & Tokens
  23| 
  24| #### Color Palette
  25| - **Near-Black**: `#0A0A0A` (Primary background and canvas)
  26| - **Charcoal**: `#1A1A1A` (Card surface and structured components)
  27| - **Stone Grey**: `#6E6B66` (Subtitles, borders, and muted typography)
  28| - **Warm Bone**: `#E9E5DC` (Editorial body text and secondary highlights)
  29| - **Soft Cream**: `#F3EFE7` (Tonal accents)
  30| - **Off-White**: `#FAFAF8` (Primary headings and display elements)
  31| - **Terracotta (Accent)**: `#9E3F2F` (*Used with intentional restraint as the sole vibrant accent*)
  32| 
