# Motion graphics kit — Video 1: OpenCode on Windows

Format: **75-second animated overview**. Not a screen recording.
The written lesson carries the click-by-click; the video carries the *shape* of
the process and the two errors.

Why this split: an animated fake terminal loses trust, but an animated overview
followed by a written page is honest, fast to produce, and reuses the same script
across every lesson.

---

## 1. Style kit — build this once, reuse forever

| Element | Value |
| --- | --- |
| Canvas | 1920 × 1080, 30 fps |
| Background | `#0B1020` (near-black, slightly blue) |
| Primary (brand) | `#4F46E5` |
| Secondary | `#818CF8` |
| Success | `#10B981` |
| Error | `#F43F5E` |
| Text | `#FFFFFF` primary, `#94A3B8` secondary |
| Font | **Inter** (SemiBold for headings, Regular for body). Free on Google Fonts |
| Safe margin | keep all text inside a 120 px border |
| Corner radius | 16 px on every card, consistently |

Rules that make it look professional instead of amateur:

1. **Two fonts weights only.** SemiBold and Regular. No third.
2. **One accent per scene.** A scene is either brand-coloured or error-coloured, never both.
3. **Text appears, never spins.** Fade + 20 px rise, 0.3 s. That's the whole animation vocabulary.
4. **Nothing moves while the voice is explaining.** Hold still for the sentence; animate between sentences.
5. **Same transition everywhere:** 0.25 s cross-fade. No wipes, no zooms.

---

## 2. Assets to build first (2 hours, reused in every video)

Build these once as separate projects and copy them into each new video:

| Asset | Length | What it is |
| --- | --- | --- |
| **Intro** | 3 s | Brand dot expands → "FreeKit" wordmark → fades |
| **Outro** | 6 s | "Full written lesson + free file" + URL + next video title |
| **Code card** | — | Rounded dark card, monospace text, one highlighted line |
| **Step card** | — | Numbered circle + one line of text, brand colour |
| **Error card** | — | Same as code card but rose border and a ✕ |
| **Success card** | — | Same as code card but green border and a ✓ |
| **Arrow** | — | Thin 2 px arrow, animates along its path in 0.4 s |

That's the whole look. Every future video is these seven pieces rearranged.

---

## 3. Storyboard — 75 seconds, 7 scenes

Voice lines are written to be read once, slowly. ~2.5 words per second.

### Scene 1 — Hook (0:00–0:06)

**On screen:** black. Text fades in, one line at a time:
```
Install OpenCode
on Windows
```
Then small, secondary: `in four commands`

**Voice:** "Four commands, and OpenCode runs on your Windows machine. Two errors
will try to stop you — I'll show both."

**Animation:** fade + rise, 0.3 s each line. Nothing else moves.

---

### Scene 2 — What it is (0:06–0:18)

**On screen:** three rounded cards appear left to right:
`FOLDER` → `MODEL` → `EDIT`

**Voice:** "It's a coding agent that lives in your terminal. It reads the folder
you start it in, sends what it needs to a model, and edits the files when you
ask."

**Animation:** cards fade in 0.4 s apart, thin arrows draw between them.

---

### Scene 3 — Two checks (0:18–0:30)

**On screen:** two code cards side by side:
```
node -v        npm -v
```
Then each flips to a green ✓ with `20+` and `11+`.

**Voice:** "Two checks before anything else. Node, version twenty or newer. npm,
which comes with it."

**Animation:** cards in, then the ✓ scale-pops to 1.05 and settles. One pop only.

---

### Scene 4 — The one command (0:30–0:44)

**On screen:** a single centred code card, large type:
```
npm install -g @opencode/cli
```
Then it slides up and a second card appears:
```
opencode --version     →     2.4.0  ✓
```

**Voice:** "One command installs it globally. Then close the terminal, open a new
one, and check the version. You want a two."

**Animation:** command card in, hold 4 s, slide up out of frame, second card in.

---

### Scene 5 — Error 1 (0:44–0:58)

**On screen:** error card with rose border:
```
✕  npm.ps1 cannot be loaded
   because running scripts is disabled
```
It dims to 40 % opacity and a green card slides over it:
```
✓  npm.cmd install -g @opencode/cli
```

**Voice:** "Error one. PowerShell blocks the script that runs npm. Don't change
your system policy — just type `npm.cmd` instead. Same install, no permission
needed."

**Animation:** error card in, dim, success card slides up over it in 0.3 s.

---

### Scene 6 — Error 2 (0:58–1:12)

**On screen:** a simple three-part diagram:
```
npm folder  ──►  PATH  ──►  terminal
```
The arrow to `terminal` is red and broken. Then PATH lights up green and the arrow
becomes solid.

**Voice:** "Error two. The folder where npm puts its programs isn't on your PATH.
Add it, then reopen the terminal — a window that's already open never sees the
change."

**Animation:** diagram draws left to right; the broken arrow flickers once; then
the green fix.

---

### Scene 7 — Outro (1:12–1:20)

**On screen:** your outro asset:
```
Full written steps + free setup sheet
freekit-learn.netlify.app
Next: connect a free model
```

**Voice:** "Written steps and a free setup sheet are linked below. Next video:
connecting a free model."

**Animation:** fade in, hold, no movement. Let it sit for 3 seconds before cutting.

---

## 4. Honest constraint — read this before you animate

An install tutorial needs **proof**. Add one 4-second real screen clip if you can:

> After Scene 4, insert a real 4-second capture of `opencode --version` printing
> `2.x` in your terminal. Blur nothing else. No narration over it.

That single real frame is what stops the video feeling like an advert. If you
don't have it, the animated version still works — it's just less convincing.

---

## 5. Production steps (CapCut desktop — free, no watermark)

1. New project → **1920 × 1080**, 30 fps.
2. Set the background to `#0B1020` as a solid colour layer on the bottom track.
3. Build **one scene at a time** in a separate project, export the scene as its own
   clip, then assemble all seven in a master project. Editing a 7-scene timeline in
   one go is where beginners lose a day.
4. Text: add → set Inter → size 96 for headings, 44 for body → animate **In: Fade
   Up**, 0.3 s → disable any preset that adds spin or bounce.
5. Cards: rectangle shape → radius 16 → fill `#111A33` → border 2 px in the accent
   colour for error/success variants.
6. Record voice **after** the visuals are locked, one scene at a time, then align.
   Reading to a finished picture is far easier than the reverse.
7. Export: **H.264, 1080p, 30 fps, 16:9, high quality**.

**Canva alternative:** faster for text cards but weaker keyframes — fine for Scenes
1, 3, 7; you'll fight it on Scenes 5 and 6.

---

## 6. Upload details

**Title**
```
Install OpenCode on Windows — 4 commands (and the 2 errors)
```

**Description**
```
A 75-second overview of installing OpenCode on Windows, including the two errors
that stop most people: the blocked PowerShell script, and "opencode is not
recognized".

Full written lesson (English + Arabic):
https://freekit-learn.netlify.app/en/tutorials/opencode-windows-install/

Free setup sheet with every command and fix:
https://freekit-learn.netlify.app/templates/opencode-windows-setup.md

Official docs: https://opencode.ai/docs/
```

**Tags**
```
opencode, install opencode windows, opencode ai, ai coding agent, motion graphics
tutorial, npm install, powershell, coding tools
```

**Thumbnail:** black background, white text `OpenCode on Windows`, second line in
brand indigo `4 commands`, small rose `✕ 2 errors` in the corner. Four words max.

---

## 7. What to send me

1. The video link (YouTube, unlisted is fine)
2. Any scene where the animation didn't match this storyboard — I'll adjust the
   script so the written lesson and the video agree

Then I embed it in the lesson page and the card becomes a real player.
