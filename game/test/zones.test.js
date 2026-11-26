import { test } from 'node:test';
import assert from 'node:assert/strict';
import { centroid, ZoneAssigner } from '../zones.js';

const personAt = x => ({
  nose: [x, 0.1], leftShoulder: [x - 0.05, 0.3], rightShoulder: [x + 0.05, 0.3],
  leftHip: [x - 0.04, 0.55], rightHip: [x + 0.04, 0.55],
  leftWrist: [x - 0.1, 0.4], rightWrist: [x + 0.1, 0.4],
});

test('centroid averages body core joints', () => {
  const [x, y] = centroid(personAt(0.3));
  assert.ok(Math.abs(x - 0.3) < 0.02 && y > 0.2 && y < 0.45);
});

test('two dancers get left-to-right slots on entry', () => {
  const z = new ZoneAssigner();
  const out = z.assign([personAt(0.7), personAt(0.25)]);
  assert.equal(centroid(out[0])[0], 0.25);
  assert.equal(centroid(out[1])[0], 0.7);
});

test('crossing dancers keep their slots (nearest-centroid continuity)', () => {
  const z = new ZoneAssigner();
  z.assign([personAt(0.3), personAt(0.6)]);
  // they walk toward each other over frames, then cross
  for (const [a, b] of [[0.35, 0.55], [0.4, 0.5], [0.48, 0.44], [0.55, 0.38]]) {
    const out = z.assign([personAt(a), personAt(b)]);
    assert.ok(Math.abs(centroid(out[0])[0] - a) < 0.06, `slot0 follows left dancer: ${centroid(out[0])[0]} vs ${a}`);
    assert.ok(Math.abs(centroid(out[1])[0] - b) < 0.06);
  }
});

test('a dancer leaving yields null, a fifth dancer is capped out', () => {
  const z = new ZoneAssigner(2);
  z.assign([personAt(0.3), personAt(0.6)]);
  const out = z.assign([personAt(0.32)]);
  assert.ok(out[0]); assert.equal(out[1], null);
  const z4 = new ZoneAssigner(4);
  const five = z4.assign([0.1, 0.3, 0.5, 0.7, 0.9].map(personAt));
  assert.equal(five.filter(Boolean).length, 4);
});
