# Recording kit — Lesson 1: Install OpenCode on Windows

Video length target: **5 minutes**. One take. No editing needed.
Read this once before recording, then keep it on a second screen or print it.

---

## 0. Before you hit record (10 minutes)

### The problem with your current PC

Your machine already has an old OpenCode installed:

```
opencode-ai@1.17.11   ← the old V1 package
```

If you record the install there, viewers will see `opencode --version` print
`1.x`, which contradicts the lesson. Pick one:

| Option | How |
| --- | --- |
| **A. Clean it first** | Run `npm uninstall -g opencode-ai`, close the terminal, then record. The install you show will be real |
| **B. Windows Sandbox** (cleanest) | Windows Pro/Enterprise: search "Windows Sandbox" in the Start menu. A fresh Windows opens, nothing installed. Record inside it |
| **C. Second PC / laptop** | Same idea, if you have one |

Option A is fine. Do it the day you record, not before — you want the install to
be the first time it runs.

### Screen setup

- [ ] Resolution **1920×1080**, display scaling 100%
- [ ] Terminal font size **18–20** — readable on a phone
- [ ] Terminal window maximised, light or dark theme (either is fine, be consistent)
- [ ] Notifications off: **Win + N** → Do not disturb
- [ ] Close every tab you would not show your family — bookmarks bar included
- [ ] Record in `C:\code\scratch`, **not** in your projects folder
- [ ] Have the commands below open on your phone or a second screen

### Recording tool

`Win` + `Alt` + `R` (Xbox Game Bar) records the active window with no install.
For a cleaner result and a visible cursor highlight, use **OBS Studio** (free).

Test 20 seconds first, watch it back, check the text is readable. Then delete the
test and record for real.

---

## 1. Script — word for word

Timings are targets, not rules. Speak at your normal speed; if you finish at 4:30
that is better than 5:20.

### 0:00 — Hook (15 seconds)

> "By the end of this video, 'opencode' will be running on your Windows machine —
> and you'll know how to fix the two errors that stop almost everyone on the way.
> No editing skills needed, just follow along."

**On screen:** the terminal, empty, cursor blinking. Nothing else yet.

### 0:15 — What it actually is (20 seconds)

> "OpenCode is an open-source coding agent. It runs in your terminal, reads the
> files in a folder, and edits them when you ask. The app is free — but it needs
> a model account to think, and I'll connect one at the end."

**On screen:** stay in the terminal. Do not switch to a browser slide.

### 0:35 — Check what you have (25 seconds)

> "First, two checks. Type `node -v`. You want version 20 or newer. Then `npm -v`.
> If either one is missing, install Node.js LTS from nodejs.org — the installer
> includes npm, so it's one download."

**Type:**

```powershell
node -v
npm -v
```

**Say the numbers you see out loud.** It proves the check is real.

### 1:00 — Install (30 seconds)

> "One command installs it."

**Type:**

```powershell
npm install -g @opencode/cli
```

> "The `-g` means global: install it once, use it in every folder. Give it a
> minute, and ignore the progress lines."

**On screen:** let the install finish. Do not talk over silence — pause, then
continue when the prompt returns.

### 1:30 — Prove it (20 seconds)

> "Now the important part: close this window and open a new terminal. If you skip
> this, the command won't be found — and that's the number one reason people think
> the install failed."

**Close the window. Open a new one. Then type:**

```powershell
opencode --version
```

> "You want a number starting with 2. If you see 1, you have an older copy
> installed — that's the last fix in this video."

### 1:50 — Error 1: the blocked script (40 seconds)

> "Error number one. On some machines PowerShell refuses to run npm at all and
> says: 'npm.ps1 cannot be loaded because running scripts is disabled on this
> system.'"

**On screen:** show the error (if you cannot reproduce it, read it from a note
card — do not fake the terminal output).

> "You have two choices. The safe one: type `npm.cmd` instead of `npm`. Same
> installer, different file, and PowerShell's restriction doesn't apply to it.
> The other option is changing the system execution policy — I'd leave that alone
> unless you know why you need it."

**Type:**

```powershell
npm.cmd install -g @opencode/cli
```

### 2:30 — Error 2: command not found (40 seconds)

> "Error number two: 'opencode' is not recognized. This means the folder where npm
> puts its programs isn't on your PATH. Find it with this."

**Type:**

```powershell
npm config get prefix
```

> "You'll get something like `C:\Users\you\AppData\Roaming\npm`. Copy that path,
> open the Start menu, search 'environment variables', open 'Edit environment
> variables for your account', select Path, click Edit, click New, paste the path,
> click OK three times."

**On screen:** do it live, slowly. This is the part people rewind.

> "Now close every terminal window and open a new one. PATH changes never apply to
> a window that's already open. That one sentence saves people an hour."

**Type:**

```powershell
opencode --version
```

### 3:10 — First run (40 seconds)

> "Let's actually use it. I'll make a scratch folder — not a real project, because
> the agent can edit files."

**Type:**

```powershell
mkdir C:\code\scratch
cd C:\code\scratch
opencode
```

> "This is the interface. It opened in the folder I started it from — that folder
> is the whole world it can see."

### 3:50 — Connect a model (30 seconds)

> "Nothing works until a model is connected. I press slash, choose connect, and
> sign in with a provider I already use. You can use a paid account or a free
> tier — the app itself doesn't care."

**On screen:** press `/`, highlight `/connect`. Pause on the provider list for two
seconds so people can read it.

### 4:20 — The safety net (30 seconds)

> "One habit before you let it touch real work: `Ctrl` + `X`, then `U` undoes the
> last message and everything it did after it. Try it once on purpose, so you know
> where it is before you need it."

**On screen:** press `Ctrl+X`, then `U`.

### 4:50 — Close (20 seconds)

> "Install, verify, two fixes, and your first session. The written version of this
> lesson, plus a setup sheet with the exact error messages, is linked below.
> Next video: connecting a free model, step by step."

**On screen:** end card. Do not add music at the last second; silence is fine.

---

## 2. Commands — copy them now, not live

```powershell
node -v
npm -v

npm install -g @opencode/cli

# close the terminal, open a new one
opencode --version

# if PowerShell blocks npm:
npm.cmd install -g @opencode/cli

# if "opencode" is not recognised:
npm config get prefix
# add that folder to your user PATH, then reopen the terminal

# if the version prints 1.x:
npm uninstall -g opencode-ai
npm install -g @opencode/cli

# first run
mkdir C:\code\scratch
cd C:\code\scratch
opencode
```

---

## 3. Shot list

| Time | Screen | Action | Must be readable |
| --- | --- | --- | --- |
| 0:00 | Terminal, empty | Hook | — |
| 0:35 | Terminal | `node -v`, `npm -v` | version numbers |
| 1:00 | Terminal | Install command, full output | the command line |
| 1:30 | Terminal (new window) | `opencode --version` | `2.x` |
| 1:50 | Terminal | Blocked-script error + `npm.cmd` fix | the error text |
| 2:30 | Terminal → Environment Variables dialog | `npm config get prefix`, paste into PATH | the Path list |
| 3:10 | Terminal | `mkdir`, `cd`, `opencode` | the interface opening |
| 3:50 | OpenCode | `/` → `/connect` | the provider list |
| 4:20 | OpenCode | `Ctrl+X` then `U` | the undo happening |
| 4:50 | End card | Say the next video topic | — |

Two rules while recording:

1. **Move the mouse slowly.** Half speed feels right on video.
2. **Pause one second before and after each command.** That gap is what makes the
   video editable later without cutting anything.

---

## 4. Upload details

### Title

> Install OpenCode on Windows (2026) — and fix the 2 errors everyone hits

### Description

```
Install OpenCode on Windows, start to finish, with the two errors that stop most
people: the blocked PowerShell script, and "opencode is not recognized".

Written lesson (English + Arabic):
https://freekit-learn.netlify.app/en/tutorials/opencode-windows-install/

Free setup sheet (all commands + error fixes):
https://freekit-learn.netlify.app/templates/opencode-windows-setup.md

Chapters:
0:00 What this covers
0:35 Check Node.js and npm
1:00 Install
1:30 Verify the version
1:50 Fix: npm.ps1 cannot be loaded
2:30 Fix: opencode is not recognized
3:10 First run
3:50 Connect a model
4:20 Undo a change
4:50 What's next

Official docs: https://opencode.ai/docs/
```

### Tags

```
opencode, opencode install windows, opencode ai, ai coding agent, coding agent
windows, npm install opencode, opencode tutorial, free coding tools,
install opencode windows 11
```

### Thumbnail

- Text: **"OpenCode on Windows"** on line one, **"2 errors fixed"** on line two
- Dark background, big white text, no screenshot clutter
- Maximum 4 words on screen — it is read at phone size

### After upload

- [ ] Add to a playlist called **OpenCode**
- [ ] Pin a comment: *"Errors? Tell me the exact message and I'll answer."*
- [ ] Add an end screen pointing at the next video
- [ ] Send me the link — I'll embed it in the lesson page

---

## 5. The one thing that decides whether this works

Not the editing. **The first 15 seconds.** If the viewer does not know they will
end up with a working install by the end of the video, they leave.

Say the hook exactly once, clearly, before you touch the keyboard.
