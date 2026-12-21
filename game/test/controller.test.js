import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ControllerRoom, MAX_CONTROLLERS } from '../controller.js';

test('join assigns slots in order; 5th dancer rejected; blank name rejected', () => {
  const room = new ControllerRoom();
  assert.equal(room.join('  ').ok, false);
  const a = room.join('Ana'); assert.equal(a.slot, 0);
  assert.equal(room.join('Bo').slot, 1);
  room.join('Cy'); room.join('Di');
  assert.equal(room.join('Ed').ok, false);
  assert.equal(room.players.length, MAX_CONTROLLERS);
});

test('submit validates code and move; state reflects latest per slot', () => {
  const room = new ControllerRoom();
  const a = room.join('Ana');
  assert.equal(room.submit('NOPE', 'jack').ok, false);
  assert.equal(room.submit(a.code, 'moonwalk').ok, false);
  assert.deepEqual(room.submit(a.code, 'jack'), { ok: true, slot: 0, moveId: 'jack' });
  room.submit(a.code, 'kick');
  const s = room.state();
  assert.equal(s.players[0].moveId, 'kick', 'latest tap wins');
  assert.ok(s.moves.includes('hands-up'));
});

test('mid-set leave keeps remaining slots stable; rejoin reuses freed slot', () => {
  const room = new ControllerRoom();
  const a = room.join('Ana'); const b = room.join('Bo');
  assert.equal(a.slot, 0); assert.equal(b.slot, 1);
  assert.equal(room.leave(a.code), true);
  assert.deepEqual(room.state().players.map(p => p.slot), [1]);
  const c = room.join('Cy');
  assert.equal(c.slot, 0);
  assert.deepEqual(room.state().players.map(p => p.slot).sort(), [0, 1]);
  assert.equal(room.submit(b.code, 'jack').slot, 1);
});

test('leave frees the slot; remaining dancers keep working', () => {
  const room = new ControllerRoom();
  const a = room.join('Ana'); room.join('Bo');
  assert.equal(room.leave(a.code), true);
  assert.equal(room.leave(a.code), false);
  assert.equal(room.state().players.length, 1);
});
