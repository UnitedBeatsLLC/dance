import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';

const { server } = await import('../server.js');
let base;
before(async () => { await new Promise(r => server.listen(0, r)); base = `http://localhost:${server.address().port}`; });
after(() => server.close());

const call = async (path, payload) => {
  const r = await fetch(base + path, payload === undefined
    ? {}
    : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
  return r.json();
};

test('controller HTTP flow: join -> pose -> tv state -> leave', async () => {
  const join = await call('/api/controller/join', { name: 'Ana' });
  assert.equal(join.ok, true);
  assert.equal(join.slot, 0);
  const pose = await call('/api/controller/pose', { code: join.code, moveId: 'jack' });
  assert.equal(pose.ok, true);
  const state = await call('/api/tv/state');
  assert.equal(state.players[0].moveId, 'jack');
  assert.equal(state.players[0].name, 'Ana');
  assert.equal((await call('/api/controller/leave', { code: join.code })).ok, true);
  assert.equal((await call('/api/tv/state')).players.length, 0);
});

test('directory URL returns 404, not 500', async () => {
  const r = await fetch(base + '/test');
  assert.equal(r.status, 404);
});

test('health + static controller page serve', async () => {
  assert.equal((await call('/api/health')).ok, true);
  const r = await fetch(base + '/controller.html');
  assert.equal(r.status, 200);
  assert.match(await r.text(), /DANCE/);
});
