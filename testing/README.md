# testing/ — do not merge upstream

This directory only exists on the `testing-dont-merge-to-upstream` branch. It
holds local verification harnesses for work being prepared as pull requests to
`DavidHDev/canvas-ui`, and is deliberately kept off every branch that gets
proposed upstream.

Keeping it on a branch rather than in a scratch directory means the harnesses
survive, stay version-controlled, and can be reused for the next contribution.

## Layout

| Path | What it is |
| --- | --- |
| `solid-lab/` | Vite + Solid test bench and Playwright suite for the Solid component wrappers |

## Working on a PR while using this

The harnesses run against a *different* checkout than the one they live in, so
you never have to switch branches to test. Check the PR branch out in the main
worktree and add this branch as a second one:

```sh
git worktree add ../canvas-ui-testing testing-dont-merge-to-upstream
```

By default each harness resolves the repository's **main** worktree as the
checkout under test — that is where the PR branch and `node_modules` live, so
uncommitted edits are picked up without copying anything. Override with
`CANVAS_UI_REPO=/path/to/checkout` to point somewhere else.

## Before opening the PR

Confirm the harness never leaked into the diff:

```sh
git diff main..<pr-branch> --stat | grep testing/ && echo "LEAKED"
```
