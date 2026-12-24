// Independent visual clock. Fish never enter the physics model.
const shoal = [
  [44, 0.29, 0.4, 1, '#80e6c3'],
  [76, 0.42, 2.5, 0.78, '#ffab7d'],
  [104, 0.25, 4.1, 0.86, '#e5b8f9'],
  [157, 0.32, 6, 0.68, '#98c6ff'],
  [192, 0.36, 3.5, 0.85, '#f8da84'],
] as const;
const bodies = [
  new Path2D('M-10 0L-18 -7L-16 7Z M-11 0Q-4 -14 12 0Q-4 13 -11 0'),
  new Path2D('M-10 0L-18 -5L-14 0L-18 6Z M-11 0L-2 -10Q7 -6 10 0L-2 10Z'),
  new Path2D('M-11 0L-17 -6L-17 6Z M-11 0Q3 -9 15 0Q3 9 -11 0'),
];
export function fish(c: CanvasRenderingContext2D, t: number, jets: number[]) {
  c.save();
  c.globalAlpha = 0.76;
  shoal.forEach(([depth, speed, offset, size, color], i) => {
    const phase = t * speed + offset,
      x = 180 + 142 * Math.sin(phase);
    const wake = Math.max(0, 1 - (t - jets[x < 180 ? 0 : 1]) / 0.36);
    c.save();
    c.translate(x, depth + 5 * Math.sin(phase * 4) - 9 * Math.sin(wake * Math.PI));
    c.scale(size * Math.tanh(9 * Math.cos(phase)), size);
    c.fillStyle = color;
    c.fill(bodies[i % 3]);
    c.fillStyle = '#102739';
    c.beginPath();
    c.arc(5, -1, 1.7, 0, 7);
    c.fill();
    c.fillStyle = '#ffffffaf';
    c.fillRect(-5, -3, 2, 6);
    c.restore();
  });
  c.restore();
}
