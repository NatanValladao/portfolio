import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDone(true);
      return;
    }
    const timer = window.setTimeout(() => setDone(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader${done ? ' is-done' : ''}`} aria-hidden="true">
      <BrandMark size={36} />
    </div>
  );
}
