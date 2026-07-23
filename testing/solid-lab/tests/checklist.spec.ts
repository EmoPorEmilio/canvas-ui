import { execFile } from "node:child_process";
import { rm } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";

import { expect, test } from "@playwright/test";

import { repo, repoIsInstalled } from "../repo";

const run = promisify(execFile);

/**
 * The three commands from .github/PULL_REQUEST_TEMPLATE.md, which are also the
 * whole of .github/workflows/ci.yml. Run against the checkout the lab points
 * at, so `npm test` here answers "is this branch mergeable" and not just "do
 * the Solid wrappers render".
 */
test.describe("PR checklist", () => {
  test.skip(
    !repoIsInstalled,
    `${repo} has no node_modules — run npm ci there first`,
  );
  test.describe.configure({ mode: "serial", timeout: 15 * 60_000 });

  test("npx tsc --noEmit passes", async () => {
    // Next.js writes route types into .next/dev/types; a stale copy outlives
    // the routes it describes and fails a check CI never sees, because CI
    // always starts from a clean checkout.
    await rm(path.join(repo, ".next/dev/types"), {
      recursive: true,
      force: true,
    });
    await expectClean("npx", ["tsc", "--noEmit"]);
  });

  test("npm run lint passes", async () => {
    await expectClean("npm", ["run", "lint"]);
  });

  test("npm run build passes", async () => {
    await expectClean("npm", ["run", "build"]);
  });
});

async function expectClean(command: string, args: string[]) {
  const label = `${command} ${args.join(" ")}`;
  try {
    const { stdout } = await run(command, args, {
      cwd: repo,
      maxBuffer: 32 * 1024 * 1024,
      env: { ...process.env, CI: "1", FORCE_COLOR: "0" },
    });
    test.info().attach(label, { body: stdout, contentType: "text/plain" });
  } catch (error) {
    const { stdout = "", stderr = "" } = error as {
      stdout?: string;
      stderr?: string;
    };
    expect(`${label} failed in ${repo}:\n${tail(stderr || stdout)}`).toBe("");
  }
}

/** Keeps the assertion message readable when a build dumps hundreds of lines. */
function tail(output: string, lines = 40) {
  const all = output.trimEnd().split("\n");
  return all.length <= lines
    ? all.join("\n")
    : [`… ${all.length - lines} earlier lines omitted`, ...all.slice(-lines)].join("\n");
}
