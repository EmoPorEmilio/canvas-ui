import { firefox, webkit, type BrowserType } from "@playwright/test";

const CACHE_KEY = "LAB_BROWSER_PROBE";

/**
 * WebKit and Firefox need system libraries Playwright does not bundle, and a
 * missing one turns every test in that project into an identical launch
 * failure. Probe once and drop the project instead, so the suite reports what
 * it actually covered.
 *
 * The result is cached in the environment because Playwright re-loads this
 * config in every worker process.
 */
export async function probeBrowsers(): Promise<Record<string, string | null>> {
  const cached = process.env[CACHE_KEY];
  if (cached) return JSON.parse(cached);

  const results: Record<string, string | null> = {};
  for (const [name, type] of Object.entries({ webkit, firefox }) as [
    string,
    BrowserType,
  ][]) {
    results[name] = await launchError(type);
  }

  process.env[CACHE_KEY] = JSON.stringify(results);
  for (const [name, error] of Object.entries(results)) {
    if (!error) continue;
    console.warn(
      `\n  [solid-lab] skipping the "${name}" project: ${error}` +
        `\n  Install the missing libraries with:  sudo npx playwright install-deps ${name}\n`,
    );
  }
  return results;
}

async function launchError(type: BrowserType) {
  try {
    const browser = await type.launch();
    await browser.close();
    return null;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return summarize(message);
  }
}

/** Turns Playwright's multi-line dependency banner into one readable line. */
function summarize(message: string) {
  const libs = [...message.matchAll(/^║\s+(lib\S+)\s+║$/gm)].map((m) => m[1]);
  if (libs.length > 0) {
    const shown = libs.slice(0, 3).join(", ");
    const rest = libs.length > 3 ? ` (+${libs.length - 3} more)` : "";
    return `host is missing ${shown}${rest}`;
  }
  return message.split("\n")[0] || "failed to launch";
}
