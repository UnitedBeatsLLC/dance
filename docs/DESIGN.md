# DANCE — Design v0.5.0

Authoritative design (United Beats LLC). Status: v0.5.0 shipped and tested (17/17), plus P0 fixes gate 20/20 and P3 living-room display polish implemented + live-verified 2026-12-22; P1 camera pipeline + zone splitting, P2 phone controllers + set builder, and P3 display polish are done. Mirror mode remains the always-available fallback.

## Concept

Kinect-era living-room dancing (Just Dance / Dance Evolution), rebuilt streamlined for one job: **psytrance sets with friends inside the TV.** Up to 4 dancers, one camera zone, one continuous set — no per-song selection, no store, no genre dilution.

## Streamlining decisions

- **Six moves only** (`game/moves.js`): Hands Up, Step Left/Right, Cross Arms, Jump Jack, Kick Front. Big, readable, kind to beginners, still fun at minute 50.
- **One move per bar (4 beats), 8-move phrases** that repeat with light variation: the party learns the phrase, then grooves on it. ~2,100 moves in an hour at 142 BPM sounds like a lot — it is, and that's the workout.
- **Best-in-window scoring:** a move is judged once, by the closest pose seen during its bar (PERFECT/GREAT/GOOD/MISS by mean joint distance). No fail state, no shared lives; each dancer's score/combo is fully independent (`PlayerTracker`).
- **No menus mid-set.** Players and set length are chosen once, up front.

## Input paths (same scoring core, three doors)

1. **Camera + MediaPipe Pose** (shipped v0.3.0 + v0.2.x): `game/posefeed.js` converts landmarks to poses; `game/zones.js` `ZoneAssigner` splits one frame into 4 stable slots with velocity-predicted matching so crossing dancers keep their slots. Hooks: `window.__dancePersons(persons)` (multi-pose) and `window.__dancePose(playerIndex, pose)` (single slot).
2. **Mirror mode** (ships now, always works): Q/W/E/R/T/Y adopt canonical poses, scored through the identical distance core — useful for demos, no-camera rooms, and testing, with zero scoring drift vs the camera path.
3. **Phone-as-controller** (shipped v0.4.0): up to 4 phones join by name (`game/controller.js` room; join order = player slot), tap moves via `/api/controller/join|pose|leave`; TV polls `/api/tv/state` every 400 ms in `game/game.js`. Same scoring core.

Privacy note: camera frames are processed on-device; no video leaves the TV by design. (Mirrors the IronBeat employee-private principle: the system scores movement, it does not record people.)

## Roadmap

P1 (done): MediaPipe Pose wiring (`game/posefeed.js`) + dancer-zone splitting (`game/zones.js`, v0.2.0/v0.2.1/v0.3.0); P2 (done): phone controllers (v0.4.0 room + server API + TV poll) and set builder (v0.5.0: 5 psytrance presets Warm-Up 128/30, Classic 142/60, Peak 145/45, Marathon 140/90, Chill 122/20 + custom BPM/minutes with Classic fallback, `presetById` in `game/moves.js` wired to `game/index.html` + `game/game.js`); P3 (done 2026-12-22): living-room display polish (big-screen typography 44px/20px, Next 4-move preview + dim canvas silhouettes via renderPreview); P4 (Robert-confirm): song/set licensing for commercial venues. Just Dance/Dance Evolution are *format inspiration* — no Ubisoft/Konami assets, choreography, or branding ship here.
