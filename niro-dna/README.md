# NIRO DNA — Issam Kilani's skill pack (v2)

The techniques his own projects are actually built with, pulled out of the GitHub org
`Lalizatech` and packed as skills any coding agent can load: Claude Code, Codex, Cursor,
or anything that reads a `SKILL.md`.

Twelve skills and one reviewer agent. Every rule points at a real file in a real repo —
path and line numbers are in each `references/` file, copied verbatim from the source.

Bodies are in Darija with the technical words left in English, the way his own skills in
`DarkKitchen/.agent/skills/` are written. Frontmatter is English and follows the Agent
Skills spec.

---

## Install

### 1. As a plugin (recommended)

The pack is a Claude Code marketplace and a plugin at the same time:

```bash
/plugin marketplace add /absolute/path/to/niro-dna-pack
/plugin install niro-dna@niro-dna
```

From a GitHub repo instead of a folder:

```bash
/plugin marketplace add Lalizatech/niro-dna
/plugin install niro-dna@niro-dna
```

Claude Code reads `.claude-plugin/marketplace.json`, then `.claude-plugin/plugin.json`,
then loads `skills/` and `agents/`. Updating is `git pull` in the marketplace folder.

### 2. As personal skills

```bash
cd niro-dna-pack
cp -r skills/* ~/.claude/skills/
```

Each `SKILL.md` loads on its own when its description matches the task, so all twelve can
sit there at once. The reviewer agent is not installed this way: copy `agents/niro-reviewer.md`
into `~/.claude/agents/` if you want it.

### 3. Any other agent

Point it at `skills/` and tell it to read the `SKILL.md` whose `description` matches the job.
Nothing here depends on Claude-specific behaviour.

---

## The twelve skills

| Skill | What it makes the agent do | Came from |
| --- | --- | --- |
| `niro-router` | Pick the right skill for the situation, and the order when two apply | adopted idea, see below |
| `niro-character` | Draw a hand-drawn mascot in canvas, no images, no library | `niro-portfolio-v2` app.js, skins.js |
| `voice-sync` | Pre-generate clips with word timings, light each word as it is spoken | `niro-portfolio-v2` tools/gen_voice.py, app.js |
| `darija-i18n` | Darija / French / English / Arabic from one flat key table, with real RTL | `niro-portfolio-v2` strings.js, `dar-zellige` i18n |
| `portfolio-content` | Model projects as data with honest status and per-language copy | `niro-portfolio-v2` projects.js |
| `pitch-one-pager` | A pitch as one self-contained page that opens with the recommendation | `Mwafe9` concept-mwafe9.html |
| `design-tokens` | One token file drives CSS and Tailwind; a script fails the build on contrast | `aria-v2` design/, `dar-zellige` styles.css |
| `house-stack` | Vite + React + Supabase + Vercel, shared logic, three test layers | `Mwafe9`, `Warcha`, `kannach` |
| `approve-before-act` | An agent may propose a write, never perform one, until the owner pins it | `aria-v2` AGENT_V2.md, `rio-portfolio` api/chat.js |
| `qa-harness` | Two viewports, zero-error budget, bytes counted, screenshots in order | `niro-portfolio-v2` tools/qa.mjs, `dlil` tools/shots.py |
| `moroccan-business-logic` | Centimes, ryal, montant en lettres, Arabic PDFs, wa.me, COD | `Warcha` shared/, `Mwafe9` README |
| `darija-docs` | README and deploy guide in Darija so the owner can act on it | `lalizatech` GUIDE-DEPLOY-DARIJA.md |

Two skills ship a working script instead of only advice:

- `skills/design-tokens/scripts/contrast.py` — the WCAG gate, standard library only. Run
  against his own token file it prints 16 pairs, 0 failing AA, exit 0.
- `skills/qa-harness/scripts/qa-page.mjs` — the Playwright harness as a template with a
  `CONFIG` block and a non-zero exit when the error budget breaks.

---

## What changed in v2, and where it came from

Read on 20 December 2026. Numbers are from the GitHub API and the Claude marketplace page
for each project, not from blog posts.

| Project | What it is | Verified numbers | Licence | What I took |
| --- | --- | --- | --- | --- |
| Agent Skills spec (`agentskills.io`) | The format standard | — | — | `name` must be kebab-case and match the folder; `description` ≤1024 chars saying what and when; optional `license`, `compatibility`, `allowed-tools`, `metadata` |
| `anthropics/skills` | Anthropic's own 21 skills | 209,948 stars, created 22 Sep 2025, last push 17 Dec 2026; 4.3M installs on skills.sh, top skill `frontend-design` at 1.3M | per skill: several Apache 2.0, the document skills under separate terms, no root LICENSE file | A `scripts/` folder beside `references/`, and the "Use when…" phrasing in descriptions |
| `obra/superpowers` | A full development methodology as skills | 340,971 stars; plugin v7.1.0 (12 Dec 2026); 1,009,371 installs; Verified tier | MIT | The `marketplace.json` + `plugin.json` pair with a version, a verification step inside every skill, and a separate reviewer role |
| `mattpocock/skills` | 21 small composable engineering skills | 353,208 stars, created 3 Feb 2026; 1,745 installs | MIT | A user-invoked router skill (`disable-model-invocation: true`), the user-invoked vs model-invoked split, and an index README |
| `wshobson/agents` | 94 plugins, 199 agents, 186 skills, adapters for 7 harnesses | 43,963 stars | MIT | Writing each component once in the Claude plugin format as the source of truth |
| `davila7/claude-code-templates` | Registry and CLI for components | 35,135 stars, created 4 Jul 2025 | MIT | Noted as a distribution route only |

Concretely, v2 adds:

1. **Spec-correct frontmatter.** v1 used Title Case names (`name: Niro Character`), which
   the spec forbids. Every `name` is now kebab-case and matches its folder, with `license`,
   `metadata`, and `compatibility` / `allowed-tools` where they are true.
2. **`niro-router`.** Twelve skills is past the point where an agent picks reliably; a
   user-invoked router turns "which one?" into a table lookup.
3. **A verification checklist in every skill.** The rule "say it works only after you
   checked" now has concrete checks per skill, which is what makes it enforceable.
4. **`.claude-plugin/marketplace.json`.** The pack installs as a marketplace plugin instead
   of only being copied into `~/.claude/skills`.
5. **`agents/niro-reviewer.md`.** A reviewer that reads a deliverable against the pack
   (honest status, tokens and contrast, QA evidence, Darija copy) and reports blockers
   without editing anything.
6. **Runnable scripts** in the two skills where advice alone was weak.

### Rejected, and why

- **Hooks that run shell on every edit.** His environment asks before acting, and a hook
  that fires Playwright or Python on every write is a foot-gun that also slows the machine.
  The same value comes from the verification checklist plus running the harness on demand.
- **Superpowers' full methodology** (brainstorm → spec → tickets → implement → review as a
  state machine). That is built for a long-lived codebase with a team. His work is
  pitch → maquette → MVP for a client, often in one sitting; imposing a ticket state machine
  would fight the way he actually ships. I took the verification discipline, not the process.
- **The skill-creator eval loop** (draft, run test prompts, score, benchmark variance). Too
  heavy for twelve skills. Replaced with the trigger table below, which anyone can check by
  hand in two minutes.
- **Copying prose from `frontend-design` or any other skill.** Its terms are separate from
  the Apache ones, and copying another author's voice would break the rule this pack exists
  for. Where an idea was adopted it is named in the table above, and no text was taken.
- **Category folders** (`skills/engineering/…`). Discovery expects `skills/<name>/SKILL.md`;
  nesting risks a skill not being found. Kept flat, added `skills/README.md` as the index.
- **Multi-harness adapters.** Twelve skills in one format; adapters would be more code than
  the pack.

### Trigger table (the cheap test)

Say one of these and the matching skill should load. If it does not, its description needs
the word that is missing.

| Say | Should load |
| --- | --- |
| "sawb liya mascot kayhdar f page" | `niro-character` |
| "bghit s-sout m3a l-kalmat" | `voice-sync` |
| "zid lougha arabiya / RTL" | `darija-i18n` |
| "jme3 liya l-projects f portfolio" | `portfolio-content` |
| "sawb liya pitch l client jdid" | `pitch-one-pager` |
| "bdel l-couleurs dyal site" | `design-tokens` |
| "bda liya app jdida b Supabase" | `house-stack` |
| "l-agent khass ytleb l-mwaf9a 9bel ma ysift" | `approve-before-act` |
| "wach had page khddama f telephone?" | `qa-harness` |
| "7seb l-facture b ryal" | `moroccan-business-logic` |
| "kteb liya README b Darija" | `darija-docs` |

---

## What the org actually contains

Read 2026-12-20, account `Lalizatech`, 25 repos, all readable including the private ones.

**Primary DNA source — `niro-portfolio-v2`** (the portfolio with NIRO, the talking blob).
Plain HTML/CSS/JS, no build step, no libraries: `index.html`, `style.css`, `app.js`,
`projects.js`, `strings.js`, `voice.js`, `skins.js`, plus `tools/` with the voice pipeline
and two Playwright harnesses. 16 projects, 16 outfits, 18 expressions, 4 languages, ~90
recorded lines. Source of six of the twelve skills.

**Contributing repos**

| Repo | What it contributed |
| --- | --- |
| `niro-portfolio-v2` | Character, voice, i18n, project model, QA harness, palette |
| `rio-portfolio` | The serverless chat proxy: key server-side, rate limits, fail-closed |
| `Mwafe9` | The concept pitch page, house stack, RLS migrations, customer approval page |
| `Warcha` | `shared/` business logic: amounts in words, Arabic shaping, PDF |
| `kannach` | Migration naming and layering, RLS-first Supabase |
| `dar-zellige` | Tailwind v4 `@theme` tokens, RTL, live `/styleguide`, shared validation |
| `aria-v2` | `design/tokens.json` + `contrast.py` gate, approve-before-act contract |
| `dlil` | Vanilla PWA: generated service worker, JSON content per site, Python screenshot tool |
| `BLANI-Brand` | Non-fabrication policy, palette as doctrine, `AGENTS.md` + `CLAUDE.md` |
| `lalizatech` | The Darija deploy guide, the doc voice |
| `DarkKitchen` | The existing `.agent/skills/` format this pack matches |

**Read but contributing nothing new:** `titanagent`, `winradar`, `daam`, `allo-simo-app`,
`BLANI-Brand` app code, `blanazi-sarl-au`, `ProFacture-SaaS-Maroc`, `itcompny`, `pro-triad`,
`lalizatech` site, `zayle`, `niro-portfolio` (v1, kept on a `v1` branch).

**Dead ends, said plainly**

- **No WordPress or WooCommerce code anywhere in the org.** 25 repos, zero `.php`, no theme,
  no plugin. His WordPress client work lives on client hosting, not here. A WP skill written
  from this org would have been invented, so the pack has none; `house-stack` covers the
  stack that *is* in the repos.
- **`LeadGen`** is a README only, no code.
- **`blanazi-web-studio-prompt-gen`** is a Gemini image-prompt toy from Google AI Studio, not
  the maquette-to-pitch workflow. The real workflow is in `Mwafe9/concept-mwafe9.html` and in
  the system prompt of `rio-portfolio/api/chat.js`.
- **`pro-triad`** is a three-agent scaffold whose prompt folders are templates, not a system.

---

## Rebuilding the evidence

Every `references/*.md` starts with a comment naming the repo, the path and the branch. To
check a claim, open that path on `main` and read the line numbers in the left column. Nothing
in the pack was reformatted; long lines are truncated with a note.

The pack was read with read-only access. Nothing was pushed, committed or opened on GitHub.
