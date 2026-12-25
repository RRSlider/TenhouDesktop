# Tenhou Desktop

[Download Linux or Windows builds](https://github.com/RRSlider/TenhouDesktop/releases/latest)

An unofficial, AI-assisted desktop launcher for [Tenhou (天鳳)](https://tenhou.net/4/). Includes a styled entry screen and fullscreen controls. **Internet access is required.** The game runs on Tenhou’s site. This is an independent project with no bundled account or game assets.

## Launch
Extract the entire archive. Keep the _internal directory next to the executable. A separate Python installation is unnecessary.

- **Windows x64** — Open TenhouDesktop.exe.
- **Linux x86-64** — Run `./TenhouDesktop` from the extracted folder. Built on Ubuntu 24.04. Qt WebEngine requires a graphical desktop and standard system libraries including NSS, ALSA and XCB.

Tenhou Desktop extends the site’s background into the margins of wide or tall windows, keeping the original 4:3 play area and controls at their intended proportions. It adapts as you resize the window or toggle fullscreen.

F11 toggles fullscreen. Ctrl+R asks before reloading. The window opens immediately and remembers its last windowed size and position. Choose **Manual login** to stop automation and use the website directly. After 35 seconds the launcher leaves the page open for manual recovery. The launcher tries to dismiss the initial welcome screen. You choose how to sign in.

## What the launcher adds

![Linux launcher showing the guest and account choices before sign-in](docs/tenhou.png)

The desktop window adds a title bar with fullscreen controls and styles the account choices. Tenhou provides the game, account management and matchmaking. Changes to the live site may affect the styling or welcome screen behavior. If the entry screen stops working, open [Tenhou in a browser](https://tenhou.net/4/).

## Run from source

On Linux with Python 3, run these commands from this folder.

    python3 -m venv .venv
    .venv/bin/python -m pip install -r requirements.txt
    .venv/bin/python tenhou.py

An optional `icon.ico` beside `tenhou.py` sets the window icon.
