import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, pump, advance, score, canCatch, tip } from '../src/ringPhysics.ts';
test('local impulse, cooldown and velocity cap', () => {
  const g = createGame();
  assert(pump(g, 0));
  assert(!pump(g, 0));
  assert.equal(g.rings[6].vy, 0);
  assert(g.rings[1].vy < 0 && g.rings[1].vy >= -530);
  advance(g, 0.1);
  advance(g, 0.03);
  assert(pump(g, 0));
});
test('aperture, angle, crossing direction, speed and duplicate rejection', () => {
  const r = { ...createGame().rings[0], x: 92, y: tip, vy: 90 };
  assert(canCatch(r, 92, 119));
  for (const patch of [
    { x: 103 },
    { vy: -3 },
    { vy: 0 },
    { vy: 300 },
    { angle: 0.6 },
    { peg: 0 },
    { y: 110 },
  ])
    assert(!canCatch({ ...r, ...patch }, 92, 119));
  assert(!canCatch(r, 92, 121));
});
test('bounds under sustained input, separation, reset and catch-up limit', () => {
  const g = createGame();
  Object.assign(g.rings[0], g.rings[1]);
  advance(g, 10);
  assert.notEqual(g.rings[0].x, g.rings[1].x);
  const h = createGame();
  advance(h, 10);
  const k = createGame();
  advance(k, 0.1);
  assert.deepEqual(h, k);
  for (let i = 0; i < 3600; i++) {
    pump(g, i % 2);
    advance(g, 1 / 120);
    for (const r of g.rings) assert(r.x >= 18 && r.x <= 342 && r.y >= 10 && r.y <= 282);
  }
  assert.equal(score(createGame()), 0);
  assert.deepEqual(createGame(), createGame(42));
});
function play(fps) {
  const g = createGame();
  for (let frame = 0; frame < fps * 9; frame++) {
    if (frame % (3 * fps) === 0 || frame % (3 * fps) === fps / 5) {
      pump(g, 0);
      pump(g, 1);
    }
    advance(g, 1 / fps);
  }
  return g;
}
test('eight real captures, four slots per peg, no rescore, frame-rate independent', () => {
  const g = play(60);
  assert.equal(score(g), 8);
  for (const side of [0, 1])
    assert.deepEqual(
      g.rings
        .filter((r) => r.peg === side)
        .map((r) => r.slot)
        .sort(),
      [0, 1, 2, 3],
    );
  for (const fps of [30, 120]) assert.deepEqual(play(fps).rings, g.rings);
  const settled = structuredClone(g.rings);
  pump(g, 1);
  advance(g, 0.1);
  assert.deepEqual(g.rings, settled);
});
