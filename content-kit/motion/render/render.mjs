/**
 * Render a motion-graphics HTML file to MP4, frame-accurately.
 *
 *   node render.mjs ../01-opencode-windows.html --audio ../audio/voiceover-en.mp3 --out out/opencode-windows-en.mp4
 *
 * How it works: Chromium plays the page at 1920x1080 while DevTools streams
 * every changed frame with a timestamp. Those timestamps become the duration
 * of each frame, so the picture and the voice track line up exactly - no
 * screen recorder, no dropped-frame drift.
 */

import { spawn } from "node:child_process";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { basename, dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const html = args.find((a) => a.endsWith(".html"));
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] ? args[i + 1] : fallback;
};

if (!html) {
  console.error("usage: node render.mjs <animation.html> [--audio file.mp3] [--out file.mp4]");
  process.exit(1);
}

const WIDTH = 1920;
const HEIGHT = 1080;
const TOTAL = 78.5; // animation is 78 s; a little tail keeps the outro readable

const htmlPath = resolve(html);
const outDir = resolve(dirname(htmlPath), "out");
const framesDir = resolve(outDir, "frames");
const outFile = resolve(process.cwd(), flag("out", "out/video.mp4"));
const audioFile = flag("audio", null);

const run = (cmd, cmdArgs) =>
  new Promise((ok, fail) => {
    const p = spawn(cmd, cmdArgs, { stdio: ["ignore", "pipe", "inherit"] });
    let log = "";
    p.stdout.on("data", (d) => (log += d));
    p.on("close", (code) => (code === 0 ? ok(log) : fail(new Error(`${cmd} exited ${code}`))));
  });

async function main() {
  await rm(framesDir, { recursive: true, force: true });
  await mkdir(framesDir, { recursive: true });
  await mkdir(dirname(outFile), { recursive: true });

  const browser = await chromium.launch({
    args: ["--force-color-profile=srgb", "--hide-scrollbars", "--font-render-hinting=none"],
  });
  const context = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();

  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400); // let the start screen settle

  const cdp = await context.newCDPSession(page);
  const frames = [];
  let writing = Promise.resolve();
  let firstTs = null;
  let capturing = false; // frames before play are the start screen: discard them

  cdp.on("Page.screencastFrame", (frame) => {
    cdp.send("Page.screencastFrameAck", { sessionId: frame.sessionId }).catch(() => {});
    if (!capturing) return;
    const ts = frame.metadata.timestamp;
    if (firstTs === null) firstTs = ts; // first painted frame of the animation: t = 0
    const index = frames.length;
    const file = `frame-${String(index).padStart(5, "0")}.jpg`;
    frames.push({ ts: ts - firstTs, file });
    writing = writing.then(() =>
      writeFile(resolve(framesDir, file), Buffer.from(frame.data, "base64")),
    );
  });

  await cdp.send("Page.startScreencast", {
    format: "jpeg",
    quality: 94,
    maxWidth: WIDTH,
    maxHeight: HEIGHT,
    everyNthFrame: 1,
  });

  // Start the animation, let one frame paint, then begin capturing.
  await page.bringToFront();
  await page.keyboard.press("Space");
  await page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  );
  capturing = true;

  await page.waitForTimeout(TOTAL * 1000 + 250);
  await cdp.send("Page.stopScreencast");
  await page.waitForTimeout(300);
  await writing;
  await browser.close();

  if (frames.length < 20) throw new Error(`only ${frames.length} frames captured`);

  // Trim anything captured before play and give each frame a duration.
  const start = frames.findIndex((f) => f.ts >= 0);
  const usable = frames.slice(start);
  const lines = [];
  for (let i = 0; i < usable.length; i++) {
    const next = usable[i + 1];
    const dur = next ? next.ts - usable[i].ts : Math.max(0.02, TOTAL - usable[i].ts);
    lines.push(`file '${usable[i].file}'`, `duration ${dur.toFixed(4)}`);
  }
  lines.push(`file '${usable[usable.length - 1].file}'`); // concat needs a final repeat
  await writeFile(resolve(framesDir, "concat.txt"), lines.join("\n"));

  const silent = resolve(outDir, `${basename(outFile, ".mp4")}-silent.mp4`);
  await run("ffmpeg", [
    "-y", "-v", "error",
    "-f", "concat", "-safe", "0", "-i", resolve(framesDir, "concat.txt"),
    "-vf", `fps=30,scale=${WIDTH}:${HEIGHT}:flags=lanczos,format=yuv420p`,
    "-c:v", "libx264", "-crf", "17", "-preset", "medium",
    "-movflags", "+faststart",
    silent,
  ]);

  if (audioFile) {
    await run("ffmpeg", [
      "-y", "-v", "error",
      "-i", silent, "-i", resolve(audioFile),
      "-map", "0:v:0", "-map", "1:a:0",
      "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ac", "2",
      "-af", "apad", // pad silence to the video length instead of cutting the outro
      "-shortest", "-movflags", "+faststart",
      outFile,
    ]);
  }

  const span = usable[usable.length - 1].ts;
  console.log(`frames captured : ${usable.length}  (span ${span.toFixed(2)}s, ${(usable.length / span).toFixed(1)} fps avg)`);
  console.log(`silent video    : ${silent}`);
  if (audioFile) console.log(`final video     : ${outFile}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
