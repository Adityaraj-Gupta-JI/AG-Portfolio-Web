import { createContext, useEffect, useState, type RefObject } from 'react';

// App supplies the effective motion policy. Leave legacy storage untouched.
export const MotionEnabled = createContext(true);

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
