# DANCE — Psytrance TV Multiplayer

**Owner:** United Beats LLC · **Repo:** `UnitedBeatsLLC/dance` · **Version:** see [VERSION.md](VERSION.md)

DANCE is the modern Kinect-inspired Just Dance / Dance Evolution clone — but simpler and more streamlined: **only psytrance sets**, you and your friends on the couch, inside the TV. No song store, no menus to Mars, no genres to argue about. One set, everybody dances.

## Play

```bash
node game/server.js   # http://localhost:4176
```

Set players (1–4) and set length, hit Enter. The target dancer shows a move; match it before the bar ends. **Mirror mode** needs no camera: Q/W/E/R/T/Y adopt the six moves. Camera preview works in-browser; full pose tracking plugs MediaPipe Pose landmarks into the exact same scoring core (`window.__dancePose`), so camera scoring can never drift from the tested core.

## Design in one breath (docs/DESIGN.md)

Six readable full-body moves, one per bar, phrases of 8 that repeat with variation — learnable in a minute, an hour of psytrance at 142 BPM. Every dancer is scored independently on the same routine (best-pose-in-window wins), so a great dancer and a first-timer can share the TV without handicaps or shared lives. Streamlined means: no fail state, no pausing the party for menus.

Sibling games: `masterbeat` (piano BMS), `hyperbeat` (fitness pad). DANCE is a submodule of `unitedbeats` and of `robertpelloni/workspace`.
