// Draw only while navigating. Each invocation owns its frame and event listeners.
export function throwSlime(canvas: HTMLCanvasElement, origin: DOMRect, swap: () => void) {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    swap();
    return () => {};
  }
  const w = innerWidth,
    h = innerHeight,
    small = w < 768,
    dpr = Math.min(devicePixelRatio, small ? 1 : 1.25, Math.sqrt(1100000 / (w * h)));
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  const dx = origin.x + origin.width / 2 - w / 2,
    dy = origin.y + origin.height / 2 - h / 2;
  let frame = 0,
    done = false,
    last = 0,
    count = small ? 8 : 14;
  const start = performance.now();
  const commit = () => {
    if (!done) {
      done = true;
      swap();
    }
  };
  function clear() {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', finish);
    document.removeEventListener('visibilitychange', finish);
    document.removeEventListener('undertow:quiet', quiet);
    canvas.width = 0;
    canvas.height = 0;
  }
  function quiet() {
    clear();
    queueMicrotask(commit);
  }
  function finish() {
    clear();
    commit();
  }
  const lime = '#c8ff2e';
  function draw(c: CanvasRenderingContext2D, now: number) {
    const t = Math.max(0, now - start);
    if (t - last > 33) count = 6;
    last = t;
    if (t >= 880) {
      finish();
      return;
    }
    c.clearRect(0, 0, w, h);
    c.save();
    c.fillStyle = lime;
    c.strokeStyle = '#121419';
    c.lineWidth = 5;
    if (t < 410) {
      const u = Math.min(1, Math.max(0, (t - 70) / 160)),
        v = Math.max(0, (t - 230) / 180);
      c.translate(w / 2 + dx * (1 - u), h / 2 + dy * (1 - u) - Math.sin(u * Math.PI) * h * 0.14);
      c.rotate(Math.atan2(dy, dx));
      const r = 12 + 18 * Math.min(t / 70, 1) + Math.hypot(w, h) * 0.94 * v * v;
      c.scale(1 + Math.sin(u * Math.PI), 1);
      const shape = new Path2D();
      for (let i = 0; i <= 120; i++) {
        const a = (i * Math.PI) / 60,
          rad =
            r *
            (1 + v * (0.22 * Math.sin(7 * a) + 0.11 * Math.cos(13 * a) + 0.07 * Math.sin(4 * a)));
        shape.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      shape.closePath();
      c.translate(4, 8);
      c.fillStyle = '#763cff';
      c.fill(shape);
      c.translate(-4, -8);
      c.fillStyle = lime;
      c.stroke(shape);
      c.fill(shape);
      for (let i = 0; i < count; i++) {
        c.rotate(2.4);
        c.beginPath();
        c.ellipse(r * 1.65, 0, 12 * v, 7 * v, 0, 0, 7);
        c.fill();
      }
      c.fillStyle = '#f0e7d3';
      c.beginPath();
      c.ellipse(-r * 0.45, -r * 0.4, r * 0.21, r * 0.07, -0.6, 0, 7);
      c.fill();
    } else {
      // The opaque frame must have been presented before the route changes.
      if (!done || t <= 470) {
        c.fillRect(0, 0, w, h);
        if (t >= 440 && covered) commit();
        covered = true;
      } else {
        const progress = Math.min(1, (t - 470) / 390);
        const y = (h + 180) * progress ** 2 - 8;
        c.beginPath();
        c.moveTo(0, h);
        c.lineTo(0, y);
        const step = w / (small ? 6 : 14);
        for (let x = 0; x < w - 1; x += step) {
          const top = y - (70 + 55 * Math.sin((x / step) * 4)) * Math.sin(progress * 2);
          c.bezierCurveTo(x + step * 0.25, y, x + step * 0.12, top, x + step * 0.5, top);
          c.bezierCurveTo(x + step * 0.88, top, x + step * 0.75, y, x + step, y);
        }
        c.lineTo(w, h + 12);
        c.lineTo(0, h + 12);
        c.strokeStyle = '#35105c';
        c.lineWidth = 16;
        c.stroke();
        c.strokeStyle = '#35e0ff';
        c.lineWidth = 6;
        c.stroke();
        c.fill();
      }
    }
    c.restore();
    frame = requestAnimationFrame(tick);
  }
  let covered = false;
  function tick(now: number) {
    try {
      draw(ctx!, now);
    } catch {
      finish();
    }
  }
  window.addEventListener('resize', finish);
  document.addEventListener('visibilitychange', finish);
  document.addEventListener('undertow:quiet', quiet);
  frame = requestAnimationFrame(tick);
  return clear;
}
