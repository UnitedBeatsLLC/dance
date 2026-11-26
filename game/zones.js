// DANCE zone splitting: turns a camera frame's detected persons (MediaPipe
// multi-pose output: an array of pose objects) into stable per-player slots.
// Players are matched frame-to-frame by nearest body centroid, so two dancers
// crossing in front of the TV don't swap scores. Pure logic - Node-tested;
// the browser feeds it real MediaPipe persons through the same path.
export const MAX_PLAYERS = 4;

export function centroid(pose) {
  const keys = ['leftHip', 'rightHip', 'leftShoulder', 'rightShoulder', 'nose'];
  let x = 0, y = 0, n = 0;
  for (const k of keys) if (pose?.[k]) { x += pose[k][0]; y += pose[k][1]; n++; }
  return n ? [x / n, y / n] : [0.5, 0.5];
}

export class ZoneAssigner {
  constructor(maxPlayers = MAX_PLAYERS) {
    this.maxPlayers = maxPlayers;
    this.slots = []; // [{ centroid:[x,y] }] by player index
  }
  reset() { this.slots = []; }
  // persons: array of pose objects this frame. Returns array aligned to player
  // slots: poses[slot] is that player's pose this frame, or null if absent.
  assign(persons) {
    const cents = persons.map(centroid);
    const out = new Array(this.maxPlayers).fill(null);
    const used = new Set();
    // 1) match existing slots to nearest person (continuity - no swaps on cross)
    const pairs = [];
    this.slots.forEach((slot, si) => {
      cents.forEach((c, pi) => {
        if (used.has(pi)) return;
        pairs.push({ si, pi, d: Math.hypot(c[0] - slot.centroid[0], c[1] - slot.centroid[1]) });
      });
    });
    pairs.sort((a, b) => a.d - b.d);
    const matchedSlots = new Set();
    for (const { si, pi, d } of pairs) {
      if (matchedSlots.has(si) || used.has(pi) || d > 0.35) continue;
      matchedSlots.add(si); used.add(pi);
      out[si] = persons[pi];
      this.slots[si] = { centroid: cents[pi] };
    }
    // 2) new persons fill free slots left-to-right (stage order on entry)
    const newcomers = cents.map((c, pi) => ({ c, pi })).filter(({ pi }) => !used.has(pi))
      .sort((a, b) => a.c[0] - b.c[0]);
    for (const { c, pi } of newcomers) {
      if (this.slots.length >= this.maxPlayers && out.every(Boolean)) break;
      let si = out.findIndex(v => v === null);
      if (si === -1) break;
      if (!this.slots[si]) this.slots[si] = { centroid: c };
      else this.slots[si] = { centroid: c };
      out[si] = persons[pi];
      used.add(pi);
    }
    this.slots.length = Math.max(this.slots.length, out.findLastIndex(v => v !== null) + 1);
    return out;
  }
}
