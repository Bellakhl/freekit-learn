# OpenCode on Windows — the 78-second motion video

Everything here produces the video from plain text. No screen recorder, no editor,
no manual syncing.

```
motion/
  01-opencode-windows.html      the English animation (open it to preview)
  01-opencode-windows-ar.html   the Arabic animation, mirrored right-to-left
  audio/                        the voiceover: script + generated MP3s
  render/                       the renderer (Playwright, headless Chrome)
  out/                          finished videos land here
```

---

## Watch them

- `out/opencode-windows-en.mp4` — English text, English narration
- `out/opencode-windows-ar.mp4` — Arabic text, Arabic narration

Both are 1920x1080, 30 fps, 79 s, H.264 with stereo audio, ~2.5 MB, and ready to
upload as-is.

(You can also open either `.html` file in a browser and press `Space` — that is the
live preview with no sound.)

---

## How the voice was made

The narration is generated, not recorded. `audio/make_voiceover.py` holds the
script as a list — one entry per scene, each with its own time window taken from
the animation.

It does three things:

1. speaks each line with a neural voice (`en-US-GuyNeural`, `ar-EG-SalmaNeural`)
2. **checks the line fits its scene** — if it runs long, it raises the speaking
   rate until it does, and tells you the rate it used
3. lays the clips onto a silent 78-second timeline and normalises the loudness

Current result — every line fits, nothing overlaps:

| Scene | Slot | English | Arabic |
| --- | --- | --- | --- |
| Hook | 5.5 s | 4.15 s | 5.50 s |
| What it is | 11.7 s | 9.36 s | 11.35 s |
| Two checks | 11.5 s | 11.11 s | 10.92 s |
| The command | 13.5 s | 12.14 s | 12.82 s |
| Error one | 13.5 s | 12.12 s | 13.06 s |
| Error two | 13.5 s | 12.43 s | 13.46 s |
| Outro | 5.3 s | 3.89 s | 4.97 s |

### Change a line

Open `audio/make_voiceover.py`, find the scene's `"en":` text, rewrite it, save.
Then, in the terminal:

```
cd content-kit/motion/audio
python make_voiceover.py
cd ../render
node render.mjs ../01-opencode-windows.html --audio ../audio/voiceover-en.mp3 --out ../out/opencode-windows-en.mp4
```

Both files are rebuilt in about two minutes.

### Change the voice

In `make_voiceover.py`, edit `VOICES`. Run `python -m edge_tts --list-voices` to
see every available voice. `sample-*.mp3` in the same folder lets you compare
before committing.

---

## How the video is made

`render/render.mjs` opens the animation in a headless Chrome, starts it, and
records through DevTools — every frame arrives with a timestamp, so picture and
voice line up exactly, with none of the drift a screen recorder gives you.

It then re-times the frames to a constant 30 fps, encodes H.264, and attaches the
voice track. The frame stream is fast (60 fps) wherever something moves and stops
during still moments, which is why the raw capture is only ~800 frames.

First-time setup, already done on this machine:

```
cd content-kit/motion/render
npm install
npx playwright install chromium
```

---

## Arabic

`01-opencode-windows-ar.html` is the Arabic cut. Every card is translated, the
whole layout is mirrored right-to-left, and the connecting arrows point left.
Timings are identical, so it uses the same slots and the same render command:

```
cd content-kit/motion/render
node render.mjs ../01-opencode-windows-ar.html --audio ../audio/voiceover-ar.mp3 --out ../out/opencode-windows-ar.mp4
```

Three deliberate exceptions to the translation:

- **Commands and paths** (`npm install -g @opencode/cli`, `C:\code`) stay
  left-to-right — marked `dir="ltr"` so the punctuation doesn't jump.
- **The PowerShell error** stays in verbatim English, because that is exactly
  what the viewer's own screen will show them.
- **`PATH`** stays as `PATH` — it is the name of the Windows setting.

### Checking before a full render

Screenshots without waiting 80 seconds:

```
node check.mjs ../01-opencode-windows-ar.html 12 25 40 53 68 76
```

Output lands in `check/<file-name>/t<seconds>.jpg`.

---

## The old manual route (still works)

Open the HTML, press `F` for fullscreen, `Win`+`Alt`+`R` to record with Xbox Game
Bar, `Space` to play. Slower and drifts out of sync, but fine for a quick capture
or a screenshot.

`#t=48` at the end of the address freezes on the error-one scene — handy for
stills.
