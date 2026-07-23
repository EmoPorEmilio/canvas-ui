import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const labRoot = fileURLToPath(new URL(".", import.meta.url));

/** This worktree's root — the branch the lab itself is committed on. */
const worktreeRoot = path.resolve(labRoot, "../..");

/**
 * The canvas-ui checkout under test.
 *
 * Defaults to the repository's *main* worktree, not this one: that is where
 * the branch being reviewed is checked out and where `node_modules` lives, so
 * the lab exercises live, uncommitted component edits. Set `CANVAS_UI_REPO` to
 * point somewhere else; it falls back to this worktree when there is no main
 * checkout to find.
 */
export const repo = resolveRepo();

function resolveRepo() {
  const override = process.env.CANVAS_UI_REPO;
  if (override) {
    const resolved = path.resolve(override);
    if (!isCheckout(resolved)) {
      throw new Error(`CANVAS_UI_REPO is not a canvas-ui checkout: ${resolved}`);
    }
    return resolved;
  }
  const main = mainWorktree();
  return main && isCheckout(main) ? main : worktreeRoot;
}

/** `--git-common-dir` resolves to the main checkout's `.git`, from any worktree. */
function mainWorktree() {
  try {
    const gitDir = execFileSync(
      "git",
      ["rev-parse", "--path-format=absolute", "--git-common-dir"],
      { cwd: labRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    return gitDir ? path.dirname(gitDir) : null;
  } catch {
    return null;
  }
}

function isCheckout(dir: string) {
  return existsSync(path.join(dir, "src/lib")) && existsSync(path.join(dir, "package.json"));
}

/** True when the target repo has its dependencies installed. */
export const repoIsInstalled = existsSync(path.join(repo, "node_modules"));
