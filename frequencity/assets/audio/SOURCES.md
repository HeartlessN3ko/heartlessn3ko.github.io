# Ambience and sound-effect sources

Every file in `amb/` and `sfx/` is made only from CC0 (public domain dedication) recordings or from sound
synthesized with ffmpeg. No attribution is required, so nothing was added to `content/credits.json`.
Licences were read on each source page on 2026-11-18. The music files in this folder are Skye's own and are not
covered by the CC0 statement; the `music/` folder is listed in the Music section at the end, together with one
ambience loop whose licence is still an open question.

Licence for every source below: Creative Commons 0 — https://creativecommons.org/publicdomain/zero/1.0/

Freesound recordings were taken from the site's own high-quality MP3 preview of each sound (the download that needs
no account), then cut, mixed, levelled and re-encoded.

## Ambience loops — `amb/` (36.5 s, MP3 44.1 kHz stereo 96 kbps, about -29 to -32.5 LUFS)

**Removed 2026-11-20:** all eleven loops below were deleted at Skye's instruction, and their `ambience` references were removed from the location files. The table is kept as a record of the former sources.

Each loop is a 40.5 s stretch whose last 4 s are crossfaded into its first 4 s (equal power), with 8 ms fades at the
file ends so a player that leaves a small gap when looping does not click.

| File | Used by | Source recording | Author | Source URL |
|---|---|---|---|---|
| `amb/port.mp3` | usb-port (and the title screen) | "Pea Point, New Brunswick, Seaside ambience." (gulls, waves, distant boats) | AlexLane | https://freesound.org/people/AlexLane/sounds/530210/ |
| | | + "Water_Lapping_Windy_Day_Gore_Creek_2.wav" (water lapping), mixed 7 dB lower | DangerLaef | https://freesound.org/people/DangerLaef/sounds/692542/ |
| `amb/city.mp3` | police, museum, library, voidworks, boutique, studio, bar-street, slos-hq, club (all street views) | "City Ambience, Night" | HECKFRICKER | https://freesound.org/people/HECKFRICKER/sounds/723696/ |
| `amb/office.mp3` | slos-hq-interior, police-interior | "Room Tone Office Building Bathroom Air Conditioner Run" (air-conditioning bed) | leonelmail | https://freesound.org/people/leonelmail/sounds/366100/ |
| | | + "Office Ambience" (typing, computer hum) | BeaconStudio | https://freesound.org/people/BeaconStudio/sounds/862604/ |
| `amb/shop.mp3` | boutique-interior, studio-interior | "Room Tone Office Building Bathroom Air Conditioner Run", a different stretch, low-passed at 6 kHz | leonelmail | https://freesound.org/people/leonelmail/sounds/366100/ |
| `amb/apartment.mp3` | apartment | "room tone quiet apartment kitchen night nice with distant city traffic and ambient hum and hiss.flac" | kyles | https://freesound.org/people/kyles/sounds/635732/ |
| `amb/library.mp3` | library-interior | "room tone medium quiet library carpeted empty with heavy building ambience +distant sounds.flac" | kyles | https://freesound.org/people/kyles/sounds/635727/ |
| `amb/museum.mp3` | museum-interior | "Empty Room Tone 4 - Large room background traffic" | leonelmail | https://freesound.org/people/leonelmail/sounds/427851/ |
| `amb/lab.mp3` | voidworks-interior | "server room binaural.wav" | dkaufman | https://freesound.org/people/dkaufman/sounds/422540/ |
| `amb/rooftop.mp3` | rooftop | "Chergui wind in Agadir" | clement.bernardeau | https://freesound.org/people/clement.bernardeau/sounds/718973/ |
| `amb/bar.mp3` | bar | "room tone quiet apartment kitchen night…" (another stretch, as the room bed) | kyles | https://freesound.org/people/kyles/sounds/635732/ |
| | | + four soft glass touches: `impactGlass_light_000/001/002/004` from Impact Sounds | Kenney (kenney.nl) | https://kenney.nl/assets/impact-sounds |
| | | + cooler hum: SYNTHESIZED (ffmpeg sine 60/120/180 Hz, very low) | — | — |
| `amb/club.mp3` | club-interior | "Empty Room Tone 4 - Large room background traffic", low-passed at 700 Hz | leonelmail | https://freesound.org/people/leonelmail/sounds/427851/ |
| | | + sub rumble: SYNTHESIZED (ffmpeg pink noise, low-passed at 150 Hz, slow tremolo). No music. | — | — |

## Sound effects — `sfx/` (MP3 44.1 kHz mono 96 kbps)

| File | Played for | Source | Author | Source URL |
|---|---|---|---|---|
| `sfx/step-1.mp3`, `step-2.mp3`, `step-3.mp3` | moving between viewpoints (two soft steps each) | `footstep_concrete_000`–`004` from Impact Sounds, low-passed | Kenney (kenney.nl) | https://kenney.nl/assets/impact-sounds |
| `sfx/paper-1.mp3`, `paper-2.mp3` | opening the Case file and the Board | `bookFlip1`, `bookFlip2` from RPG Audio | Kenney (kenney.nl) | https://kenney.nl/assets/rpg-audio |
| `sfx/pin.mp3` | picking a Board card for a string | `impactGeneric_light_001` from Impact Sounds, low-passed | Kenney (kenney.nl) | https://kenney.nl/assets/impact-sounds |
| `sfx/string.mp3` | tying a Board connection | `pluck_002` from Interface Sounds | Kenney (kenney.nl) | https://kenney.nl/assets/interface-sounds |

## Adding or replacing a sound

Keep new sounds CC0 or your own, add a row here, and keep ambience quiet (around -30 LUFS) so it stays under dialogue.

## Musical cues — `sfx/music/` (MP3 44.1 kHz stereo 128 kbps)

Original, made for this game. Every cue is synthesized by `tools/sfx-music/build-sfx-music.py` (FM electric piano,
mallet, bell, beep and buzz voices in D Dorian, no samples). The matching MIDI clip for each cue is in
`tools/sfx-music/midi/` so it can be re-made in Ableton and dropped back in under the same name
(`tools/sfx-music/README.md`).

| File | Plays for |
|---|---|
| `tick` | dialogue text typing out (short dry dot) |
| `click` | tool buttons, menus, prev/next, tutorial step |
| `choice` | picking a dialogue choice |
| `confirm` | title Begin/Continue, choosing your detective |
| `enter` | entering a building or room (Dm9) |
| `exit` | stepping out to the city (Fmaj9) |
| `travel` | street-to-street map travel |
| `collect` | an About Skye discovery collected (soft Fmaj7 on electric piano and mallet; synthesized by `tools/sfx-music/build-collect-cue.py`, added 2026-11-22) |
| `evidence` | ordinary evidence added |
| `clue` | essential clue found |
| `deduce` | deduction confirmed (ii–V–i) |
| `achievement` | achievement unlocked |
| `key`, `unlock`, `denied` | keypad digit, right code, wrong code |
| `unlink` | removing a Board string |

## Music — `music/` (Ogg Vorbis q5, added 2026-11-20)

Licence: Skye's own music (ChaosDesigned), used in the game with her permission. Not CC0 and not for reuse outside
the game. The sources are Skye's files in `Desktop\FCMU - ChaosDesigned Songs\`; they were copied and converted,
never modified. Full songs are normalised to -16 LUFS integrated, -1.5 dBTP (two-pass ffmpeg loudnorm, linear).
`music/MANIFEST.json` lists every file's source path, duration, measured loudness, intended use and whether it loops.

| File | Source file | Use |
|---|---|---|
| `overworld-opening-theme.ogg` | `FCMU - Opening_Overworld Theme.wav` | overworld / opening |
| `pause-menu-1000-clues.ogg` | `FCMU - Pause Menu - 1000 Clues.wav` | pause and menus |
| `apartment-fragmented-memories.ogg` | `FCMU - Skye's Room - Fragmented Memories.wav` | apartment (Skye's room) |
| `police-funky-the-sicks.ogg` | `FCMU - Police -Funky- The Sicks.mp3` | police |
| `boutique-hold-me-close-3.ogg` | `FCMU - S&G - Hold Me Close 3.wav` | boutique (Stealth & Glitter) |
| `museum-automation.ogg` | `FCMU -  Museum - Automation.wav` | museum |
| `library-sleepless-night.ogg` | `FCMU - Library - Sleepless Night.wav` | library |
| `voidworks-future-of-automation-open-seas-mix.ogg` | `FCMU-VoidworksThe Future of Automation - Open Seas Mix.wav` | voidworks |
| `slos-hq-like-father-like-son.ogg` | `FCMU - SLOS - Like Father Like Son.wav` | slos-hq |
| `club-something-fun.ogg` | `FCMU -  Club Suno - Something fun.wav` | club (The Suno Club) |
| `bar-omaha.ogg` | `FCMU - The Bar - Omaha.wav` | bar |
| `studio-angelinos-v1.ogg` | `Angelinos (Version 1).mp3` | studio playlist |
| `studio-desk-gotta-get-high.ogg` | `Savage Cat Studios Songs\Gotta get high.wav` | studio listening desk |
| `studio-desk-like-father-like-son.ogg` | `Savage Cat Studios Songs\Like Father Like Son.wav` | studio listening desk |
| `studio-desk-port-omento-triplicate-remix.ogg` | `Savage Cat Studios Songs\Port oMento (Triplicate ReMix).mp3` | studio listening desk |
| `studio-desk-tomorrow-never-forgets.ogg` | `Savage Cat Studios Songs\Tomorrow Never Forgets.wav` | studio listening desk |
| `studio-super-pop-savage-cat.ogg` | `FCMU- Savage Cat Studio-Super pop.wav` | studio interior (clean 9.9 s seamless loop) |
| `studio-window-super-pop.ogg` | `FCMU- Savage Cat Studio-Super pop.wav` | studio exterior: heard through a sound-resistant window (small-room reverb, 300 Hz high-pass, 2.5 kHz low-pass), seamless loop, -26 LUFS |
| `rooftop-our-youth-never-dies-taku.ogg` | `FCMU-Rooftop -Our Youth Never Dies- Taku.mp3` | rooftop |
| `rooftop-behind-wall.ogg` | `FCMU-Rooftop -Our Youth Never Dies- Taku.mp3` | stairwell: same filtering as the studio window, -26 LUFS, same length as the clean rooftop file |

### Airport ambience (Skye's decision, 2026-11-20)

`music/port-airport-ambience-loop.ogg` (Port Authority ambience, a 3:00 seamless loop at -30 LUFS) is cut from
`FCMU Sound Effects\Airport Sounds - One Hour!!! The Most Complete Airport Ambience!.mp3` (source 320 s to 503 s),
a file from Skye's own sound-effects folder. Its author and licence are unknown. Skye chose to use it at the Port
(location `ambience`) at 14% (`AMBIENCE_LEVEL` in `src/data/tunables-audio.js`), under the location music.
