# Skills

Twelve skills. Each folder holds a `SKILL.md` (the instruction) and `references/` (the code
that backs it), plus `scripts/` where a real script ships with the skill.

Start with `niro-router` if you are not sure which one applies.

| Skill | Loads when |
| --- | --- |
| `niro-router` | you ask which skill fits, or start without naming one |
| `niro-character` | a page needs a mascot, blob or avatar drawn in canvas |
| `voice-sync` | a page needs a voice, with the words lighting up as they are spoken |
| `darija-i18n` | a site must speak Darija, French, English or Arabic, or needs RTL |
| `portfolio-content` | a portfolio or "my work" grid is being built or edited |
| `pitch-one-pager` | a concept, redesign or devis is being pitched before it is built |
| `design-tokens` | colours, type, radius, shadow or motion are being chosen or rebranded |
| `house-stack` | a new MVP repo starts, or a Supabase schema is being set up |
| `approve-before-act` | an AI agent will send, book, pay or change something |
| `qa-harness` | a page must be proven before delivery, or someone asks "is it ready?" |
| `moroccan-business-logic` | money, invoices, WhatsApp, COD or +212 numbers are involved |
| `darija-docs` | a README, deploy guide or handover is written for a Moroccan owner |

## How a skill is shaped

- `SKILL.md` is short: when to use it, the rules, what not to do, a verification checklist,
  and the list of reference files. Nothing else.
- `references/` holds the real code, printed with its file path and line numbers.
- `scripts/` holds a working helper when the skill needs one (the contrast gate, the QA
  template). Run it, do not retype it.
- Frontmatter follows the Agent Skills spec: `name` is kebab-case and matches the folder,
  `description` says what it does and when to use it, plus optional `license`,
  `compatibility`, `allowed-tools` and `metadata`.
