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
- [ ] P3: display polish (needs Edge CDP route crawl + Muse.ai sweep first)
- [ ] P4: licensing (Robert-confirm; no work started)

No VISION.md/DEPLOY.md/CHANGELOG.md in repo; not inventing them here. Version string source stays `VERSION.md` + `game/package.json`.

## Claims discipline (loop)
- Reported (not verified this pass when shell down): prior 20/20 gate (2026-12-21), git sync, server smoke.
- Verified only via live Edge audit tab: route crawl, console/network errors, write read-backs, signed-out human walk.
- Proposed: P3/P4 scope notes stay observations until live crawl + Robert call. Muse.ai sweep needs 2-model unanimous pass + Robert go-ahead.
