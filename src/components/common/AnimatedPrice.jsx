import { useEffect, useRef } from 'react';
import { rupees } from '../../data/plans';

const REDUCED = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

/** Counts the price up from 0 (900 ms, ease-out), like the original pricing page. */
export default function AnimatedPrice({ value, className = 'amount' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (REDUCED()) { el.textContent = rupees(value); return undefined; }
    let raf = 0;
    const start = performance.now(), duration = 900;
    const frame = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = rupees(Math.round(value * eased));
      if (progress < 1) raf = requestAnimationFrame(frame); else el.textContent = rupees(value);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span className={className} ref={ref} aria-label={rupees(value)} />;
}
