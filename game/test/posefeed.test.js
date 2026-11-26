import { test } from 'node:test';
import assert from 'node:assert/strict';
import { landmarksToPose, personsToPoses, LANDMARK_INDEX } from '../posefeed.js';

const fakeLandmarks = (dx = 0) => Array.from({ length: 33 }, (_, i) => ({ x: dx + i / 100, y: i / 50, z: 0, visibility: 1 }));

test('conversion maps MediaPipe indices to DANCE joints', () => {
  const lm = fakeLandmarks();
  const pose = landmarksToPose(lm);
  assert.deepEqual(pose.nose, [lm[0].x, lm[0].y]);
  assert.deepEqual(pose.leftWrist, [lm[15].x, lm[15].y]);
  assert.deepEqual(pose.rightAnkle, [lm[28].x, lm[28].y]);
  assert.equal(Object.keys(pose).length, Object.keys(LANDMARK_INDEX).length);
});

test('short or malformed landmark arrays are rejected, never half-poses', () => {
  assert.equal(landmarksToPose([{ x: 0, y: 0 }]), null);
  assert.equal(landmarksToPose('nope'), null);
  const bad = fakeLandmarks(); bad[11] = { x: 'a', y: 1 };
  assert.equal(landmarksToPose(bad), null);
});

test('multi-person conversion keeps every valid person, drops invalid ones', () => {
  const out = personsToPoses([fakeLandmarks(0), [{ x: 0, y: 0 }], fakeLandmarks(0.5)]);
  assert.equal(out.length, 2);
  assert.notDeepEqual(out[0].nose, out[1].nose);
});
