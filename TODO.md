# dance - TODO

Source of truth: docs/DESIGN.md (v0.5.0 shipped: P1 camera pipeline + zones, P2 phone controllers + set builder). Tiers + milestones: ROADMAP.md. Latest status: HANDOFF.md (2026-12-21).

Claims: escalated pass verifies 20/20 gate + git sync + server smoke (root/controller 200, dir-404, health ok, join/state read-back, 5th-join room-full) + secrets scan + Edge list-only; pinned crawl/console/network + pixel paint + human walk are reported from prior escalated 2026-12-22 passes; Muse.ai sweep needs 2-model pass + Robert go-ahead (NOT sent).

- [x] Verify: `node tools/verify.mjs game` green 2026-12-21 (escalated shell): 20/20 pass — 17 carried + dir-404 + slot-stability + closeAll-final-move. Parser fixed for Node 22 `ℹ` summary format.
- [x] P3 (implemented + live-verified 2026-12-22): living-room display polish — big-screen typography (44px current move, 20px timer, 1.25rem scores, 1400px+ media query), phrase preview silhouettes (`#nextUp` + 4 dim canvas silhouettes via `renderPreview`). P0/one-UI preserved. Pinned Edge audit crawl: console 0, errors 0, no 4xx/5xx, scores + join/tap/state roundtrip live. Canvas-silhouette pixels not screenshot-checked.
- [ ] P4 (Robert-confirm before starting): song/set licensing for commercial venues
- [x] `engines/` story (decided 2026-12-13): keep absent, init on demand — full-text search shows no file under `game/`, `tools/`, or root config references an `engines/` directory (only HANDOFF/PLAN mention gitlinks; `game/package.json` `engines` is the Node >=22 field). No action unless heavy-engine work starts.

## Fix proposals (found 2026-12-13 static review — all shipped 2026-12-21, gate 20/20)
- [x] (a) Last move never judged: added `PlayerTracker.closeAll()` in `game/moves.js`, `game/game.js` calls it at set end; `game/test/moves.test.js` pins counts sum to routine length.
- [x] (b) Mid-set phone leave shifts scores: `game/controller.js` keeps stable `slot` (mex reuse), `submit`/`state` use `p.slot`; new stability test in `game/test/controller.test.js`. Existing splice test still passes.
- [x] (c) Dir URL returns 500 not 404: `game/server.js` `statSync().isFile()` guard; `game/test/server.test.js` pins `/test` → 404.
- [x] (d) Second/backgrounded START hangs silently (found live 2026-12-22, fixed file-only): `game/game.js` `start()` raced `audioCtx.resume()` with a 1500ms timeout, added `starting` re-entry guard + visible `#nextUp` status hints, and a wall-clock fallback (`nowSec()`/`wallStart`) so scoring runs even when audio stays suspended. Single-TV UI preserved (no new controls), scoring/phone logic untouched. Live-verified 2026-12-22 (escalated shell + Edge CDP audit crawl): gate 20/20, START/second-START/backgrounded-START all run with visible status + scoring, controller join/tap/leave roundtrip, telemetry clean (console 0, page errors 0, no 4xx/5xx).

## Parity gaps (implemented + live-verified 2026-12-21, escalated shell)
- [x] TV phone-name/join status: `game/game.js` tracks `phoneNames` from `/api/tv/state` polls, renders per-dancer `(phone: name)` + `#phones` line — verified: served `/` contains `#phones` (True), join/state/pose/leave roundtrip live, `slot0move=jack` read back live. Browser paint of names unverified (no browser tool).
- [x] STOP control: `#stopBtn` served (True) + truthful stop in `game/game.js` (closes all windows, finalizes scores, no-op idle) — verified: markup served, gate 20/20 green with handler present. Live click console/network unverified (no browser tool).
- [x] Controller leave: `#leaveBtn` served (True), leave API live (`leave ok`, `playersAfter=0`, bad-code `ok:false`), 5th-join `room full` + empty-name `name required` pinned live. Browser tap-through unverified (no browser tool).
