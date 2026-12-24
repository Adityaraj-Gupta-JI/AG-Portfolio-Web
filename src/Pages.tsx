import { RainbowBurst } from './RainbowBurst';
import { useCallback, useContext } from 'react';
import { SharkMotion, useVisible } from './motion';
import PocketArcade from './PocketArcade';
import { stickers, rewards, useCollection } from './collectibles';
import { useEffect, useRef, useState } from 'react';
import { github, projects } from './projects';
import { Curve, Portrait, Rows, Shark } from './Home';

function Archive() {
  const [filter, set] = useState('All');
  return (
    <>
      <h1>Archive</h1>
      <div className="actions">
        {['All', ...projects.map((p) => p.discipline)].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="split archive">
        <aside>
          <small>Specimen index / 01–04</small>
          <Shark />
          <a className="link" href={github + '?tab=repositories'}>
            All repositories ↗
          </a>
        </aside>
        <Rows filter={filter} />
      </div>
    </>
  );
}
const implementation = [
  'The Go pipeline maps a Windows environment into a canonical profile and translates paths into a Linux migration package.',
  'The repository lays out a research plan for finite tile systems and program termination. It documents the questions and proposed methods.',
  'The experimental multitenant workspace brings database connections, schema exploration and SQL queries into a single interface.',
  'Browser nodes sign transactions, track unspent outputs, run proof of work and validate blocks.',
];
function Lab({ paused }: { paused: boolean }) {
  const { found, unlock } = useCollection();
  const low = useRef(false);
  const ref = useRef<HTMLCanvasElement>(null),
    phase = useRef(0);
  const visible = useVisible(ref);
  const [power, setPower] = useState(50),
    [running, play] = useState(false);
  useEffect(() => {
    const c = ref.current!.getContext('2d')!;
    let frame = 0,
      last = 0;
    function draw(time: number) {
      if (last) phase.current += Math.min(50, time - last) * 0.001;
      last = time;
      c.clearRect(0, 0, 900, 600);
      for (let j = 0; j < 52; j++) {
        c.beginPath();
        c.strokeStyle = j % 2 ? '#35e0ff' : '#996cff';
        c.lineWidth = 3;
        for (let x = 0; x <= 900; x += 4) {
          const t = phase.current;
          const wave = Math.sin(0.014 * x + j * 0.075 + t) + Math.sin(0.019 * x - j * 0.1 - t);
          c.lineTo(x, 108 + j * 7.4 + power * 0.52 * wave);
        }
        c.stroke();
      }
      if (running && !paused && visible) frame = requestAnimationFrame(draw);
    }
    draw(0);
    return () => cancelAnimationFrame(frame);
  }, [power, running, paused, visible]);
  return (
    <>
      <h1>Research lab</h1>
      <div className="split lab">
        <canvas
          ref={ref}
          width="900"
          height="600"
          role="img"
          aria-label="Two sine waves added across rows of cyan and violet lines"
        />
        <div>
          <small>Visual experiment / 01</small>
          <h2>Current field</h2>
          <p>
            Each line adds two sine waves. Peaks reinforce one another. A peak and a matching trough
            cancel out. Turn intensity down to zero to see the underlying grid.
          </p>
          <label>
            Intensity · {power}
            <input
              type="range"
              value={power}
              onChange={(e) => {
                const n = +e.target.value;
                setPower(n);
                if (!n) low.current = true;
                if (low.current && n === 100) unlock(rewards[1]);
              }}
            />
          </label>
          <div className="actions">
            <button disabled={paused} onClick={() => play(!running)}>
              {paused ? 'Motion off' : running ? 'Pause' : 'Play'}
            </button>
            <button
              onClick={() => {
                phase.current = 0;
                play(false);
                setPower(50);
              }}
            >
              Reset
            </button>
          </div>
          <p role="status">
            {found.includes(rewards[1])
              ? found.length === stickers.length + rewards.length
                ? '✦ Full set! All six stickers collected.'
                : 'Current Cartographer unlocked in the Clubhouse.'
              : 'For a sticker, map both extremes. Start at zero.'}
          </p>
          <a className="link" href="/archive/resolvex">
            Research plan · ResolveX ↗
          </a>
        </div>
      </div>
    </>
  );
}
function Club({ paused }: { paused: boolean }) {
  const { found, local, unlock, reset } = useCollection();
  const shark = useContext(SharkMotion);
  const tank = useRef<HTMLDivElement>(null);
  const inView = useVisible(tank);
  const [dog, reveal] = useState(false),
    [pulse, fire] = useState(0),
    [confirming, confirm] = useState(false);
  const clearBurst = useCallback(() => fire(0), []);
  useEffect(() => {
    if (!inView) fire(0);
  }, [inView]);
  const total = stickers.length + rewards.length;
  const previous = useRef(found.length);
  const [celebrating, celebrate] = useState(false);
  useEffect(() => {
    if (found.length === total && previous.current < total && !paused) celebrate(true);
    if (paused || found.length < total) celebrate(false);
    previous.current = found.length;
  }, [found.length, total, paused]);
  return (
    <>
      <h1>Clubhouse</h1>
      <div className="split club">
        <div>
          <div className="tank" ref={tank}>
            <Shark />
            {pulse > 0 && inView && <RainbowBurst key={pulse} still={paused} clear={clearBurst} />}
          </div>
          <p aria-live="polite">
            {dog
              ? 'Found the dog. The shark remains in charge.'
              : 'The shark has not passed code review.'}
          </p>
          <div className="actions">
            <button
              className="shark-mode"
              aria-pressed={shark.enabled}
              aria-describedby={paused ? 'suppression' : undefined}
              onClick={shark.toggle}
            >
              Shark Mode {shark.enabled ? 'ON' : 'OFF'}
            </button>
            <button
              className="laser"
              onClick={() => {
                if (!inView) tank.current?.scrollIntoView({ block: 'center' });
                fire((n) => n + 1);
              }}
            >
              Rainbow burst
            </button>
            <button
              aria-controls="den"
              aria-expanded={dog}
              onClick={() => {
                reveal(!dog);
                if (!dog) unlock(rewards[2]);
              }}
            >
              {dog ? 'Close' : 'Open'} the den
            </button>
          </div>
          {paused && (
            <p id="suppression" role="status">
              {shark.reduced
                ? 'Auto follows your device’s reduced motion setting.'
                : 'Global motion is off.'}{' '}
              {shark.enabled
                ? 'Choose On in the header to animate the shark.'
                : 'Shark Mode is also off.'}
            </p>
          )}
          <div id="den" hidden={!dog}>
            {dog && (
              <div className="den">
                <img
                  width="420"
                  height="380"
                  src="/rad-dog-den.svg"
                  alt="Rad Dog perched on a lab notebook"
                />
                <p>
                  <small>Rad Dog’s den</small>
                  <br />
                  The notebook is now a dog bed.
                </p>
              </div>
            )}
          </div>
        </div>
        <aside>
          <small aria-live="polite">
            Stickers / {found.length} of {total}
          </small>
          <p>
            Pick a sticker to keep it.{' '}
            {local ? 'Only on this device.' : 'Storage unavailable. This visit only.'}
          </p>
          {stickers.map((name, i) => (
            <button
              key={name}
              className="sticker"
              aria-label={name + (found.includes(name) ? ' collected' : ' add sticker')}
              aria-pressed={found.includes(name)}
              onClick={() => {
                unlock(name);
              }}
            >
              <svg viewBox="0 0 100 80" aria-hidden="true">
                <path
                  stroke="#101217"
                  strokeWidth="4"
                  fill={['#35e0ff', '#ff7a1a', '#c8ff2e'][i]}
                  d={
                    [
                      'M4 65Q34 60 38 8Q85 16 80 57L96 70Z',
                      'M8 44Q0 18 37 22Q66 -14 85 27Q117 65 67 62Q37 91 8 44Z',
                      'M4 42Q50 -23 96 42Q50 109 4 42Z',
                    ][i]
                  }
                />
                <circle cx="52" cy="40" r={i * 6 + 6} />
                <circle fill="white" cx="55" cy="37" r="4" />
              </svg>
              {name} <span aria-hidden="true">{found.includes(name) ? '✓' : '+'}</span>
            </button>
          ))}
          <div className="rewards">
            {rewards.map((id, i) => (
              <p key={id} className={found.includes(id) ? 'earned' : 'locked'}>
                {found.includes(id) ? (
                  <strong>
                    <svg width="58" height="50" viewBox="0 0 64 54" aria-hidden="true">
                      <path
                        d="M3 23L12 18L11 7L25 10L35 2L43 10L58 9L55 22L62 30L51 38L50 49L35 45L23 52L16 41L4 43L7 31Z"
                        fill={['#ff7a1a', '#35e0ff', '#c8ff2e'][i]}
                        stroke="#f0e7d3"
                        strokeWidth="2"
                      />
                      <path
                        fill="none"
                        stroke="#121419"
                        strokeWidth="4"
                        d={
                          [
                            'M30 12v30 M16 24a15 6 0 1 0 30 0a15 6 0 1 0 -30 0',
                            'M14 24q8 -13 16 0t17 0 M14 32q8 -13 16 0t17 0',
                            'M18 17l9 6h10l9 -6 -3 16 -11 7 -11 -7Z M29 31h6',
                          ][i]
                        }
                      />
                    </svg>
                    ✓ {id}
                  </strong>
                ) : (
                  [
                    'Ring Wrangler · Finish Ring Toss or use the alternative below.',
                    'Current Cartographer · Try zero, then maximum intensity in the Lab.',
                    'Den Detective · Who’s in the den?',
                  ][i]
                )}
              </p>
            ))}
          </div>
          {found.length === total && (
            <p
              className={celebrating ? 'complete cheer' : 'complete'}
              role="status"
              onAnimationEnd={() => celebrate(false)}
            >
              ✦ Full set! All six stickers collected.
            </p>
          )}
          {confirming ? (
            <div className="actions">
              <button
                onClick={() => {
                  reset();
                  confirm(false);
                }}
              >
                Confirm reset
              </button>
              <button onClick={() => confirm(false)}>Cancel</button>
            </div>
          ) : (
            <button onClick={() => confirm(true)}>Reset stickers</button>
          )}
        </aside>
      </div>
      <PocketArcade
        claimed={found.includes(rewards[0])}
        quiet={paused}
        award={() => unlock(rewards[0])}
      />
    </>
  );
}
function About() {
  const [step, set] = useState(0);
  return (
    <>
      <h1>About</h1>
      <div className="split">
        <Portrait />
        <div>
          <h2>Adityaraj Gupta</h2>
          <p>
            I’m interested in what happens when an abstract question meets a working system. How
            much of a Windows setup can travel to Linux? What does a browser have to remember to
            check a transaction?
          </p>
          <p>
            Engineering gives me a way to test those ideas. Research helps me describe what the
            tests leave open.
          </p>
          <div className="actions">
            {['Build', 'Break', 'Repeat'].map((n, i) => (
              <button key={n} aria-pressed={step === i} onClick={() => set(i)}>
                {n}
              </button>
            ))}
          </div>
          <p aria-live="polite">
            {
              [
                'Turn a question into a working experiment.',
                'Test assumptions. Find out what fails and why.',
                'Keep what holds up. Rework what does not.',
              ][step]
            }
          </p>
          <a className="link" href="/archive">
            Explore my projects ↗
          </a>
        </div>
      </div>
      <Curve />
    </>
  );
}
function Content({ path, paused }: { path: string; paused: boolean }) {
  const project = projects.find((p) => path === '/archive/' + p.title.toLowerCase());
  if (project)
    return (
      <article className={project.skin}>
        <small>
          {project.discipline} / {project.year}
        </small>
        <h1>{project.title}</h1>
        {['Problem', 'Approach', 'Implementation', 'Limitations'].map((label, i) => (
          <section key={label}>
            <h2>{label}</h2>
            <p>
              {
                [
                  project.question,
                  project.approach,
                  implementation[+project.number - 1],
                  project.boundary,
                ][i]
              }
            </p>
          </section>
        ))}
        <div className="actions">
          <a href={project.href}>Evidence · GitHub README ↗</a>
          <a href="/archive">Back to archive</a>
        </div>
      </article>
    );
  switch (path) {
    case '/archive':
      return <Archive />;
    case '/lab':
      return <Lab paused={paused} />;
    case '/about':
      return <About />;
    case '/clubhouse':
      return <Club paused={paused} />;
    case '/contact':
      return (
        <div className="contact">
          <small>Contact / Adityaraj Gupta</small>
          <h1>Get in touch</h1>
          <p>
            For questions about a project, find its repository on GitHub. Include what you tried and
            what happened.
          </p>
          <div className="actions">
            <a href={github}>GitHub profile ↗</a>
            <a href="/archive">Find a project</a>
          </div>
          <svg className="lines" viewBox="0 0 1000 210" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => (
              <path
                key={i}
                transform={'translate(0 ' + i * 5 + ')'}
                fill="none"
                stroke={i % 3 === 0 ? '#35e0ff' : '#1b656c'}
                strokeWidth="3"
                d="M0 120Q130 12 320 88T600 48L555 112Q685 102 800 38L752 90Q900 12 1000 24"
              />
            ))}
          </svg>
        </div>
      );
    default:
      return (
        <div className="lost">
          <small>404 / Page not found</small>
          <h1>Wrong current.</h1>
          <svg
            viewBox="0 0 400 240"
            role="img"
            aria-label="Three-eyed slime monster with crooked fangs"
          >
            <path
              fill="#c8ff2e"
              stroke="#763cff"
              strokeWidth="8"
              d="M22 130Q-12 55 91 60Q130 -40 210 50Q351 -27 360 90Q424 166 340 157Q302 149 306 210Q275 257 257 185Q212 152 200 185Q143 224 135 161Q90 134 82 204Q48 249 46 157Z"
            />
            {[106, 194, 282].map((x, i) => (
              <g key={x} transform={'translate(' + x + ' ' + (i === 1 ? 64 : 94) + ')'}>
                <circle r="35" fill="#f0e7d3" />
                <circle r="21" cx="9" />
              </g>
            ))}
            <path d="M135 115Q193 137 250 115Q221 206 135 115" />
            <path fill="white" d="M159 123L180 126L171 148ZM213 126L230 121L223 149Z" />
          </svg>
          <div className="actions">
            <a href="/">Home</a>
            <a href="/archive">Archive</a>
          </div>
        </div>
      );
  }
}
export function Page(props: { path: string; paused: boolean }) {
  return (
    <div className="wrap page">
      <Content {...props} />
    </div>
  );
}
