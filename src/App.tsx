import { SharkMotion, useMotion, usePreference } from './motion';
import { useState, useEffect, useRef, useLayoutEffect, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { PointerEffects } from './PointerEffects';
import { throwSlime } from './slime';
import { github } from './projects';
import { Home } from './Home';

const links = ['Home', 'Archive', 'Lab', 'About', 'Clubhouse', 'Contact'];
const url = (name: string) => (name === 'Home' ? '/' : '/' + name.toLowerCase());
function route() {
  const legacy = ['#projects', '#about', '#contact'].includes(location.hash);
  if (legacy)
    history.replaceState(
      null,
      '',
      location.hash === '#projects' ? '/archive' : '/' + location.hash.slice(1),
    );
  return location.pathname.replace(/\/$/, '') || '/';
}
const preference = matchMedia('(prefers-reduced-motion: reduce)');
type Pages = typeof import('./Pages');
export default function App() {
  const [path, setPath] = useState(route);
  const [pages, setPages] = useState<Pages>();
  const [failed, setFailed] = useState(false);
  const [menu, setMenu] = useState(false);
  const [reduced, setReduced] = useState(preference.matches);
  const { mode, choose, paused } = useMotion(reduced);
  const [enabled, toggle] = usePreference('undertow.shark');
  const quiet = useRef(paused);
  useLayoutEffect(() => {
    quiet.current = paused;
    if (paused) document.dispatchEvent(new Event('undertow:quiet'));
  }, [paused]);
  const canvas = useRef<HTMLCanvasElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const cancel = useRef(() => {}),
    intent = useRef(0),
    restore = useRef(false);
  const active = links.findIndex(
    (n) => url(n) === path || (n === 'Archive' && path.startsWith('/archive/')),
  );
  useEffect(() => {
    function pop() {
      intent.current++;
      cancel.current();
      restore.current = true;
      setMenu(false);
      setPath(route());
    }
    function reduce() {
      setReduced(preference.matches);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMenu(false);
        trigger.current?.focus();
      }
    }
    window.addEventListener('popstate', pop);
    preference.addEventListener('change', reduce);
    if (menu) window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('popstate', pop);
      preference.removeEventListener('change', reduce);
      window.removeEventListener('keydown', escape);
    };
  }, [menu]);
  useEffect(() => {
    if (path !== '/' && !pages) import('./Pages').then(setPages).catch(() => setFailed(true));
  }, [path, pages]);
  useLayoutEffect(() => {
    const h = document.querySelector('h1');
    if (!h) return;
    document.title =
      (path === '/' ? 'Think Weird! Build Real.' : h.innerText) + ' — Adityaraj Gupta';
    if (restore.current) {
      scrollTo(0, 0);
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
      restore.current = false;
    }
  }, [path, pages, failed]);
  async function navigate(e: MouseEvent) {
    const a = (e.target as Element).closest('a');
    if (
      !a ||
      e.button ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      a.target ||
      !a.getAttribute('href')?.startsWith('/')
    )
      return;
    e.preventDefault();
    const ticket = ++intent.current;
    cancel.current();
    const next = a.pathname;
    const box = a.getBoundingClientRect();
    setMenu(false);
    if (next === path) {
      scrollTo(0, 0);
      if (menu) trigger.current?.focus();
      return;
    }
    let loaded = pages;
    if (next !== '/' && !loaded) {
      try {
        loaded = await import('./Pages');
      } catch {
        if (ticket === intent.current) location.assign(next);
        return;
      }
    }
    if (ticket !== intent.current) return;
    function swap() {
      if (ticket !== intent.current) return;
      history.pushState(null, '', next);
      restore.current = true;
      flushSync(() => {
        setPages(loaded);
        setPath(next);
      });
    }
    if (quiet.current || document.hidden) swap();
    else cancel.current = throwSlime(canvas.current!, box, swap);
  }
  const nav = links.map((n, i) => (
    <a key={n} href={url(n)} aria-current={active === i ? 'page' : undefined}>
      {n}
    </a>
  ));
  return (
    <div id="top" onClick={navigate} className={paused ? 'still' : ''}>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
        }}
      >
        <div className="wrap bar">
          <a href="/" className="brand" aria-label="AG! Adityaraj Gupta home">
            <b>AG!</b>
            <span>
              Adityaraj
              <br />
              Gupta
            </span>
          </a>
          <button
            className="toggle"
            ref={trigger}
            aria-label="Menu"
            aria-expanded={menu}
            aria-controls="nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav aria-label="Primary" id="nav" className={menu ? 'open' : ''}>
            <svg
              aria-hidden="true"
              viewBox="0 0 110 52"
              style={{
                transform: 'translateX(' + 100 * active + '%)',
                visibility: active < 0 ? 'hidden' : 'visible',
              }}
            >
              <path
                fill="#c8ff2e"
                d="M2 24Q1 5 25 5T78 3Q109 1 108 23T88 42Q82 42 81 49Q76 55 74 46T50 43Q3 50 2 24"
              />
            </svg>
            {nav}
          </nav>
          <label className="motion" data-active={!paused}>
            <span>Motion {paused ? 'off' : 'on'}</span>
            <span aria-hidden="true">{mode} ▾</span>
            <select
              value={mode}
              onChange={(e) => choose(e.target.value)}
              aria-label={'Motion ' + (paused ? 'off' : 'on') + ' · preference'}
            >
              <option value="auto">Auto</option>
              <option value="on">On</option>
              <option value="off">Off</option>
            </select>
          </label>
        </div>
      </header>
      {!paused && <PointerEffects key={'pointer' + path} />}
      <SharkMotion.Provider
        value={{ enabled, toggle, reduced: mode === 'auto' && reduced, active: enabled && !paused }}
      >
        <main id="main" tabIndex={-1} key={path}>
          {path === '/' ? (
            <Home />
          ) : pages ? (
            <pages.Page path={path} paused={paused} />
          ) : failed ? (
            <>
              <h1>Page unavailable</h1>
              <a href="/">Home</a>
            </>
          ) : (
            <p>Loading…</p>
          )}
        </main>
      </SharkMotion.Provider>
      <div className="sr" role="status">
        {active < 0 ? 'Page not found' : path === '/' ? 'Home' : path.slice(1).replace('/', ' ')}
      </div>
      <footer className="wrap">
        <span>Adityaraj Gupta · {new Date().getFullYear()}</span>
        {nav}
        <a href={github}>GitHub ↗</a>
        <a href="#top">Top ↑</a>
      </footer>
      <canvas ref={canvas} width="0" height="0" aria-hidden="true" className="slime" />
    </div>
  );
}
