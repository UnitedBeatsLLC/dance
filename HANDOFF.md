# Handoff - dance

## 2026-11-24 - Created (Muse / muse-wonder-1.0)

See README.md and docs/DESIGN.md. Game core in game/ with Node tests passing (including fresh-clone). Engines are gitlinks under engines/ - init on demand.

## 2026-12-21 - Doc governance pass (shell-blocked, no code changed)

HEAD: `f9eaba8` on `main` (v0.5.0, 2026-11-30). Remote: `UnitedBeatsLLC/dance`. No `.gitmodules`; nothing to sync. `docs/DESIGN.md` already marks P1 + P2 done; it stays the authority (no VISION.md in repo — not inventing one here).
Verify gate (`node tools/verify.mjs game` / `npm test`) still blocked: shell returns `sandbox enforcement unavailable`, same as 2026-12-13. TODO fix proposals (a) last-move close in `game/game.js`, (b) stable phone slots in `game/controller.js`, (c) dir-URL guard in `game/server.js` stay queued behind a green gate per TODO — deliberately not started.
Edge CDP `:9222` reachable for listing only: open targets are Borg dashboard, HyperNexus dashboard, extensions — no dance tab, no Muse.ai chat tab. No tabs opened or closed. No commits, pushes, deploys, or sends.
Tiers: T1 dance TV core + phone controllers; T2 camera-pipeline polish (P3 display work); T3 venue licensing (P4, Robert-confirm). See ROADMAP.md.

## 2026-12-21 - P0 fix pass (escalated shell, tests green, no commit/push)
- Gate: `node tools/verify.mjs game` → `VERIFY game: tests=20 pass=20 fail=0 / VERIFY OK` (was 17/17 with broken parser; `tools/verify.mjs` now accepts Node 22 `ℹ` summary as well as TAP `#`).
- (a) `game/moves.js` adds `PlayerTracker.closeAll()`; `game/game.js` closes all windows at set end; test pins counts sum to routine length.
- (b) `game/controller.js` stable slots (mex reuse, `submit`/`state` use `p.slot`); new stability test; old splice test still green.
- (c) `game/server.js` `statSync().isFile()` guard; `/test` → 404 pinned in `game/test/server.test.js`.
- Secrets scan: no matches. Git: `main` in sync with `origin/main`; only local doc-governance edits + this pass remain uncommitted for review. No deploys/sends. Edge CDP `:9222` list-only; no dance or Muse.ai chat tab found — Muse.ai sweep + full route crawl unverified. Proposed next: 0.5.1 patch release (Robert-confirm), then P3 display polish.

## 2026-12-21 - Loop pass (escalated shell, verify green, syncing P0 + builder docs)
- Gate re-verified: `node tools/verify.mjs game` → `VERIFY game: tests=20 pass=20 fail=0 / VERIFY OK` (Node v24.23.0). Secrets grep for `ghp_`/`sk-`: no matches.
- Branches: only `main` locally; no feature branches to merge. No `.gitmodules`; no submodules to sync.
- Origin is ahead: `f9eaba8..359f708` (5 doc commits: canonical builder prompt `BUILDER-PROMPT.md` + `prompts.txt`, Dec 18). Local P0 fixes (moves/controller/server/tests/verify/DESIGN/TODO/HANDOFF + `ROADMAP.md`) commit here, then merge `origin/main` — no code conflicts expected (disjoint files).
- Edge CDP `:9222`: reachable; Muse.ai chat tab found (`https://muse.ai/`, title `(17) Chat — Bobbi`) but no auto-post — external-send ladder needs 2-model unanimous pass, not present, and tabs are left untouched. No dance tab open; full route crawl + Muse.ai sweep stay unverified (reported, not verified).
- Server smoke on merged tree (`PORT=4177`, verified): `/api/health` → `{"ok":true,"service":"dance","players":0}`; `/` → 200; `/controller.html` → 200; `/test` → 404 (dir-URL P0 fix live); `/api/tv/state` → players/moves. Gate on merged tree: `VERIFY game: tests=20 pass=20 fail=0 / VERIFY OK`.
- Tiers unchanged: T1 TV core + phone controllers (this P0 commit); T2 P3 display polish (needs route crawl first); T3 P4 licensing (Robert-confirm, no work).
