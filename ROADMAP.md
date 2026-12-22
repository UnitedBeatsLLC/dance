# dance - Roadmap

Authority: `docs/DESIGN.md` (v0.5.0 shipped 2026-11-30). Shipped: v0.1.0 core, v0.2.0/v0.2.1 zones + crossing fix, v0.3.0 MediaPipe feed, v0.4.0 phone controllers, v0.5.0 set-builder presets. P0 fixes shipped 2026-12-21, gate 20/20 (see HANDOFF.md).

## Tiers (portfolio log, single-project repo)

- Tier 1 (core): TV playfield + scoring core + phone controllers. Immediate queue is the TODO fix proposals (a) last-move close, (b) stable phone slots, (c) dir-URL guard — gated behind a green `node tools/verify.mjs game`.
- Tier 2 (supporting): P3 living-room display polish — big-screen typography, phrase preview silhouettes.
- Tier 3 (long-horizon, warm only): P4 song/set licensing for commercial venues — Robert-confirm before starting.

## Milestones

- [x] P1: camera pipeline + zone splitting (v0.2.x/v0.3.0)
- [x] P2: phone controllers (v0.4.0) + set builder presets (v0.5.0)
- [x] P0 fixes: TODO (a)(b)(c) + verify green 20/20 (2026-12-21, escalated shell)
- [x] P3: display polish implemented + live-verified 2026-12-22 (pinned Edge audit crawl: console 0, errors 0, no net failures, scores + join/tap/state roundtrip live; canvas-silhouette pixels not screenshot-checked)
- [ ] P4: licensing (Robert-confirm; no work started)

No VISION.md/DEPLOY.md/CHANGELOG.md in repo; not inventing them here. Version string source stays `VERSION.md` + `game/package.json`.

## Claims discipline (loop)
- Verified this pass (escalated shell, 2026-12-22): 20/20 gate, git sync, server smoke (`/` 200, `/controller.html` 200, `/test` 404, health ok, join/state read-back, 5th-join room-full), secrets scan, P0 static checks, Edge `:9222` list-only Muse thread + DANCE Controller presence; user tabs untouched.
- Reported (prior escalated 2026-12-22 passes, not re-verified this pass): pinned Edge audit crawl (console 0, errors 0, no 4xx/5xx), full join/tap/state roundtrip, pixel paint + first-time human walk.
- Proposed: P4 scope stays observation until Robert call. Muse.ai sweep needs 2-model unanimous pass + Robert go-ahead (NOT sent).
