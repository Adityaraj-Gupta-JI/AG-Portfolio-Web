import { useContext, useRef } from 'react';
import { MotionEnabled, useVisible } from './motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from './projects';
export function Rows({ filter = 'All' }: { filter?: string }) {
  return (
    <div className="rows">
      {projects
        .filter((p) => filter === 'All' || filter === p.discipline)
        .map((p) => (
          <a className={'row ' + p.skin} key={p.number} href={'/archive/' + p.title.toLowerCase()}>
            <small>
              {p.number} / {p.discipline} · {p.year}
            </small>
            <strong>{p.title}</strong>
            <span>{p.description}</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
    </div>
  );
}
export function Shark() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useVisible(ref);
  const active = useContext(MotionEnabled);
  return (
    <div ref={ref} className="shark" data-swim={active && visible}>
      <div className="drift">
        <img
          width="1920"
          height="823"
          src="/tidal-field-shark.webp"
          alt="A shark formed from curling turquoise surf and lime ink"
        />
        <span className="current" aria-hidden="true" />
      </div>
    </div>
  );
}

export function Portrait() {
  return (
    <div className="portrait">
      <div className="portrait-crop">
        <img
          src="/portrait.webp"
          alt="Adityaraj Gupta"
          width={960}
          height={1200}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}

export function Curve() {
  return (
    <svg className="curve" viewBox="0 0 1100 210" role="img" aria-label="What if it worked?">
      <defs>
        <path id="arc" d="M30 166 Q530 -15 1070 166" />
      </defs>
      {[32, 24, 16, 8, 0].map((y, i) => (
        <text
          key={y}
          transform={'translate(0 ' + y + ')'}
          fill={['#35105c', '#ff3d8a', '#121419', '#ff7a1a', '#f0e7d3'][i]}
        >
          <textPath href="#arc" startOffset="50%" textAnchor="middle">
            WHAT IF IT WORKED?
          </textPath>
        </text>
      ))}
    </svg>
  );
}
export function Home() {
  return (
    <>
      <section className="wrap hero">
        <small>Engineering &nbsp; / &nbsp; Research &nbsp; / &nbsp; Experiments</small>
        <h1>
          Think <em>Weird!</em> <span>Build real.</span>
        </h1>
        <Shark />
        <div className="intro">
          <p>
            Hey, I’m <b>Adityaraj.</b> I build experimental systems, explore hard questions, and
            turn ideas into working projects.
          </p>
          <div className="actions">
            <a href="/archive">Explore the work ↗</a>
            <a href="/clubhouse">Enter the Clubhouse</a>
          </div>
        </div>
      </section>
      <svg className="seam" viewBox="0 0 1440 52" preserveAspectRatio="none" aria-hidden="true">
        {[0, 6, 14].map((n, i) => (
          <path
            key={n}
            transform={'translate(0 ' + n + ')'}
            d="M-10 24Q92 -1 220 18T490 20T760 16T1090 20T1450 18"
            fill="none"
            stroke={['#35e0ff', '#1b343a', '#c8ff2e'][i]}
            strokeWidth="2"
          />
        ))}
      </svg>
      <section className="wrap pad">
        <small>01 / Archive</small>
        <h2>Selected work</h2>
        <Rows />
        <a className="link" href="/archive">
          Browse the archive ↗
        </a>
      </section>
      <div className="wrap">
        <Curve />
      </div>
      <section className="wrap pad split">
        <div className="optical" />
        <div>
          <small>02 / Visual experiment</small>
          <h2>Current field</h2>
          <p>
            Watch two waves interfere. Change the amplitude and follow the places where they cancel
            out.
          </p>
          <a className="link" href="/lab">
            Open the lab ↗
          </a>
        </div>
      </section>
      <section className="wrap pad split">
        <Portrait />
        <div>
          <small>03 / About</small>
          <h2>Adityaraj Gupta</h2>
          <p>I use small experiments to learn how systems work and where their limits are.</p>
          <a className="link" href="/about">
            More about me ↗
          </a>
        </div>
      </section>
      <section className="wrap pad">
        <small>04 / Contact</small>
        <h2>Have a question?</h2>
        <a className="link" href="/contact">
          Get in touch ↗
        </a>
      </section>
    </>
  );
}
