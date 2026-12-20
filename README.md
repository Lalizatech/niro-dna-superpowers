# niro-dna-superpowers

Two plugins in one marketplace:

- **`niro-dna`** — Issam Kilani's build DNA. Twelve skills and a reviewer agent, built from his own
  repositories at [github.com/Lalizatech](https://github.com/Lalizatech). His work.
- **`superpowers`** — Jesse Vincent's [Superpowers](https://github.com/obra/superpowers), vendored
  unmodified under the MIT licence. **Not his work.** See the attribution below.

Nothing here is merged. Each plugin keeps its own folder, its own licence and its own author.

## Install

```bash
/plugin marketplace add Lalizatech/niro-dna-superpowers
/plugin install niro-dna@niro-dna-superpowers
/plugin install superpowers@niro-dna-superpowers
```

Install one or both. From a local clone, replace the first line with
`/plugin marketplace add /absolute/path/to/this/folder`.

Skills only, without the plugin system:

```bash
cp -r niro-dna/skills/* ~/.claude/skills/
cp -r vendor/superpowers/skills/* ~/.claude/skills/
```

Other agents: point them at `niro-dna/skills/` and `vendor/superpowers/skills/`.

## What is whose

| Path | Author | Licence |
| --- | --- | --- |
| `niro-dna/` | Issam Kilani (BLANAZI / Lalizatech) | All rights reserved, see `niro-dna/LICENSE` |
| `vendor/superpowers/` | Jesse Vincent ([obra](https://github.com/obra)) | MIT, see `vendor/superpowers/LICENSE` |
| `README.md`, `.claude-plugin/marketplace.json`, `VENDOR.md` | Issam Kilani | All rights reserved |

## Attribution: Superpowers

Vendored from <https://github.com/obra/superpowers> at commit
`522986dabe61efd8bee711a6ffe30df679cf6195`, release v7.1.0, 11 December 2026.

MIT License, Copyright (c) 2025 Jesse Vincent. The full licence text sits untouched at
`vendor/superpowers/LICENSE`. Nothing inside `vendor/superpowers/` was edited, translated,
renamed or reformatted: it is the upstream tree with `.git` removed. `VENDOR.md` records where
it came from and how to update it.

Superpowers is a complete development methodology: brainstorm, write a spec, plan, implement
with TDD, review, verify. It is the right tool for a long-lived codebase with a team. The
`niro-dna` plugin covers a different job — pitch, maquette, MVP for one client — and it takes
only one idea from Superpowers: a verification step inside every skill.

If you want Superpowers with its own update path, install it from upstream instead of from
here: `/plugin marketplace add obra/superpowers`.

## Updating the vendored copy

```bash
git clone --depth 1 https://github.com/obra/superpowers /tmp/sp
rsync -a --delete --exclude .git /tmp/sp/ vendor/superpowers/
```

Then update the commit hash in `VENDOR.md` and the version in `.claude-plugin/marketplace.json`.

## Licence of this repository

The repository as a whole is not MIT. `niro-dna/` is Issam Kilani's, all rights reserved.
`vendor/superpowers/` is MIT and stays MIT, including its copyright notice. Anything you
take from this repository keeps the licence of the folder it came from.
