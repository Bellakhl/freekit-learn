# How to record the animation

Open `01-opencode-windows.html` by double-clicking it. It plays in your browser —
no install, no editor, no build step.

---

## Keys

| Key | Does |
| --- | --- |
| `Space` | Play / pause |
| `R` | Restart from the beginning |
| `F` | Fullscreen (do this before recording) |
| `Esc` | Back to the start screen |

Press `F` first, then `Space`. The mouse cursor hides itself while playing, so
nothing floats across the frame.

---

## Recording it (Windows, no software needed)

1. Open the file → press `F` → you see the title card
2. Press `Win` + `Alt` + `R` to start Xbox Game Bar recording
3. Press `Space` — the animation starts
4. Speak the lines from `../01-opencode-windows-motion.md` as the scenes appear
5. When the outro has held for ~3 seconds, press `Win` + `Alt` + `R` to stop
6. The file lands in `Videos\Captures`

If you fumble a line, press `R` and start again — 78 seconds is cheap. One clean
take beats ten cut ones.

**If you'd rather not speak while animating:** record silently, then put the video
in CapCut, add the voice track, and align the narration to the timings below.
Slower to sync, but no ruined takes.

---

## Timings (for narration, or for cutting)

| Scene | Starts | Ends | Line to say |
| --- | --- | --- | --- |
| Hook | 0:00 | 0:06 | "Four commands, and OpenCode runs on your Windows machine. Two errors will try to stop you — I'll show both." |
| What it is | 0:06 | 0:18 | "It's a coding agent that lives in your terminal. It reads the folder you start it in, sends what it needs to a model, and edits the files when you ask." |
| Two checks | 0:18 | 0:30 | "Two checks before anything else. Node, version twenty or newer. npm, which comes with it." |
| The command | 0:30 | 0:44 | "One command installs it globally. Then close the terminal, open a new one, and check the version. You want a two." |
| Error one | 0:44 | 0:58 | "Error one. PowerShell blocks the script that runs npm. Don't change your system policy — just type npm.cmd instead. Same install, no permission needed." |
| Error two | 0:58 | 1:12 | "Error two. The folder where npm puts its programs isn't on your PATH. Add it, then reopen the terminal — a window that's already open never sees the change." |
| Outro | 1:12 | 1:18 | "Written steps and a free setup sheet are linked below. Next video: connecting a free model." |

---

## Checking a single scene without waiting

Add `#t=` and a number of seconds to the address:

```
...01-opencode-windows.html#t=48
```

That freezes on the error-one scene. Useful for screenshots or for checking text
before you record. Reload the page after changing the number.

---

## Making changes

Everything is plain text inside the HTML file:

- **Wording** — search for the sentence and edit it
- **Timing** — the `data-start` / `data-end` numbers on each `<section>`, and
  `data-at` on each element (seconds from the beginning)
- **Colours** — the `:root` block at the top

If a change is more than a sentence, ask me — I'll keep the timing consistent so
scenes don't collide.
