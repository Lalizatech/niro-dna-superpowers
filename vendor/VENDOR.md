# Vendored: Superpowers

- Upstream: <https://github.com/obra/superpowers>
- Author: Jesse Vincent (obra)
- Licence: MIT, Copyright (c) 2025 Jesse Vincent — full text at `superpowers/LICENSE`
- Vendored commit: `522986dabe61efd8bee711a6ffe30df679cf6195`
- Release: v7.1.0, 11 December 2026
- Vendored on: 20 December 2026
- Method: `git clone --depth 1`, then `.git` removed. No file inside `superpowers/` was edited,
  renamed, translated or reformatted.

## What it contains

15 skills under `superpowers/skills/`: brainstorming, writing-plans, executing-plans,
test-driven-development, systematic-debugging, requesting-code-review, receiving-code-review,
subagent-driven-development, dispatching-parallel-agents, using-git-worktrees,
finishing-a-development-branch, verification-before-completion, writing-skills,
diagnosing-superpowers, using-superpowers. Plus its hooks, scripts, docs and its own
`.claude-plugin/plugin.json`.

## Updating

```bash
git clone --depth 1 https://github.com/obra/superpowers /tmp/sp
rsync -a --delete --exclude .git /tmp/sp/ superpowers/
```

Update the commit hash and release above, and the version in the root
`.claude-plugin/marketplace.json`. Check that the upstream licence is still MIT before
publishing the update.
