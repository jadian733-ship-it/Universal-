# UNIVERSAL — Testing, Architecture & Android Packaging Notes

## Architecture Overview
- **Runtime**: React 19 + TypeScript + Vite + Tailwind CSS v4 (runs in-browser on port 3000 with full local persistence).
- **Decoupled Narrative Engine (`src/game/engine.ts`)**: Pure functions for player name sanitization/interpolation, condition evaluation, choice effects & relationship clamping, clue/CG unlock tracking, ending computation, save serialization, and story graph validation.
- **Story Data (`src/game/story/*.ts`)**: Modular files for `prologue`, `chapter1`, `chapter2`, `chapter3`, `chapter4`, `chapter5`, assembled in `src/game/story/index.ts`.
- **Persistence**: `localStorage` stores settings, auto-save (`slot 0`), 6 manual save slots (`slots 1–6`), unlocked CGs, reached chapters, and unlocked endings.

## Automated Tests
Run unit tests & story-graph integrity verification anytime:
```bash
npx --yes tsx --test src/game/engine.test.ts
```

## Local Web Run & Build
```bash
npm install
npm run build
```

## Porting to Ren'Py & Android (External Workflow)
Because the AI Studio container cannot install the Ren'Py SDK or build signed `.apk` / `.aab` binaries:
1. Export each story array in `src/game/story/*.ts` directly into `game/scripts/prologue.rpy` through `chapter5.rpy` using `define e = Character("Ethan Cole", color="#60a5fa")` etc.
2. Convert `src/assets/images/*.jpg` into `game/images/bg_*.jpg` and render static PNGs from `CharacterPortrait.tsx` (at `720×1000` transparent) into `game/images/characters/`.
3. Record or export the synthesized music loops from `src/game/audio.ts` to `.ogg` files under `game/audio/`.
4. Open the project in Ren'Py Launcher (`8.x`), configure Android SDK/JDK via *Build Packages -> Install Android Support*, and generate an `.aab` / `.apk` bundle.
