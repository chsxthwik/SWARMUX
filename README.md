<p align="center"><img src="app/assets/icons/swarmux-ui-icon-clean.svg" width="112" alt="SWARMUX logo"></p>

<h1 align="center">SWARMUX</h1>

<p align="center">A native, GPU-drawn home for your terminals and coding agents.<br>See at a glance which agent needs you. Close the window and everything keeps running.</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/swarmux-light.png">
    <img src=".github/assets/swarmux-dark.png" alt="The SWARMUX window. Left: four spaces and the agents list, grouped into Needs you, Done, Working and Idle. Middle: a coding agent above a shell. Right: the Changes panel with a diff and a commit box.">
  </picture>
</p>

## Install

**Windows** (PowerShell, x64, Windows 10 1803 or newer):

```powershell
irm https://chsxthwik.github.io/SWARMUX/app/install.ps1 | iex
```

**Linux** (x86_64 or ARM64, with a desktop session and Vulkan):

```sh
curl -fsSL https://chsxthwik.github.io/SWARMUX/app/install.sh | sh
```

The installer puts the app in your user folder (no admin needed), adds it to the Start menu or your apps, and installs the core (`hc`) if it is missing. Updates download in the background and apply when you restart the app; your terminals keep running.

## What you get

- **Spaces, tabs and splits.** A space per project or machine; split any tab into terminals or panels.
- **Agents at a glance.** Start Claude Code, Codex, OpenCode, pi and others from the + menu. Agents that report their status show as working, blocked, done or idle, with a sound and a notification when one needs you.
- **Terminals that outlive the window.** They run in `swarmux-core`, so closing or updating the app never ends them. After a reboot, every pane comes back in its last folder.
- **Files and changes beside your terminals.** Two optional panels: the folder you're in as a tree with highlighted previews, and what your agents changed, every file with its diff and a commit box.
- **Other machines.** Add an SSH host or WSL distro and its spaces run there.
- **Make it yours.** Themes, fonts, keys, layouts and JavaScript mods, all plain files that reload live.
- **Private.** No telemetry, no account. It only goes online to check GitHub for updates.

## SWARMUX 98

One of the built-in layouts takes the same workspace back to 1998. Every terminal is a window with a title bar, your spaces are folders on the desktop, the taskbar tray shows what each agent is doing, and an assistant in the corner tells you when one is waiting. There is a Start menu, a Run box, Mines and Solitaire.

<p align="center"><img src=".github/assets/swarmux-98.gif" width="800" alt="SWARMUX 98 starting up: a boot screen, a Welcome dialog, then a desktop where each terminal is a window. An assistant says an agent in another space is waiting; one click on Take me there opens it."></p>

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> to step through the layouts, or pick *Layout: SWARMUX 98* in the command palette (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>). Log Off takes you back.

## Repository

| Folder | What it is |
|---|---|
| [`app/`](app) | The desktop app (`swarmux`): Rust + GPUI. [README](app/README.md) |
| [`core/`](core) | The terminal runtime (`swarmux-core`, alias `hc`). [README](core/README.md) |

Build from source with Rust 1.95 and Zig 0.16:

```sh
git clone --recurse-submodules https://github.com/chsxthwik/SWARMUX.git
cd SWARMUX/core && cargo build --release
cd ../app && cargo build --release
```

Releases are built by [GitHub Actions](.github/workflows/release.yml) from tagged source.

## Credits and license

Licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE).

Made by **QUANTUM**.
