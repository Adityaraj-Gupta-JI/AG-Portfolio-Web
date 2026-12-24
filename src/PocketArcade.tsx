import { useEffect, useRef, useState } from 'react';
import { fish } from './aquarium';
import { advance, createGame, pegs, pump, score, tip, type Game } from './ringPhysics';
import './arcade.css';

type Water = { time: number; jets: number[] };
const freshWater = (): Water => ({ time: 0, jets: [-1, -1] });
function paint(c: CanvasRenderingContext2D, g: Game, quiet: boolean, water: Water) {
  c.setTransform(1.5, 0, 0, 1.5, 0, 0);
  c.clearRect(0, 0, 360, 300);
  c.lineCap = 'round';
  function line(path: string, color: string, width: number) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke(new Path2D(path));
  }
  line('M-5 246 Q50 275 110 245 T255 251 T390 230', '#174c61', 60);
  line('M-10 285 Q50 260 160 289 T380 268', '#21707b', 46);
  for (const x of [24, 336]) {
    c.save();
    c.translate(x, 293);
    c.scale(x === 24 ? 1 : -1, 1);
    line('M0 0Q12 -48 0 -85 M5 -39Q31 -35 31 -66 M5 -24Q-16 -35 -14 -52', '#ff745e', 8);
    c.restore();
  }
  for (let j = 0; j < 26; j++) {
    c.beginPath();
    c.arc((j * 73) % 360, (j * 37) % 300, 1 + (j % 4), 0, 7);
    c.lineWidth = 1;
    c.strokeStyle = '#a4ffff77';
    c.stroke();
  }
  fish(c, water.time, water.jets);
  for (const [i, x] of pegs.entries()) {
    line('M' + x + ' ' + tip + 'V260 M' + (x - 21) + ' 260h42', '#081f31', 11);
    line('M' + x + ' ' + tip + 'V260 M' + (x - 21) + ' 260h42', '#f0e7d3', 6);
    if (g.cooldown[i] && !quiet)
      for (const dx of [-18, 0, 18])
        line('M' + (x + dx) + ' 299l' + dx + ' -' + (12 + g.cooldown[i] * 4), '#35e0ffaa', 3);
  }
  g.rings.forEach((r, i) => {
    c.save();
    c.translate(r.x, r.y);
    c.rotate(r.angle);
    const color = [
      '#ff489a',
      '#ffe054',
      '#b592ff',
      '#35e0ff',
      '#c8ff2e',
      '#ff842d',
      '#68ffc2',
      '#ff5252',
    ][i];
    c.beginPath();
    c.ellipse(0, 0, 15, 5, 0, 0, 7);
    c.strokeStyle = '#061624';
    c.lineWidth = 7;
    c.stroke();
    c.strokeStyle = color;
    c.lineWidth = 4.5;
    c.stroke();
    if (r.peg >= 0) line('M0 -9V0', '#f0e7d3', 6);
    line('M-12 2l4 2', '#fff', 1.6);
    c.restore();
  });
}
export default function PocketArcade({
  quiet,
  award,
  claimed,
}: {
  claimed: boolean;
  quiet: boolean;
  award: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null),
    game = useRef<Game | null>(null);
  const [state, set] = useState<'ready' | 'running' | 'paused' | 'complete'>('ready');
  const [count, show] = useState(0);
  const water = useRef(freshWater());
  const running = state === 'running';
  const reward = useRef(award);
  useEffect(() => {
    reward.current = award;
  }, [award]);
  useEffect(() => {
    const surface = canvas.current!;
    function pause() {
      set((s) => (s === 'running' ? 'paused' : s));
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    });
    observer.observe(surface);
    document.addEventListener('visibilitychange', pause);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', pause);
    };
  }, []);
  useEffect(() => {
    const ctx = canvas.current!.getContext('2d')!;
    const g = game.current;
    if (!g) {
      ctx.clearRect(0, 0, 540, 450);
      return;
    }
    paint(ctx, g, quiet, water.current);
    if (!running) return;
    let frame = 0,
      last = performance.now(),
      old = score(g);
    function loop(now: number) {
      if (!g) return;
      const elapsed = Math.max(0, (now - last) / 1000);
      advance(g, elapsed);
      if (!quiet) water.current.time += Math.min(0.1, elapsed);
      last = now;
      paint(ctx, g, quiet, water.current);
      const n = score(g);
      if (n !== old) {
        show(n);
        old = n;
      }
      if (n === 8 && g.rings.every((r) => r.y >= 250 - r.slot * 18)) {
        set('complete');
        reward.current();
        return;
      }
      frame = requestAnimationFrame(loop);
    }
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [running, quiet, state]);
  function jet(side: number) {
    if (running && game.current && pump(game.current, side) && !quiet)
      water.current.jets[side] = water.current.time;
  }
  return (
    <section
      className="arcade"
      aria-label="Pocket Arcade"
      onKeyDown={(e) => {
        if (!running || e.altKey || e.metaKey || e.ctrlKey) return;
        const key = e.key.toLowerCase();
        if (['a', 'd', 'arrowleft', 'arrowright'].includes(key)) {
          e.preventDefault();
          if (!e.repeat) jet(key === 'a' || key === 'arrowleft' ? 0 : 1);
        }
      }}
    >
      <div className="toy">
        <div className="stamp">
          UNDERTOW <span>✦</span> RING TOSS
        </div>
        <div className="glass">
          <canvas
            width={540}
            height={450}
            ref={canvas}
            role="img"
            aria-label="Water chamber with eight rings and two pegs"
          />
          {state === 'ready' && (
            <div className="screen">
              <strong>
                RING
                <br />
                TOSS
              </strong>
              <span>Press Play to fill the tank</span>
            </div>
          )}
        </div>
        <div className="actions gameControls">
          <button
            disabled={state === 'complete'}
            onClick={() => {
              if (!game.current) game.current = createGame();
              set(running ? 'paused' : 'running');
            }}
          >
            {running
              ? 'Pause'
              : state === 'paused'
                ? 'Resume'
                : state === 'complete'
                  ? 'Complete'
                  : 'Play'}
          </button>
          <button
            onClick={() => {
              game.current = null;
              water.current = freshWater();
              show(0);
              set('ready');
            }}
          >
            Reset game
          </button>
        </div>
        <div className="jets">
          {['Left', 'Right'].map((name, i) => (
            <button key={name} disabled={!running} onClick={() => jet(i)}>
              {name} jet
            </button>
          ))}
        </div>
      </div>
      <div>
        <small>Clubhouse / Pocket Arcade</small>
        <h2>Ring toss</h2>
        <p>
          Land four rings on each peg. Tap a jet twice in quick succession, then let the rings drift
          down. A ring has to slow down and slip over the tip to count.
        </p>
        <p>
          Use the left and right pumps or press A and D or the arrow keys while a game control has
          focus.
        </p>

        <p role="status">
          {count} / 8 rings · {state === 'complete' ? 'Complete! Four on each peg.' : state}
        </p>
        <details>
          <summary>Collect without playing</summary>
          <p>The shark has waived the swimming test.</p>
          <button disabled={claimed} onClick={award}>
            {claimed ? 'Ring Wrangler collected' : 'Claim Ring Wrangler'}
          </button>
        </details>
      </div>
    </section>
  );
}
