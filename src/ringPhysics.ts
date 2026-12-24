export const pegs = [92, 268],
  tip = 120,
  dt = 1 / 120,
  aperture = 13,
  shaft = 3;
export type Ring = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  peg: number;
  slot: number;
};
export function createGame(seed = 42) {
  const rings: Ring[] = Array.from({ length: 8 }, (_, i) => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return {
      x: pegs[i >> 2] + ((i % 4) - 1.5) * 38,
      y: 279 - (seed / 4294967296) * 9,
      vx: 0,
      vy: 0,
      angle: 0,
      peg: -1,
      slot: -1,
    };
  });
  return { rings, cooldown: [0, 0], carry: 0 };
}
export type Game = ReturnType<typeof createGame>;
export function score(g: Game) {
  return g.rings.filter((r) => r.peg >= 0).length;
}
export function pump(g: Game, side: number) {
  if (g.cooldown[side] > 0) return false;
  g.cooldown[side] = 15;
  for (const r of g.rings) {
    const dx = pegs[side] - r.x;
    if (r.peg >= 0 || Math.abs(dx) > 90) continue;
    const force = Math.max(0, 1 - Math.abs(dx + (side ? 12 : -12)) / 105) * Math.min(1, r.y / 240);
    r.vy = Math.max(-530, r.vy - 565 * force);
    r.vx = Math.max(-155, Math.min(155, r.vx + dx * 2.1 * force));
  }
  return true;
}
export function canCatch(r: Ring, x: number, previousY: number) {
  return (
    r.peg < 0 &&
    previousY < tip &&
    r.y >= tip &&
    r.vy > 0 &&
    Math.hypot(r.vx, r.vy) < 255 &&
    Math.abs(r.angle) < 0.45 &&
    Math.abs(r.x - x) + shaft < aperture * Math.cos(r.angle)
  );
}
function step(g: Game) {
  for (let i = 0; i < 2; i++) if (g.cooldown[i]) g.cooldown[i]--;
  for (const r of g.rings) {
    if (r.peg >= 0) {
      r.y = Math.min(250 - 18 * r.slot, r.y + dt * 220);
      continue;
    }
    const before = r.y;
    // Vertical flow narrows near the surface, then fans out near the floor.
    const side = r.x < 180 ? 0 : 1,
      dx = pegs[side] - r.x;
    r.vx += (dx * (r.y < 230 ? 6 : 1.6) - r.vx * 3) * dt;
    r.vy += (410 - r.vy * 1.32) * dt;
    r.x += r.vx * dt;
    r.y += r.vy * dt;
    r.angle += (Math.atan(r.vx / 115) - r.angle) * dt * 6;
    if (r.y < 10) {
      r.y = 10;
      r.vy = Math.abs(r.vy) * 0.22;
    }
    if (r.y > 282) {
      r.y = 282;
      r.vy = -Math.abs(r.vy) * 0.16;
    }
    if (canCatch(r, pegs[side], before)) {
      const slot = g.rings.filter((other) => other.peg === side).length;
      if (slot < 4) {
        r.peg = side;
        r.slot = slot;
        r.x = pegs[side];
        r.angle = r.vx = r.vy = 0;
      }
    }
  }
  // Elliptical separation in the front view. Captured rings slide along their shaft.
  for (const [i, a] of g.rings.entries()) {
    if (a.peg >= 0) continue;
    for (let j = 0; j < i; j++) {
      const b = g.rings[j];
      if (b.peg >= 0) continue;
      const dx = (a.x - b.x) / 35,
        dy = (a.y - b.y) / 13,
        d = Math.hypot(dx, dy);
      if (d >= 1) continue;
      const k = (1 - d) * 0.5;
      const sx = d ? dx / d : 1,
        sy = d ? dy / d : 0;
      a.x += sx * k * 35;
      b.x -= sx * k * 35;
      a.y += sy * k * 13;
      b.y -= sy * k * 13;
    }
  }
  for (const r of g.rings) {
    if (r.x < 18 || r.x > 342) r.vx *= -0.45;
    r.x = Math.max(18, Math.min(342, r.x));
    r.y = Math.max(10, Math.min(282, r.y));
  }
}
export function advance(g: Game, seconds: number) {
  g.carry += Math.min(0.1, Math.max(0, seconds));
  for (let i = 0; i < 12 && g.carry + 1e-10 >= dt; i++) {
    step(g);
    g.carry -= dt;
  }
}
