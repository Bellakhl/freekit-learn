/**
 * Screenshot specific moments of an animation for visual checking.
 *
 *   node check.mjs ../01-opencode-windows-ar.html 3 12 25
 *
 * Uses the animation's own #t= freeze mode, so no waiting for playback.
 */

import { mkdir } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const [html, ...times] = process.argv.slice(2);
const file = resolve(html);
const target = resolve(dirname(file), "check", basename(file, ".html"));

await mkdir(target, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const page = await context.newPage();

for (const t of times) {
  await page.goto("about:blank");
  await page.goto(`${pathToFileURL(file).href}#t=${t}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  const out = resolve(target, `t${String(t).padStart(2, "0")}.jpg`);
  await page.screenshot({ path: out, type: "jpeg", quality: 92 });
  console.log(out);
}

await browser.close();
