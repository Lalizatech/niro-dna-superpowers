# Changelog

## 2.0.0 — 20 December 2026

Brought the market's structure in, kept the DNA.

Added
- `skills/niro-router/` — user-invoked router (`disable-model-invocation: true`) mapping a
  situation to the skill that fits, and the order when two apply. Idea from
  `mattpocock/skills` (`ask-matt`), MIT, no text copied.
- `.claude-plugin/marketplace.json` — the pack installs as a marketplace plugin
  (`/plugin marketplace add` then `/plugin install niro-dna@niro-dna`). Pattern from
  `obra/superpowers` and `mattpocock/skills`, both MIT.
- `agents/niro-reviewer.md` — a reviewer that checks a deliverable against the pack and
  reports blockers without editing anything. Role separation idea from `obra/superpowers`.
- `skills/design-tokens/scripts/contrast.py` — the WCAG gate shipped as a runnable script
  (his own file from `aria-v2/design/contrast.py`, standard library only).
- `skills/qa-harness/scripts/qa-page.mjs` — the Playwright harness as a template with a
  `CONFIG` block and a non-zero exit when the error budget breaks.
- A verification checklist in every skill.
- `skills/README.md` index, `LICENSE`, this changelog.

Changed
- Every `name` is kebab-case and matches its folder, as the Agent Skills spec requires.
  v1 used Title Case, which the spec forbids.
- Every `description` rewritten to say what the skill does and when to use it, with the
  words a person would actually say, and kept under the 1024-character limit.
- Frontmatter gains `license`, `metadata` (author, version, source), and `compatibility` or
  `allowed-tools` where they are true.
- README rewritten: three install routes, the market table with verified numbers, the
  trigger table, and what was rejected.

Unchanged
- The eleven v1 skills, their Darija bodies, and all 25 reference files with their source
  paths and line numbers.

## 1.0.0 — 20 December 2026

First cut. Eleven skills built from the `Lalizatech` org, with the NIRO portfolio as the
primary source, 25 reference files, a plugin manifest, and a private File page.
