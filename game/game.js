// DANCE TV playfield: target dancer on screen, up to 4 friends tracked on the same routine.
// Mirror mode: pressing a move key adopts that canonical pose (with honest scoring through
// the same pose-distance core the camera path will use). Camera preview is optional garnish;
// MediaPipe Pose, when loaded by the page, can feed real poses via window.__dancePose hook.
import { MOVES, moveById, generateRoutine, PlayerTracker, presetById } from './moves.js';

const canvas = document.getElementById('stage'), ctx = canvas.getContext('2d');
const $ = id => document.getElementById(id);
const KEY_POSE = { KeyQ: 'hands-up', KeyW: 't-left', KeyE: 't-right', KeyR: 'cross', KeyT: 'jack', KeyY: 'kick' };
const COLORS = ['#c084fc', '#4ade80', '#facc15', '#7dd3fc'];

let routine = null, players = [], startAt = 0, audioCtx = null, playing = false;
let currentPoseByPlayer = players.map(() => null);
let phoneNames = []; // phone dancer name by TV slot, from /api/tv/state polls
let starting = false; // guards overlapping START presses (incl. backgrounded tabs)
let wallStart = 0; // backup-clock anchor when AudioContext stays suspended
// Unified clock: audio clock when it runs, wall clock otherwise, so a blocked
// AudioContext can never freeze scoring silently (prior hang: currentTime stuck).
const nowSec = () => (audioCtx && audioCtx.state === 'running')
  ? audioCtx.currentTime
  : (performance.now() - wallStart) / 1000;
const resumeWithTimeout = (ctx, ms = 1500) => Promise.race([
  ctx.resume(),
  new Promise((_, reject) => setTimeout(() => reject(new Error('audio-timeout')), ms)),
]);

function drawStick(pose, cx, scale, color, label) {
  if (!pose) return;
  const P = j => pose[j] ? [cx + (pose[j][0] - 0.5) * 2 * scale, 60 + pose[j][1] * scale * 2.4] : null;
  ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const seg = (a, b) => { const A = P(a), B = P(b); if (A && B) { ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(...B); ctx.stroke(); } };
  seg('leftShoulder', 'leftElbow'); seg('leftElbow', 'leftWrist');
  seg('rightShoulder', 'rightElbow'); seg('rightElbow', 'rightWrist');
  seg('leftShoulder', 'rightShoulder'); seg('leftHip', 'rightHip');
  seg('leftShoulder', 'leftHip'); seg('rightShoulder', 'rightHip');
  seg('leftHip', 'leftKnee'); seg('leftKnee', 'leftAnkle');
  seg('rightHip', 'rightKnee'); seg('rightKnee', 'rightAnkle');
  ctx.fillStyle = color; ctx.font = 'bold 18px system-ui'; ctx.textAlign = 'center';
  ctx.fillText(label, cx, 545); ctx.textAlign = 'left';
}
const FULL = id => {
  const base = { nose: [0.5, 0.08], leftShoulder: [0.4, 0.28], rightShoulder: [0.6, 0.28], leftElbow: [0.35, 0.45], rightElbow: [0.65, 0.45], leftWrist: [0.35, 0.62], rightWrist: [0.65, 0.62], leftHip: [0.43, 0.55], rightHip: [0.57, 0.55], leftKnee: [0.42, 0.75], rightKnee: [0.58, 0.75], leftAnkle: [0.42, 0.95], rightAnkle: [0.58, 0.95] };
  return { ...base, ...moveById(id).pose };
};

function currentEntry() {
  if (!routine || !playing) return null;
  const t = nowSec() - startAt;
  return routine.routine.find(e => t >= e.time && t < e.time + e.windowSec) || null;
}
function renderScores() {
  $('scores').innerHTML = players.map((p, i) => {
    const s = p.snapshot();
    const phone = phoneNames[i] ? ` (phone: ${phoneNames[i]})` : '';
    return `<div class="score" style="border-left:4px solid ${COLORS[i]}">${s.name}${phone}: <strong>${s.score}</strong> - combo ${s.combo} - ${Object.entries(s.counts).map(([k, v]) => `${k[0]}${v}`).join(' ')}</div>`;
  }).join('');
  const joined = phoneNames.filter(Boolean);
  $('phones').textContent = joined.length ? `Phones: ${joined.join(', ')}` : 'Phones: none joined';
}
function renderPreview(entry) {
  const el = $('nextUp');
  if (!entry || !routine) { if (el) el.textContent = 'Next: —'; return []; }
  const upcoming = routine.routine.slice(entry.index + 1, entry.index + 5);
  if (el) el.textContent = upcoming.length ? `Next: ${upcoming.map(e => moveById(e.moveId).name).join(' → ')}` : 'Next: final move — finish strong!';
  return upcoming;
}
function frame() {
  if (!playing) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const entry = currentEntry();
  const t = nowSec() - startAt;
  if (entry) {
    const moveName = moveById(entry.moveId).name.toUpperCase();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 44px system-ui';
    ctx.fillText(moveName, 16, 70);
    drawStick(FULL(entry.moveId), 240, 150, '#ffffff', moveName);
    const upcoming = renderPreview(entry);
    upcoming.forEach((e, k) => {
      ctx.globalAlpha = 0.5 - k * 0.08;
      drawStick(FULL(e.moveId), 640 + k * 78, 30, '#f0abfc', '');
      ctx.globalAlpha = 1;
    });
    // feed + close windows
    for (let i = 0; i < players.length; i++) {
      players[i].feed(entry, currentPoseByPlayer[i]);
      const prev = routine.routine[entry.index - 1];
      if (prev) players[i].closeWindow(prev);
    }
  }
  players.forEach((p, i) => drawStick(currentPoseByPlayer[i] || FULL('hands-up'), 480 + i * 115, 62, COLORS[i], p.name));
  ctx.fillStyle = '#b3a6cc'; ctx.font = 'bold 20px system-ui';
  ctx.fillText(routine ? `t=${Math.floor(t)}s / ${routine.durationSec}s - psytrance set @ ${routine.bpm} BPM` : '', 16, 24);
  if (t > (routine?.durationSec || 0)) {
    for (const entry of routine.routine) for (const p of players) p.closeAll([entry]);
    playing = false;
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 52px system-ui';
    ctx.fillText('SET COMPLETE - GG', 240, 280);
    const el = $('nextUp');
    if (el) el.textContent = 'Next: —';
  }
  renderScores();
  if (playing) requestAnimationFrame(frame);
}
async function start() {
  if (starting) {
    if ($('nextUp')) $('nextUp').textContent = 'Still starting… one moment.';
    return;
  }
  starting = true;
  try {
    if ($('nextUp')) $('nextUp').textContent = 'Starting audio…';
    wallStart = performance.now(); // anchor backup clock before the resume race
    try {
      if (!audioCtx) audioCtx = new AudioContext();
      await resumeWithTimeout(audioCtx, 1500);
    } catch { /* fall through to the state check below */ }
    const audioLive = !!(audioCtx && audioCtx.state === 'running');
    if (!audioLive && $('nextUp')) {
      $('nextUp').textContent = 'Audio blocked — running silent, scores still count. Click the page, then START again for sound.';
    }
    routine = generateRoutine({ bpm: Number($('bpm').value), minutes: Number($('minutes').value), seed: 7 });
    const n = Math.min(4, Math.max(1, Number($('players').value)));
    players = Array.from({ length: n }, (_, i) => new PlayerTracker(`Dancer ${i + 1}`));
    currentPoseByPlayer = players.map(() => null);
    phoneNames = players.map(() => null);
    if (audioLive && $('nextUp')) $('nextUp').textContent = 'Next: get ready…';
    if (typeof zoneAssigner !== 'undefined') zoneAssigner.reset();
    startAt = nowSec() + 1;
    playing = true; frame();
  } finally {
    starting = false;
  }
}
// Real-pose hooks. MediaPipe multi-pose calls __dancePersons with every person
// found in the frame; ZoneAssigner keeps dancers in stable slots across frames
// (no score swaps when friends cross). __dancePose (single, per-slot) also works.
import { ZoneAssigner } from './zones.js';
const zoneAssigner = new ZoneAssigner(4);
window.__dancePersons = persons => { currentPoseByPlayer = zoneAssigner.assign(persons); };
window.__dancePose = (playerIndex, pose) => { currentPoseByPlayer[playerIndex] = pose; };

addEventListener('keydown', e => {
  if (e.code === 'Enter') { start(); return; }
  const moveId = KEY_POSE[e.code];
  if (!moveId) return;
  e.preventDefault();
  // Mirror mode: every dancer still looking for the move adopts it; scoring stays honest
  // because the adopted pose goes through the same pose-distance core.
  currentPoseByPlayer = currentPoseByPlayer.map(() => FULL(moveId));
});
// Phone controllers: poll the room the server hosts; a phone's latest tap
// becomes that slot's pose (same canonical-pose path as mirror mode/camera).
setInterval(async () => {
  try {
    const r = await fetch('/api/tv/state');
    if (!r.ok) return;
    const state = await r.json();
    for (const p of state.players) {
      if (p.slot < phoneNames.length) phoneNames[p.slot] = p.name;
      if (p.moveId) currentPoseByPlayer[p.slot] = FULL(p.moveId);
    }
  } catch { /* server without controller API (static hosting): mirror/camera only */ }
}, 400);

$('preset').onchange = e => {
  if (e.target.value === 'custom') return;
  const p = presetById(e.target.value);
  $('bpm').value = p.bpm; $('minutes').value = p.minutes;
};

$('startBtn').onclick = start;
$('stopBtn').onclick = () => {
  if (!playing || !routine) return; // truthful no-op when no set runs
  for (const entry of routine.routine) for (const p of players) p.closeAll([entry]);
  playing = false; // frame loop exits on next tick; scores stay final
  renderScores();
};
$('camBtn').onclick = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    $('cam').srcObject = stream; $('cam').classList.remove('hidden');
  } catch { alert('Camera unavailable - mirror mode still works.'); }
};
let poseFeed = null;
$('poseBtn').onclick = async () => {
  if (poseFeed) { poseFeed.stop(); poseFeed = null; $('poseStat').textContent = 'Pose: mirror mode (tracking stopped)'; return; }
  try {
    const { startPoseFeed } = await import('./posefeed.js');
    $('cam').classList.remove('hidden');
    poseFeed = await startPoseFeed($('cam'), poses => window.__dancePersons(poses), {
      onStatus: s => { $('poseStat').textContent = 'Pose: ' + s; },
    });
    $('poseStat').textContent = 'Pose: tracking live - dance in frame! (click again to stop)';
  } catch (e) {
    $('poseStat').textContent = 'Pose unavailable: ' + e.message;
  }
};
