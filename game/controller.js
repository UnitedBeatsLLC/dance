// DANCE phone-as-controller rooms.
// One TV hosts a room; up to 4 phones join by name and send move taps.
// The room is the session authority: join order = player slot, and a phone's
// latest move is that dancer's current pose until they tap another.
// Pure logic - Node-tested; server.js exposes it over HTTP, game.js polls it.
import { MOVES, moveById } from './moves.js';

export const MAX_CONTROLLERS = 4;

export class ControllerRoom {
  constructor() {
    this.players = []; // [{ code, name, moveId, updatedAt }]
    this.seq = 0;
  }
  join(name) {
    const clean = String(name || '').trim().slice(0, 24);
    if (!clean) return { ok: false, reason: 'name required' };
    if (this.players.length >= MAX_CONTROLLERS) return { ok: false, reason: 'room full (4 dancers)' };
    const used = new Set(this.players.map(p => p.slot));
    let slot = 0;
    while (used.has(slot)) slot++;
    const code = `D${++this.seq}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    this.players.push({ code, name: clean, moveId: null, updatedAt: null, slot });
    return { ok: true, code, slot, name: clean };
  }
  leave(code) {
    const i = this.players.findIndex(p => p.code === code);
    if (i < 0) return false;
    this.players.splice(i, 1);
    return true;
  }
  // Returns the canonical pose for the move, or a rejection - the TV never
  // has to guess whether a submission was real.
  submit(code, moveId) {
    const p = this.players.find(x => x.code === code);
    if (!p) return { ok: false, reason: 'unknown code - rejoin' };
    if (!moveById(moveId)) return { ok: false, reason: `unknown move: ${moveId}` };
    p.moveId = moveId;
    p.updatedAt = new Date().toISOString();
    return { ok: true, slot: p.slot, moveId };
  }
  // TV-side view: current move per slot (null = dancer hasn't tapped yet).
  state() {
    return {
      players: this.players.map(p => ({ slot: p.slot, name: p.name, moveId: p.moveId, updatedAt: p.updatedAt })),
      moves: MOVES.map(m => m.id),
    };
  }
}
