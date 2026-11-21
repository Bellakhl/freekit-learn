# OpenCode starter cheat sheet / ورقة غش OpenCode

Everything on this page is taken from the official documentation at
<https://opencode.ai/docs/>. When something changes, that site wins — this sheet
is a shortcut, not a copy.

---

## 1. Install

| System | Command |
| --- | --- |
| Windows (PowerShell) | `npm install -g @opencode/cli` |
| macOS / Linux | `curl -fsSL https://opencode.ai/v2/install \| bash` |
| macOS (Homebrew) | `brew install anomalyco/tap/opencode-v2` |
| Bun | `bun install -g --trust @opencode/cli` |

No package manager? Download a standalone binary for your platform from the
install section of <https://opencode.ai/docs/>. Windows package managers other
than npm-style installs are not supported.

---

## 2. First session (five minutes)

1. Make a folder you do not mind breaking — a copy of a project, not the original.
2. Open a terminal in that folder and run:

   ```bash
   opencode
   ```

3. Press `/`, choose `/connect`, and sign in to a model provider. Nothing works
   before this step.
4. Ask one small question you can check yourself:

   ```text
   What does this folder contain, and which file is the entry point?
   ```

5. Type `@` and attach the file it named. Keep the first tasks small enough that
   you can verify the answer without trusting it.

---

## 3. Keys worth memorising

| Key | Does |
| --- | --- |
| `/` | List slash commands, keep typing to filter |
| `@` | Search and attach a file to the prompt |
| `!` | Start a shell command (empty prompt) |
| `Ctrl` + `P` | Command palette — every action on this screen |
| `Ctrl` + `X`, then `M` | Choose a model |
| `F2` | Cycle through recently used models |
| `Ctrl` + `X`, then `A` | Choose an agent |
| `Shift` + `Tab` | Cycle agents |
| `Ctrl` + `X`, then `N` | New session |
| `Ctrl` + `X`, then `L` | Go back to an existing session |
| `Ctrl` + `X`, then `U` | Undo the last message and the work after it |
| `Ctrl` + `X`, then `R` | Redo the undone work |
| `Ctrl` + `X`, then `E` | Edit the prompt in `$EDITOR` |
| `Ctrl` + `J` | New line without sending |
| `Ctrl` + `Tab` | Next tab |

`Ctrl` + `X` is the leader key. Change any of these in
`~/.config/opencode/cli.json` — see <https://opencode.ai/docs/cli/keybinds/>.

---

## 4. Commands

| Command | Purpose |
| --- | --- |
| `/connect` | Add a model provider |
| `/models` | Switch model |
| `/agents` | Switch agent |
| `/new` | Start a fresh session |
| `/sessions` | Reopen an earlier session |
| `/undo`, `/redo` | Rewind or restore work |
| `/editor` | Compose the prompt in your editor |
| `/reload` | Force a full reload of config, agents, skills |
| `/btw <question>` | Quick side question that stays out of the conversation |

From a normal terminal, without opening the interface:

```bash
opencode run "Explain this repository"   # one prompt, output to stdout
opencode mini                            # minimal interface
opencode service status                  # is the background service healthy?
```

---

## 5. Where your settings live

| What | Path |
| --- | --- |
| Global config | `~/.config/opencode/opencode.json` |
| Global CLI preferences (theme, keys) | `~/.config/opencode/cli.json` |
| Project config | `opencode.json` or `.opencode/opencode.json` next to the code |
| Sessions, logs, cache | run `opencode debug paths` |

On Windows, `~` is `C:\Users\YOURNAME`. Do not guess the rest — `opencode debug
paths` prints the real locations for your machine, including the database and
log folders.

Start every config file with the schema, so your editor validates it:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
}
```

Save the file and the change applies immediately. No restart.

---

## 6. Documentation map

| Page | Answers |
| --- | --- |
| <https://opencode.ai/docs/> | Install, download, desktop and web versions |
| <https://opencode.ai/docs/cli/> | `opencode`, `run`, `mini`, paths, uninstall |
| <https://opencode.ai/docs/cli/tui/> | Every key and interaction in the terminal |
| <https://opencode.ai/docs/cli/keybinds/> | Full list of bindings and how to change them |
| <https://opencode.ai/docs/cli/config/> | `cli.json`: themes, keys, tabs, diffs |
| <https://opencode.ai/docs/config/> | `opencode.json`: model, agents, permissions, plugins |
| <https://opencode.ai/docs/agents/> | Built-in and custom agents |
| <https://opencode.ai/docs/mcp-servers/> | Connecting outside tools |
| <https://opencode.ai/docs/troubleshooting/> | Service, logs, what to check first |
| <https://opencode.ai/docs/llms.txt> | Plain-text index of every page — fastest way to search |

Rule of thumb: if it changes the **terminal** (colours, keys), it is in
`cli.json`. If it changes **what the agent does** (models, tools, permissions),
it is in `opencode.json`.

---

## 7. Your first week

- [ ] Installed and ran `opencode` inside a scratch folder
- [ ] Connected one provider with `/connect`
- [ ] Attached a file with `@` and a line range with `#10-40`
- [ ] Ran one shell command with `!`
- [ ] Used `/undo` after a change I did not want
- [ ] Found my config path with `opencode debug paths`
- [ ] Read the TUI page once, end to end
- [ ] Wrote one custom agent or command of my own

When a step fails, check the **Troubleshooting** page before changing settings —
it tells you how to tell a client problem from a server problem, which saves the
guesswork.
