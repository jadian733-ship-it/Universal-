# UNIVERSAL — Native Ren'Py 8 Project

This folder contains a complete, ready-to-launch **Ren'Py 8.x** project mirroring the Prologue and Chapters 1–5 of **UNIVERSAL**.

## Included Systems
- Dedicated floating speaker-name plate strictly above the dialogue box (`game/screens.rpy`, `game/styles.rpy`).
- Exact signature colors for all 7 main characters (`game/characters.rpy`).
- Internal thought styling (`(parentheses)`, italic serif, muted color, speaker plate hidden).
- Whisper, Shout, Distant, Flashback, and modern Phone message screens.
- ATL stage transforms and 5-stage physical interaction sequences (`game/interactions.rpy`).
- Hidden Affinity, Trust, and Chemistry tracking displayed only inside the Journal screen.
- Complete Prologue + Chapters 1–5 scripts (`game/scripts/`).

## How to Run Locally or Build for Android (APK / AAB)
1. Download and open **Ren'Py 8.x SDK** (`https://www.renpy.org`).
2. Copy the 6 generated anime background paintings from `../src/assets/images/` into `game/images/`.
3. Add your character sprite PNGs (matching expressions such as `olivia blushing.png`, `chloe laughing.png`, etc.) into `game/images/characters/` when ready.
4. In the Ren'Py Launcher, select **Preferences → Projects Directory**, point it at the parent folder of `renpy_project`, and select **UNIVERSAL**.
5. Click **Launch Project** to play on desktop, or **Android → Build Package** to export an APK/AAB for mobile devices.
