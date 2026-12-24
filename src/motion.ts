import { createContext, useEffect, useState, type RefObject } from 'react';

type Mode = 'auto' | 'on' | 'off';
export function useMotion(reduced: boolean) {
  const [mode, setMode] = useState<Mode>(() => {
    try {
      const value = localStorage.getItem('undertow.motion');
      if (value === 'on' || value === 'off') return value;
    } catch {
      /* Fall back to the system setting. */
    }
    return 'auto';
  });
  function choose(value: string) {
    if (value !== 'auto' && value !== 'on' && value !== 'off') return;
    setMode(value);
    try {
      localStorage.setItem('undertow.motion', value);
    } catch {
      /* Tab only. */
    }
  }
  return { mode, choose, paused: mode === 'auto' ? reduced : mode === 'off' };
}

export function usePreference(key: string) {
  const [enabled, set] = useState(() => {
    try {
      return localStorage.getItem(key) !== 'off';
    } catch {
      return true;
    }
  });
  function toggle() {
    set(!enabled);
    try {
      localStorage.setItem(key, enabled ? 'off' : 'on');
    } catch {
      /* Retain the choice in this tab. */
    }
  }
  return [enabled, toggle] as const;
}
export const SharkMotion = createContext({
  enabled: true,
  active: true,
  reduced: false,
  toggle: () => {},
});

export function useVisible(ref: RefObject<Element | null>) {
  const [visible, set] = useState(false);
  useEffect(() => {
    let inside = false;
    const update = () => set(inside && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inside = entry.isIntersecting;
      update();
    });
    observer.observe(ref.current!);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [ref]);
  return visible;
}
