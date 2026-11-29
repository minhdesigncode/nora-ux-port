import { useEffect, useRef, useState } from 'react';

/**
 * Counts from 0 up to the number in `value` ("10+" -> 0…10 then "+") the first time it scrolls into view.
 * Screen readers get the final value; people who prefer reduced motion see it straight away.
 */
export default function CountUp({ value, duration = 1400 }) {
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const ref = useRef(null);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!match) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(target);
      setDone(true);
      return undefined;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3); // ease-out: fast start, gentle landing
          setN(Math.round(eased * target));
          if (p < 1) raf = requestAnimationFrame(tick);
          else setDone(true);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <>{value}</>;

  return (
    <span ref={ref} className="count-up">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {/* reserve the final width so the row never shifts while counting */}
        <span className="count-num" style={{ minWidth: `${String(target).length}ch` }}>{n}</span>
        <span className={`count-suffix${done ? ' is-in' : ''}`}>{suffix}</span>
      </span>
    </span>
  );
}
