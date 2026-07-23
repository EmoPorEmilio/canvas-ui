import { chromium, firefox, webkit } from "@playwright/test";

const probe = () => {
  const c = document.createElement("canvas");
  const ctx2d = c.getContext("2d");
  const gl = c.getContext("webgl2", { premultipliedAlpha: true });
  return {
    ua: navigator.userAgent.slice(0, 60),
    drawElementImage: typeof ctx2d?.drawElementImage === "function",
    requestPaint: typeof c.requestPaint === "function",
    webgl2: Boolean(gl),
    renderer: gl
      ? gl.getParameter(
          gl.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ??
            gl.RENDERER,
        )
      : null,
    premultiplied: gl ? gl.getContextAttributes().premultipliedAlpha : null,
  };
};

const targets = [
  ["chromium-fallback", chromium, {}],
  [
    "chromium-native",
    chromium,
    { args: ["--enable-blink-features=CanvasDrawElement"] },
  ],
  ["firefox", firefox, {}],
  ["webkit", webkit, {}],
];

for (const [name, type, options] of targets) {
  let browser;
  try {
    browser = await type.launch(options);
    const page = await browser.newPage();
    console.log(`${name} ${browser.version()} ->`, JSON.stringify(await page.evaluate(probe)));
  } catch (error) {
    console.log(`${name} -> FAILED ${error.message.split("\n")[0]}`);
  } finally {
    await browser?.close();
  }
}
