# Motion videos for the lessons

Everything here produces the videos from plain text. No screen recorder, no
editor, no manual syncing.

```
motion/
  01-opencode-windows.html      01 English animation
  01-opencode-windows-ar.html   01 Arabic animation (right-to-left)
  02-opencode-basics.html       02 English animation
  02-opencode-basics-ar.html    02 Arabic animation (right-to-left)
  03-first-web-page.html        03 English animation
  03-first-web-page-ar.html     03 Arabic animation (right-to-left)
  audio/
    videos/<id>.json            one narration line per scene, EN + AR
    voiceover.py                speaks the lines, fits them, builds the track
    make_samples.py             voice auditions
  render/
    render.mjs                  HTML -> MP4, frame-accurate
    check.mjs                   screenshots of chosen moments
  out/                          finished videos land here
```

---

## The videos

| # | Lesson | Files | Length |
| --- | --- | --- | --- |
| 01 | `opencode-windows-install` | `out/opencode-windows-en.mp4`, `-ar.mp4` | 79 s |
| 02 | `opencode-basics` | `out/opencode-basics-en.mp4`, `-ar.mp4` | 79 s |
| 03 | `first-web-page` | `out/first-web-page-en.mp4`, `-ar.mp4` | 79 s |

All four are 1920x1080, 30 fps, H.264 with stereo audio, ~2.2 MB, and ready to
upload as-is. Open any `.html` file in a browser and press `Space` for a silent
preview.

**English only from video 04 onward.** The Arabic cuts of 01–03 stay as they are;
the pipeline no longer builds them unless a spec asks for it.

---

## Voiceover

The narration is generated, not recorded. Each video has a spec in
`audio/videos/<id>.json`: one entry per scene, with the scene's time window and
the English line.

`audio/voiceover.py` does three things:

1. speaks each line with a neural voice (`en-US-GuyNeural`)
2. **checks the line fits its window** — if it runs long, it raises the speaking
   rate until it does, and prints the rate it used
3. lays the clips onto a silent timeline and normalises the loudness

```
cd content-kit/motion/audio
python voiceover.py 02-opencode-basics
```

Output: `voiceover-<id>-en.mp3`, plus one file per scene under
`segments/<id>/en/` (handy if you ever want to edit in CapCut).

If a line keeps needing more than about 10% speed-up, it is too long — shorten
the sentence in the JSON rather than letting it sound rushed.

### Adding Arabic back for one video

Add `"langs": ["en", "ar"]` to that spec. It needs an `ar` line per scene and an
`ar` voice in `voices`; a separate `-ar.html` animation is what makes the video
Arabic, since the visuals are rebuilt rather than dubbed.

### Change a line

Edit the `en` string in `videos/<id>.json`, then re-run the voiceover and the
render (two commands, about two minutes).

### Change the voice

Edit `voices` in the JSON. `python -m edge_tts --list-voices` lists everything
available; `make_samples.py` generates auditions.

---

## Rendering

`render/render.mjs` opens the animation in headless Chrome, starts it, and records
through DevTools. Every frame arrives with a timestamp, so picture and voice line
up exactly — no drift, unlike a screen recorder.

```
cd content-kit/motion/render
node render.mjs ../02-opencode-basics.html --audio ../audio/voiceover-02-opencode-basics-en.mp3 --out ../out/opencode-basics-en.mp4
```

It re-times the frames to a constant 30 fps, encodes H.264, and attaches the
voice track. The capture runs at 60 fps wherever something moves and stops during
still moments, which is why the raw frame count is only ~700.

Poster image for the site player:

```
ffmpeg -ss 3.2 -i ../out/opencode-basics-en.mp4 -frames:v 1 -vf scale=1280:720 ../../public/videos/opencode-basics-en.jpg
```

First-time setup, already done on this machine:

```
cd content-kit/motion/render
npm install
npx playwright install chromium
```

### Checking before a full render

```
node check.mjs ../02-opencode-basics-ar.html 3 10 25 38 50 64 74
```

Screenshots land in `check/<file-name>/t<seconds>.jpg`.

---

## Arabic (paused)

Not part of the workflow for now — kept so the three existing Arabic cuts can be
rebuilt or fixed. A new video is English only unless you say otherwise.

The `-ar.html` files are real rebuilds, not dubs: every card is translated, the
layout is mirrored right-to-left, and the connecting arrows point left. Timings
are identical, so the Arabic voice track drops straight in.

Three deliberate exceptions:

- **Commands, paths and key sequences** (`npm install -g @opencode/cli`,
  `C:\code`, `Ctrl` + `X`) stay left-to-right, marked `dir="ltr"`.
- **HTML tags too.** Without `dir="ltr"`, the bidi algorithm turns
  `<!doctype html>` into `<doctype html!>`.
- **The PowerShell error** stays in verbatim English — that is exactly what the
  viewer's own screen will show.
- **`PATH`** stays as `PATH` — it is the name of the Windows setting.

---

## The old manual route (still works)

Open an HTML file, press `F` for fullscreen, `Win`+`Alt`+`R` to record with Xbox
Game Bar, `Space` to play. Slower and drifts out of sync, but fine for a quick
capture or a screenshot.

`#t=48` at the end of the address freezes on that second — handy for stills.
