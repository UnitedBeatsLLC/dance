// DANCE core: pose matching + psytrance routine generation + per-player tracking.
// A pose is { jointName: [x, y] } in normalized 0..1 space (camera or synthetic).
// The browser feeds poses from MediaPipe Pose (optional) or mirror/keyboard mode;
// this module is the scoring truth and is Node-tested with synthetic poses.
export const JOINTS = ['nose', 'leftShoulder', 'rightShoulder', 'leftElbow', 'rightElbow',
  'leftWrist', 'rightWrist', 'leftHip', 'rightHip', 'leftKnee', 'rightKnee', 'leftAnkle', 'rightAnkle'];

// Canonical target poses (subset of joints; y down, 0.5 = center). Streamlined on purpose:
// six readable full-body moves that loop well over psytrance.
export const MOVES = [
  { id: 'hands-up', name: 'Hands Up', pose: { leftWrist: [0.3, 0.1], rightWrist: [0.7, 0.1], leftElbow: [0.35, 0.3], rightElbow: [0.65, 0.3], leftAnkle: [0.42, 0.95], rightAnkle: [0.58, 0.95] } },
  { id: 't-left', name: 'Step Left', pose: { leftWrist: [0.15, 0.45], rightWrist: [0.55, 0.45], leftAnkle: [0.2, 0.95], rightAnkle: [0.5, 0.95], leftKnee: [0.3, 0.7], rightKnee: [0.5, 0.7] } },
  { id: 't-right', name: 'Step Right', pose: { leftWrist: [0.45, 0.45], rightWrist: [0.85, 0.45], leftAnkle: [0.5, 0.95], rightAnkle: [0.8, 0.95], leftKnee: [0.5, 0.7], rightKnee: [0.7, 0.7] } },
  { id: 'cross', name: 'Cross Arms', pose: { leftWrist: [0.62, 0.38], rightWrist: [0.38, 0.38], leftElbow: [0.45, 0.3], rightElbow: [0.55, 0.3], leftAnkle: [0.42, 0.95], rightAnkle: [0.58, 0.95] } },
  { id: 'jack', name: 'Jump Jack', pose: { leftWrist: [0.15, 0.12], rightWrist: [0.85, 0.12], leftAnkle: [0.25, 0.95], rightAnkle: [0.75, 0.95], leftKnee: [0.35, 0.68], rightKnee: [0.65, 0.68] } },
  { id: 'kick', name: 'Kick Front', pose: { leftWrist: [0.3, 0.5], rightWrist: [0.7, 0.5], rightAnkle: [0.62, 0.55], leftAnkle: [0.42, 0.95], rightKnee: [0.6, 0.6], leftKnee: [0.42, 0.7] } },
];
export const moveById = id => MOVES.find(m => m.id === id);

export function poseDistance(a, b) {
  let sum = 0, n = 0;
  for (const j of JOINTS) {
    if (a?.[j] && b?.[j]) { sum += Math.hypot(a[j][0] - b[j][0], a[j][1] - b[j][1]); n++; }
  }
  return n ? sum / n : Infinity;
}

export const GRADES = [
  { name: 'PERFECT', maxDist: 0.08, score: 1000 },
  { name: 'GREAT', maxDist: 0.16, score: 700 },
  { name: 'GOOD', maxDist: 0.28, score: 400 },
  { name: 'MISS', maxDist: Infinity, score: 0 },
];
export const gradeForDistance = d => GRADES.find(g => d <= g.maxDist);

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Party presets: the set builder's one-tap choices. Psytrance only, by design.
export const SET_PRESETS = [
  { id: 'warmup', name: 'Warm-Up Flow', bpm: 128, minutes: 30 },
  { id: 'classic', name: 'Classic Psy Night', bpm: 142, minutes: 60 },
  { id: 'peak', name: 'Peak Hour', bpm: 145, minutes: 45 },
  { id: 'marathon', name: 'Full Marathon', bpm: 140, minutes: 90 },
  { id: 'chill', name: 'Chill Closer', bpm: 122, minutes: 20 },
];
export const presetById = id => SET_PRESETS.find(p => p.id === id) || SET_PRESETS[1];

// Psytrance routine: a move every 4 beats (one bar at 4/4), phrases of 8 moves that
// repeat with variation - simple, learnable, made for dancing with friends, not exams.
export function generateRoutine({ bpm = 142, minutes = 60, seed = 1 } = {}) {
  const rand = mulberry32(seed);
  const secPerMove = 4 * 60 / bpm;
  const count = Math.floor(minutes * 60 / secPerMove);
  const routine = [];
  let phrase = [];
  for (let i = 0; i < count; i++) {
    if (i % 8 === 0) {
      phrase = [];
      let last = -1;
      for (let k = 0; k < 8; k++) {
        let idx = Math.floor(rand() * MOVES.length);
        if (idx === last) idx = (idx + 1) % MOVES.length;
        phrase.push(MOVES[idx].id); last = idx;
      }
    }
    routine.push({ index: i, moveId: phrase[i % 8], time: i * secPerMove, windowSec: secPerMove });
  }
  return { bpm, minutes, seed, secPerMove, durationSec: minutes * 60, routine };
}

// One tracker per dancer: same TV routine, fully independent scoring.
export class PlayerTracker {
  constructor(name) {
    this.name = name; this.score = 0; this.combo = 0; this.maxCombo = 0;
    this.counts = Object.fromEntries(GRADES.map(g => [g.name, 0]));
    this.judged = new Set(); this.best = new Map();
  }
  // Call each frame/tick with the player's current pose (or null). Records the
  // best (smallest) distance seen during the move's window.
  feed(routineEntry, pose) {
    if (!routineEntry || this.judged.has(routineEntry.index)) return null;
    const target = moveById(routineEntry.moveId).pose;
    const d = pose ? poseDistance(pose, target) : Infinity;
    this.best.set(routineEntry.index, Math.min(this.best.get(routineEntry.index) ?? Infinity, d));
    return null;
  }
  closeWindow(routineEntry) {
    if (this.judged.has(routineEntry.index)) return null;
    this.judged.add(routineEntry.index);
    const best = this.best.get(routineEntry.index) ?? Infinity;
    const grade = gradeForDistance(best === Infinity ? 999 : best);
    this.counts[grade.name]++; this.score += grade.score;
    if (grade.name === 'MISS') this.combo = 0; else { this.combo++; this.maxCombo = Math.max(this.maxCombo, this.combo); }
    return grade;
  }
  snapshot() {
    return { name: this.name, score: this.score, combo: this.combo, maxCombo: this.maxCombo, counts: { ...this.counts } };
  }
  // Close every window in the routine (idempotent): use at set end so the
  // final move is judged even though no later entry ever becomes current.
  closeAll(routineEntries) {
    const out = [];
    for (const e of routineEntries || []) {
      const g = this.closeWindow(e);
      if (g) out.push(g);
    }
    return out;
  }
}
