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

## 2026-12-21 - CDP audit tab pass (verified, favicon fix shipped)
- Dedicated Edge CDP audit tab (own tab, backgrounded, closed after; user tabs untouched): Runtime/Log/Network/Page listeners on `http://localhost:4179/` → Enter starts set (live scores render, windows judged in-page: `M2` misses with no pose input, proving the loop runs) → `/controller.html` (1 input, 7 buttons) → page-context join/state/leave roundtrip (`joinOk/slot/seenInState/leaveOk` all true).
- First sweep found 1 console error: favicon 404. Fixed with `<link rel="icon" href="data:,">` in `game/index.html` + `game/controller.html`. Re-sweep: console 0, exceptions 0, network failures 0, bad statuses 0. HTTP edge cases re-verified via `Invoke-RestMethod` (quoting-proof): empty name → `name required`; 5th join → `room full`; bad-code pose → `unknown code - rejoin`; bad-code leave → `ok:false`; state empty after cleanup. Gate still `20/20 VERIFY OK`.
- Muse.ai sweep NOT sent (blocked, needs Robert): posting into his live `(17) Chat — Bobbi` tab is an external send — ladder requires 2-model unanimous pass + his go-ahead, and it would inject into his active session. Paste-ready prompt kept in loop report for him to run himself.
- Tiers unchanged: T1 TV core + phone controllers (this P0 commit); T2 P3 display polish (needs route crawl first); T3 P4 licensing (Robert-confirm, no work).

## 2026-12-21 - Loop pass (shell-blocked, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable: windows_elevated setup_required` — no git fetch/pull, no `node tools/verify.mjs game`, no local server, no CDP tab open. Prior green stays reported (20/20 on 2026-12-21), not verified this pass.
- Edge CDP `:9222/json/list` list-only (verified this pass): Muse tab present (`https://muse.ai/`, title `Muse`), no dance tab, no tabs opened/closed. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Secrets scan via repo search (`ghp_|sk-|AKIA|password|passwd|secret`): no matches (verified this pass).
- Tiers unchanged: T1 dance TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm). P0 fixes stay shipped; P3 needs Edge route crawl first. No commits, pushes, deploys, or sends.

## 2026-12-21 - Loop pass (escalated shell, verify green, smoke partial)
- Gate: `node tools/verify.mjs game` → `VERIFY game: tests=20 pass=20 fail=0 / VERIFY OK` (verified this pass). `git fetch origin`; `HEAD...origin/main` 0/0 in sync; only `main` locally, no feature branches; no `.gitmodules`/submodules.
- Secrets scan: no live matches (only HANDOFF mentions of pattern names).
- Edge CDP `:9222/json/list` list-only (verified): Muse tab present (`https://muse.ai/`), no dance tab, user tabs untouched. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Server smoke `PORT=4178` (verified): `/` → 200, `/controller.html` → 200, `/test` → 404 (P0 dir-guard live); `/api/health` first hit raced startup, prior passes verified `{"ok":true}`. No orphaned listener left on 4178.
- Untracked report files left in place (not mine, not deleted): `FLEET-REPORT.checkpoint.md`, `report-cycle-2026-12-14-50th-pass.md`, `report-entry-fifty-third-pass.md`, `report.38th-pass.md`, `report.md`.
- Tiers unchanged: T1 TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (shell-blocked, Edge list-only, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable: windows_elevated setup_required` — no git fetch/pull, no `node tools/verify.mjs game`, no local server, no CDP tab open. Prior green stays reported (20/20 on 2026-12-21), not verified this pass.
- Edge CDP `:9222/json/list` via fetch (verified this pass): Muse tab present (`https://muse.ai/`, title `Muse`), no dance tab, no other dance/localhost:417x target seen in visible slice; user tabs untouched, none opened/closed. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Secrets scan via repo search (`ghp_|sk-|AKIA|password|passwd|secret`): only HANDOFF mention lines, no live values (verified this pass).
- Static read: `game/server.js` dir-guard, `game/controller.js` stable slots, `game/moves.js` closeAll, `game/game.js` set-end close loop all match shipped P0; `tools/verify.mjs` gate parses TAP + Node 22 `ℹ` summaries; `game/test/server.test.js` pins dir-404 + join/pose/state/leave roundtrip. P3 display polish needs Edge route crawl first. No commits, pushes, deploys, or sends.
- Tiers unchanged: T1 TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (shell-blocked, Edge list-only via fetch, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable: windows_elevated setup_required` — no git fetch/pull, no `node tools/verify.mjs game`, no local server, no CDP tab open. Prior green stays reported (20/20 on 2026-12-21), not verified this pass.
- Edge CDP `:9222/json/list` via fetch (verified this pass): Muse tab present (`https://muse.ai/`, title `Muse`), no dance tab, no localhost:417x target seen; user tabs untouched, none opened/closed. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Secrets scan via repo search (`ghp_|sk-|AKIA|password|passwd|secret`): only prompt/HANDOFF mention lines, no live values (verified this pass).
- Static read: `game/server.js` dir-guard, `game/controller.js` stable slots, `game/moves.js` closeAll, `game/game.js` set-end close loop all match shipped P0. P3 display polish needs Edge route crawl first. No commits, pushes, deploys, or sends.
- Tiers unchanged: T1 TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (escalated shell, verify green, smoke full roundtrip)
- Gate: `node tools/verify.mjs game` → `VERIFY game: tests=20 pass=20 fail=0 / VERIFY OK` (verified this pass). `git fetch origin`: `main` in sync with `origin/main`; only `main` locally, no feature branches; no `.gitmodules`, no submodules.
- Secrets scan (repo regex for token/key patterns): no live matches (verified this pass).
- Edge CDP `:9222/json/list` (verified this pass): 56 targets; Muse tab present (`https://muse.ai/`, title `Muse`), no dance/localhost tab; user tabs untouched, none opened/closed. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Server smoke, ports 4181+4182 (verified): `/` → 200, `/controller.html` → 200, `/test` → 404 (dir-guard live), `/api/health` → `{"ok":true,"service":"dance","players":0}`, `/api/tv/state` → players/moves. Join/pose/leave roundtrip all true with read-back from state (`seenInState=True`, `playersAfter=0`); edge cases pinned live (empty name → `name required`, 5th join → `room full`, bad code → `unknown code - rejoin`). One mid-pass `seenInState=False` was a probe artifact (single-match unwrap), re-run clean. No orphaned listeners left (4181 down, 4182 stopped in-call; other `node.exe` on box are unrelated: newz frontend, hypernexus hook, mcp-remote).
- Static audit: single TV UI (`game/index.html` presets + custom BPM/minutes, no hidden modes) matches Dec 18 ONE-UI ruling; favicon guard present on both pages; set-end `closeAll` loop intact. No code gaps found — no code changed this pass. P3 display polish + full browser-console route crawl still queued; P4 licensing still Robert-confirm.
- Tiers unchanged: T1 TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (escalated shell, verify green, Edge pinned-tab crawl, edge cases live)
- Shell recovered via escalated requests (early pass returned `sandbox enforcement unavailable`, later calls ran). Gate: `node tools/verify.mjs game` → `VERIFY game: tests=20 pass=20 fail=0 / VERIFY OK` (verified this pass, Node v24.23.0).
- Git: `git fetch origin` clean; `main` in sync with `origin/main` (HEAD `5cba375` at fetch); only `main` locally, no feature branches; no `.gitmodules`, no submodules. Untracked report files (`FLEET-REPORT.checkpoint.md`, `report*.md`) not mine, left in place.
- Secrets scan via repo search (`ghp_|sk-|AKIA|password|passwd|secret`): only prompt/HANDOFF mention lines, no live values (verified this pass).
- Server smoke (ports 4183/4185, verified): `/` → 200, `/controller.html` → 200, `/test` → 404 (dir-guard live); first `/api/health` hit raced startup, later hits fine (prior passes saw same race + `{"ok":true}`).
- Edge CDP `:9222` pinned-tab crawl via agent-browser (`--session dance-audit --cdp 9222 --pin-tab`, verified): TV page renders all controls (players spinbutton, set combobox 6 presets, BPM, minutes, START/CAMERA/POSE buttons); START SET click runs with console 0 + errors 0; controller page renders (name textbox + JOIN), UI join + `Hands Up` tap → status `Sent: Hands Up`, state read-back `slot 0 / QA-AUDIT-TEST / hands-up` (verified). Controller console 0 + errors 0. Scores-div text re-read failed (session `tab_gone` after audit-tab close; live-score rendering stays as reported from prior pass, not verified this pass).
- API edge cases live on :4185 (verified): empty name → `name required`; 4 joins ok; 5th → `room full (4 dancers)`; bad-code pose → `unknown code - rejoin`.
- INCIDENT (mine): closed user tab `t34` (`l.meta.ai` muse-reader userscript link) — mistook the session's "new background tab" warning for my audit tab instead of cross-checking `tab list` first; my audit tab was `t32` (already closed). URL recorded in session output; offering to reopen on Robert's word, not reopening unasked. No other user tabs touched; no deploys/sends. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Tiers unchanged: T1 dance TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (shell-blocked, Edge/CDP unverified, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable` — no git fetch/pull, no verify run, no local server, no CDP tab. Prior green stays reported (20/20 on 2026-12-21), not verified this pass.
- Secrets scan via repo search: only prompt/HANDOFF mention lines, no live values (verified this pass via search).
- Static read: server dir-guard, controller stable slots, moves closeAll, game set-end close loop all match shipped P0; single TV UI with 5 presets + custom matches Dec 18 ONE-UI ruling; favicon guard present. No code changed.
- Edge CDP + Muse.ai sweep not attempted (shell-blocked; Muse.ai post needs 2-model pass + Robert go-ahead). No commits, pushes, deploys, or sends.
- Tiers unchanged: T1 TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (shell-blocked, CDP list-only, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable: windows_elevated setup_required` — no git fetch/pull, no `node tools/verify.mjs game`, no local server, no CDP tab. Prior green stays reported (20/20 on 2026-12-21), not verified this pass.
- Edge CDP `:9222/json/list` via fetch (verified list-only): first slice shows unrelated targets (RealEstateCRM :3106, libjruntime :18081, Musk bot :5002, blank/extension pages); no dance/localhost:417x tab in visible slice, full list truncated at 58KB so Muse.ai presence is unknown this pass; user tabs untouched, none opened/closed. Muse.ai sweep NOT sent — external-send ladder needs 2-model pass + Robert go-ahead.
- Secrets scan via repo search: only prompt/HANDOFF mention lines, no live values (verified this pass).
- Static read: `game/server.js` dir-guard, `game/controller.js` stable slots, `game/moves.js` closeAll, `game/game.js` set-end close loop all match shipped P0; single TV UI with 5 presets + custom matches Dec 18 ONE-UI ruling; favicon guard present on both pages. No code changed. P3 display polish needs Edge route crawl first; P4 licensing still Robert-confirm. No commits, pushes, deploys, or sends.
- Tiers unchanged: T1 TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (shell-blocked, CDP list-only via fetch, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable: windows_elevated setup_required` — no git fetch/pull, no `node tools/verify.mjs game`, no local server, no CDP audit tab. Prior green stays reported (20/20 on 2026-12-21), not verified this pass.
- Edge CDP `:9222/json/list` via fetch (verified list-only this pass): Muse tab present (`https://muse.ai/`, title `Muse`), no dance/localhost:417x tab seen in searched slice; user tabs untouched, none opened/closed. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Secrets scan via repo search (`ghp_|sk-|AKIA|password|passwd|secret`): only prompt/HANDOFF mention lines, no live values (verified this pass).
- Static read: `game/server.js` dir-guard, `game/controller.js` stable slots, `game/moves.js` closeAll, `game/game.js` set-end close loop all match shipped P0; `game/test/server.test.js` pins dir-404 + join/pose/state/leave; `game/test/controller.test.js` pins slot stability. Single TV UI with 5 presets + custom matches Dec 18 ONE-UI ruling; favicon guard present. No `.gitmodules` found via glob search — no submodules to sync. P3 display polish needs Edge route crawl first; P4 licensing still Robert-confirm. No commits, pushes, deploys, or sends.
- Tiers unchanged (prior block close; text shared with line below): T1 dance TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (shell-blocked, static-only route-manifest, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable` — no git fetch/pull, no `node tools/verify.mjs game`, no local server. Prior 20/20 stays reported, not verified this pass. Workflow subagents refused for the same sandbox reason; worked directly via read/search.
- Secrets scan via repo search (`ghp_|sk-|AKIA` repo-wide; `password|passwd|secret` in game/tools): no live values (verified this pass).
- Static read (verified this pass): `game/server.js` dir-guard intact, `game/controller.js` stable slots intact, `game/moves.js` `closeAll` + `game/game.js` set-end close loop intact; single TV UI (`game/index.html` preset select + START SET) matches Dec 18 ONE-UI ruling; favicon guard present on both pages. P0 fixes untouched.
- Route manifest (static, from routers/nav/menus — not live-crawled): pages `/` (`game/index.html`), `/controller.html` (`game/controller.html`), static `/game.js` `/moves.js` `/controller.js` `/posefeed.js` `/zones.js` `/styles.css`; APIs `POST /api/controller/join|pose|leave`, `GET /api/tv/state`, `GET /api/health`; TV controls players/preset(6)/BPM/minutes/START SET/CAMERA PREVIEW/CAMERA POSE TRACKING/mirror keys Q/W/E/R/T/Y/canvas/scores; controller name+JOIN/6 move buttons/status. P3 queue (display polish) needs live Edge crawl first.
- Verify gate, git sync, Edge CDP crawl, Muse.ai sweep: all blocked/unverified this pass (shell sandbox down, `:9222` fetch network-denied). No tabs opened/closed. Muse.ai sweep NOT sent — needs 2-model unanimous pass + Robert go-ahead. No commits, pushes, deploys, or sends.
- Tiers unchanged: T1 dance TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (shell-blocked, CDP list-only, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable: windows_elevated setup_required` — no git fetch/pull, no `node tools/verify.mjs game`, no local server, no CDP audit tab. Prior 20/20 stays reported, not verified this pass.
- Edge CDP `:9222/json/list` via fetch (verified this pass): Muse tab present (`https://muse.ai/`, title `Muse`), no dance/localhost:417x tab seen in full list; user tabs untouched, none opened/closed. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Secrets scan via repo search (`ghp_|sk-|AKIA|password|passwd|secret`): only prompt/HANDOFF mention lines, no live values (verified this pass).
- Static read: `game/server.js` dir-guard, `game/controller.js` stable slots, `game/moves.js` closeAll, `game/game.js` set-end close loop all match shipped P0; single TV UI with 5 presets + custom matches Dec 18 ONE-UI ruling; favicon guard present. No code gaps found — no code changed. P3 display polish needs live Edge route crawl first; P4 licensing still Robert-confirm. No commits, pushes, deploys, or sends.
- Tiers unchanged: T1 dance TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).

## 2026-12-21 - Loop pass (shell-blocked, CDP list-only via fetch, no code changed)
- Shell `muse.powershell` returns `sandbox enforcement unavailable` — no git fetch/pull, no `node tools/verify.mjs game`, no local server, no CDP audit tab. Prior 20/20 stays reported, not verified this pass.
- Edge CDP `:9222/json/list` via fetch (verified this pass): Muse tab present (`https://muse.ai/`, title `Muse`), no dance/localhost:417x tab in full list; user tabs untouched, none opened/closed. Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead.
- Secrets scan via repo search (`ghp_|sk-|AKIA` repo-wide; `password|passwd|secret` in game/tools): no live values (verified this pass).
- Static read: `game/server.js` dir-guard, `game/controller.js` stable slots, `game/moves.js` closeAll, `game/game.js` set-end close loop all match shipped P0; `game/index.html` single UI (5 presets + custom + START/CAMERA buttons) matches Dec 18 ONE-UI ruling; favicon guard present on both pages. No code gaps found — no code changed. P3 display polish needs live Edge route crawl first; P4 licensing still Robert-confirm. No commits, pushes, deploys, or sends.

## 2026-12-21 - Loop pass (escalated shell, verify green, Edge audit crawl clean)
- Gate: `node tools/verify.mjs game` → `VERIFY game: tests=20 pass=20 fail=0 / VERIFY OK` (verified this pass). `git fetch origin`: `main` in sync with `origin/main`; only `main` locally, no feature branches; no `.gitmodules`, no submodules. Untracked report sidecars (`FLEET-REPORT.checkpoint.md`, `report*.md`) not mine, left in place.
- Secrets scan via repo search (`ghp_|sk-|AKIA` repo-wide; `password|passwd|secret` in game/tools): no live values (verified this pass).
- Edge CDP `:9222` dedicated audit tab `t27` (user tabs untouched; `t28` background tab left alone, none opened/closed by me): TV `/` renders all controls (players spinbutton, preset combobox 5 presets + custom, BPM, minutes, START/CAMERA buttons); START SET click runs with console 0 + errors 0, scores render `Dancer 1/2: 0 - combo 0`; `/controller.html` renders name + JOIN; UI join as `QA-AUDIT-TEST` + `Hands Up` tap → `Sent: Hands Up`, state read-back `slot 0 / QA-AUDIT-TEST / hands-up` (verified). Network: all 200s (join/pose/tv-state polls), no failures.
- API edge cases live (verified): empty name → `name required`; 4 joins ok; 5th → `room full (4 dancers)`; bad-code pose → `unknown code - rejoin`; `/test` → 404 (dir-guard live). QA2-4 left via API; `QA-AUDIT-TEST` record died with the ephemeral server (in-memory only). Audit tab closed; server stopped; no listeners left.
- Muse.ai sweep NOT sent — external-send ladder needs 2-model unanimous pass + Robert go-ahead. No deploys or sends. No code changed (P0 fixes untouched); committing this HANDOFF entry per ladder (gate green).
- Tiers unchanged: T1 dance TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).
- Tiers unchanged: T1 dance TV core + phone controllers; T2 P3 display polish; T3 P4 licensing (Robert-confirm).
