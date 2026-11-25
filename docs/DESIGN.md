# DANCE — Design v0.1.0

Authoritative design (United Beats LLC). Status: v0.1.0 core built and tested; camera pose pipeline is an integration hook, mirror mode is the always-available fallback.

## Concept

Kinect-era living-room dancing (Just Dance / Dance Evolution), rebuilt streamlined for one job: **psytrance sets with friends inside the TV.** Up to 4 dancers, one camera zone, one continuous set — no per-song selection, no store, no genre dilution.

## Streamlining decisions

- **Six moves only** (`game/moves.js`): Hands Up, Step Left/Right, Cross Arms, Jump Jack, Kick Front. Big, readable, kind to beginners, still fun at minute 50.
- **One move per bar (4 beats), 8-move phrases** that repeat with light variation: the party learns the phrase, then grooves on it. ~2,100 moves in an hour at 142 BPM sounds like a lot — it is, and that's the workout.
- **Best-in-window scoring:** a move is judged once, by the closest pose seen during its bar (PERFECT/GREAT/GOOD/MISS by mean joint distance). No fail state, no shared lives; each dancer's score/combo is fully independent (`PlayerTracker`).
- **No menus mid-set.** Players and set length are chosen once, up front.

## Input paths (same scoring core, three doors)

1. **Camera + MediaPipe Pose** (target): landmarks feed `poseDistance` per dancer zone. Integration hook: `window.__dancePose(playerIndex, pose)`. Multi-zone splitting of one camera frame is P2 work.
2. **Mirror mode** (ships now, always works): Q/W/E/R/T/Y adopt canonical poses, scored through the identical distance core — useful for demos, no-camera rooms, and testing, with zero scoring drift vs the camera path.
3. **Phone-as-controller** (roadmap): phones stream poses/inputs over the IronBeat session model — same trackers.

Privacy note: camera frames are processed on-device; no video leaves the TV by design. (Mirrors the IronBeat employee-private principle: the system scores movement, it does not record people.)

## Roadmap

P1: MediaPipe Pose wiring + dancer-zone splitting; P2: phone controllers, set builder (BPM/length/seed presets per party); P3: living-room display polish (big-screen typography, phrase preview silhouettes); P4 (Robert-confirm): song/set licensing for commercial venues. Just Dance/Dance Evolution are *format inspiration* — no Ubisoft/Konami assets, choreography, or branding ship here.
