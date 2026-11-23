# OpenCode on Windows — setup sheet / إعداد OpenCode على ويندوز

One page to get from a fresh Windows machine to a working `opencode` command,
and to fix the four messages that stop most people on the way.

---

## 0. Before you start

Open **Windows Terminal** and pick **PowerShell**. Run these three checks:

| Check | Command | What you want |
| --- | --- | --- |
| Node installed | `node -v` | `v20` or newer |
| npm installed | `npm -v` | any number |
| Nothing old | `where.exe opencode` | no output, or one path you recognise |

If `node` is missing, install **Node.js LTS** from <https://nodejs.org> first.
The npm route needs it. The standalone route below does not.

---

## 1. Pick a route

### Route A — npm (recommended)

```powershell
npm install -g @opencode/cli
```

- Needs Node.js LTS, which already includes npm.
- Files land in the folder printed by `npm config get prefix`, usually
  `C:\Users\<you>\AppData\Roaming\npm`.
- The command that appears is `opencode.exe` plus two shims
  (`opencode.cmd`, `opencode.ps1`).

### Route B — standalone zip (no Node.js)

1. Download **Windows x64** from <https://opencode.ai/docs/>.
2. Unzip it to a folder you will not move, for example `C:\tools\opencode`.
3. Add that folder to your **user** PATH.
4. **Close every terminal window** and open a new one.

> `winget`, Scoop and Chocolatey are **not** supported. npm and the standalone
> zip are the only two documented routes — if a package manager install fails,
> that is expected, not your mistake.

---

## 2. Prove it worked

```powershell
opencode --version
```

A **2.x** number means you are on the current version. A **1.x** number means an
older copy is still first on your PATH — see the last row of the table below.

---

## 3. Error → fix

| Message | Cause | Fix |
| --- | --- | --- |
| `npm.ps1 cannot be loaded because running scripts is disabled on this system` | PowerShell execution policy blocks the `.ps1` shim | Use `npm.cmd install -g @opencode/cli` instead. No policy change needed |
| `'opencode' is not recognized as an internal or external command` | npm's bin folder is not on your PATH | `npm config get prefix`, add that folder to **user** PATH, then **reopen** the terminal |
| `opencode --version` prints `1.x` | The old V1 package `opencode-ai` is still installed | `npm uninstall -g opencode-ai`, then `npm install -g @opencode/cli`, reopen the terminal |
| The command opens a different app | Another `opencode.exe` sits earlier on PATH | `where.exe opencode` lists them in order; remove or rename the wrong one |

**PATH changes never apply to a terminal window that is already open.** This
single fact explains most "I installed it but it still says not found" reports.

---

## 4. First run

```powershell
mkdir C:\code\scratch
cd C:\code\scratch
opencode
```

Then, inside the interface:

1. Press `/` and choose `/connect` to add a model provider.
2. Ask one small question, such as *"what files are in this folder?"*
3. Use `Ctrl` + `X` then `U` to undo anything you did not want.

A scratch folder matters: the agent can edit files. Never point it at a folder
you could not restore from a backup.

---

## 5. Keep it current, or remove it

```powershell
npm install -g @opencode/cli    # update: run the same install command again
opencode uninstall --dry-run    # preview what removal would delete
opencode uninstall              # confirm removal
```

Removal keeps your sessions and configuration. If you want those gone too, delete
the paths printed by `opencode debug paths` after uninstalling.

---

## 6. Ten-minute checklist

- [ ] Windows Terminal installed (better than the old console window)
- [ ] `node -v` and `npm -v` both answer
- [ ] `npm install -g @opencode/cli` finished without an error
- [ ] New terminal opened after installing
- [ ] `opencode --version` prints `2.x`
- [ ] Scratch folder created
- [ ] `opencode` starts inside the scratch folder
- [ ] Model connected with `/connect`
- [ ] `Ctrl` + `X` then `U` tested once, deliberately

All nine ticked? You are ready to use it on real work.
