import { useEffect, useRef } from 'react';

export function PointerEffects() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const layer = ref.current!,
      ctx = layer.getContext('2d');
    if (!ctx) return;
    const fine = matchMedia('(pointer:fine)');
    type Point = { x: number; y: number; time: number };
    let points: Point[] = [],
      splash: Point | undefined,
      halo: Point | undefined,
      art: Element | null = null,
      frame = 0;
    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      points = [];
      splash = halo = undefined;
      art = null;
      layer.width = layer.height = 0;
    }
    function draw(now: number) {
      frame = 0;
      if (!ctx) return;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      points = points.filter((p) => now - p.time < 340);
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#35e0ff';
      for (let i = 1; i < points.length; i++) {
        const p = points[i],
          prev = points[i - 1];
        ctx.globalAlpha = 0.82 * Math.max(0, 1 - (now - prev.time) / 340);
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      if (halo) {
        const { x, y, time } = halo;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 24);
        gradient.addColorStop(0, '#35e0ff44');
        gradient.addColorStop(1, '#35e0ff00');
        ctx.globalAlpha = Math.max(0, 1 - (now - time) / 260);
        ctx.fillStyle = gradient;
        ctx.fillRect(x - 24, y - 24, 48, 48);
        if (now - time > 260) halo = undefined;
      }
      if (splash) {
        const t = Math.max(0, (now - splash.time) / 300);
        ctx.globalAlpha = Math.max(0, 1 - t);
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          ctx.fillStyle = i % 2 ? '#c8ff2e' : '#35e0ff';
          ctx.beginPath();
          ctx.ellipse(
            splash.x + Math.cos(a) * 46 * t,
            splash.y + Math.sin(a) * 36 * t - 38 * t + 44 * t * t,
            4,
            2,
            a,
            0,
            7,
          );
          ctx.fill();
        }
        if (t >= 1) splash = undefined;
      }
      if (points.length || halo || splash) frame = requestAnimationFrame(draw);
      else clear();
    }
    function pointer(e: PointerEvent) {
      if (!fine.matches || e.pointerType !== 'mouse' || !(e.target instanceof Element)) return;
      const surface = e.target.closest('.shark[data-swim=true],.optical,.lab canvas,.portrait');
      const target = e.target.closest('a,button:enabled');
      if (art !== surface) {
        points = [];
        art = surface;
      }
      if (!surface && !target) {
        halo = undefined;
        return;
      }
      const p = { x: e.clientX, y: e.clientY, time: performance.now() };
      if (surface) {
        points.push(p);
        if (points.length > 36) points.shift();
      }
      if (target) {
        halo = p;
        if (e.type === 'pointerdown' && e.button === 0) splash = p;
      }
      if (!layer.width) {
        const scale = Math.min(
          devicePixelRatio,
          innerWidth < 768 ? 1 : 1.5,
          Math.sqrt(1600000 / (innerWidth * innerHeight)),
        );
        layer.width = innerWidth * scale;
        layer.height = innerHeight * scale;
        ctx?.scale(scale, scale);
      }
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const events = new AbortController(),
      options = { signal: events.signal, passive: true };
    window.addEventListener('pointermove', pointer, options);
    window.addEventListener('pointerdown', pointer, options);
    window.addEventListener('scroll', clear, options);
    window.addEventListener('resize', clear, options);
    document.addEventListener('visibilitychange', clear, options);
    return () => {
      events.abort();
      clear();
    };
  }, []);
  return (
    <canvas
      ref={ref}
      width="0"
      height="0"
      className="pointer"
      style={{ zIndex: 4 }}
      aria-hidden="true"
    />
  );
}
