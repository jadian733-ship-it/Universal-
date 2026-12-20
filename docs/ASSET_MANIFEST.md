# UNIVERSAL — Asset Manifest

## Generated Anime Painted Artwork (Ready)
All six raster assets were generated via the image-generation pipeline in `src/assets/images/`:
1. `universal_title_bg_1797756399447.jpg` (16:9) — Twilight school rooftop key art, contrail, bay horizon. Reused with lighting presets for `title_rooftop`, `school_rooftop`, `harbor_tower`, `cg_rooftop_dawn`.
2. `universal_hospital_room_1797756399435.jpg` (16:9) — Sunlit hospital recovery room. Reused with crop/grading for `hospital_room`, `hospital_corridor`.
3. `universal_olivia_house_1797756400560.jpg` (16:9) — Warm open-plan shared living room & kitchen. Reused for `olivia_living`, `olivia_kitchen`, `olivia_bedroom`, `family_home`.
4. `universal_school_campus_1797756399575.jpg` (16:9) — Bright high school corridor & cherry blossom view. Reused for `school_corridor`, `school_classroom`, `flight_archive`.
5. `universal_street_twilight_1797756401705.jpg` (16:9) — Rain-kissed coastal shopping street at dusk. Reused for `street_twilight`, `street_rain`, `hospital_exterior`, `harbor_diner`.
6. `universal_cg_crash_1797756401818.jpg` (16:9) — Cracked oval airplane window flashback over thunderstorm clouds (`cg_crash`).

## Consistent Character Artwork (Ready — Layered Vector Rig)
- Implemented in `src/components/CharacterPortrait.tsx`.
- Covers all **8 main characters** plus **Elena Vance**, each with distinct hairstyles, accessories, signature eye colors, **8 expressions** (`neutral`, `happy`, `annoyed`, `sad`, `surprised`, `confused`, `serious`, `embarrassed`), **4 outfit styles** (`casual`, `school`, `coat`, `hospital`), idle breathing, and blinking animations.

## Audio System (Synthesized — Real-Time Web Audio)
- Implemented in `src/game/audio.ts` with separate **Music**, **SFX/Ambience**, and **Voice Cadence** gain buses.
- **9 original looping themes**: `menu`, `hospital`, `house`, `school`, `comedy`, `mystery`, `suspense`, `emotional`, `climax`.
- **5 ambient noise beds**: `hospital`, `indoor`, `outdoor`, `school`, `rain`.
- **14 procedural SFX**: `click`, `advance`, `choice`, `door`, `footsteps`, `notification`, `glass_crack`, `thunder`, `clue`, `heartbeat`, `page_flip`, `power_out`, `save`, `ending`.

## Transparent Gaps / Pending for External Ren'Py Build
- This environment executes a **React + Vite web application** (not Python/Ren'Py SDK), so the playable build delivered here is the complete Web Edition of UNIVERSAL.
- Static raster PNG exports of each character expression sprite, full studio voiceover tracks, and expanded multi-chapter side-scenes (to reach a 70,000–90,000 word print-novel target) remain **Pending** for any future external Ren'Py/Android packaging workflow.
