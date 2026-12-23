# Tenhou desktop launcher

AI-assisted, unofficial Python and Qt WebEngine wrapper for https://tenhou.net/4/. The game runs online. This launcher is independent of Tenhou. It attempts to dismiss the initial welcome screen, styles the account choices and leaves sign-in to you. No account or game assets are included. An optional icon.ico beside tenhou.py sets the window icon.

On Linux with Python 3, run these commands from this folder.

    python3 -m venv .venv
    .venv/bin/python -m pip install -r requirements.txt
    .venv/bin/python tenhou.py

F11 toggles fullscreen. Ctrl+R reloads the page and can interrupt play.
