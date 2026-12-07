import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const KEY = 'mn_loaded';
// Greetings change with time (about 0.65s each) so each one is readable; the last one shows while the bar completes.
const MESSAGES = ['Xin chào!', 'Welcome in', 'Setting up the work'];
const LAST = 'Almost there...';
const STEP_MS = 650;
const MIN_MS = 1950; // every greeting gets its turn
const MAX_MS = 4500; // never hold the page hostage on a slow connection

function seenThisSession() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * First-visit-per-session loading screen: avatar, a rotating greeting and a progress bar.
 * Progress eases towards 90% while fonts and the page load, then completes.
 */
export default function Loader() {
  const [skip] = useState(seenThisSession);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading -> done -> leaving -> gone
  const ready = useRef(false);
  const [elapsed, setElapsed] = useState(0);
  const [finishing, setFinishing] = useState(false);

  // While the loader is up, the page waits underneath (hidden); on exit it fades in, staggered.
  useLayoutEffect(() => {
    if (skip) return undefined;
    document.documentElement.dataset.loading = '';
    return () => {
      delete document.documentElement.dataset.loading;
    };
  }, [skip]);

  useEffect(() => {
    if (skip) return undefined;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    const pageLoaded = new Promise((res) => {
      if (document.readyState === 'complete') res();
      else window.addEventListener('load', res, { once: true });
    });
    const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const minWait = new Promise((res) => setTimeout(res, MIN_MS));
    const cap = new Promise((res) => setTimeout(res, MAX_MS));
    Promise.race([Promise.all([pageLoaded, fonts, minWait]), cap]).then(() => {
      ready.current = true;
      setFinishing(true);
    });

    const t0 = performance.now();
    let raf = 0;
    let p = 0;
    const tick = () => {
      const t = performance.now() - t0;
      setElapsed(t);
      if (!ready.current) {
        // creeps toward 85% on a time curve while assets load
        p = 85 * (1 - Math.exp(-t / 900));
      } else {
        p = Math.min(100, p + Math.max((100 - p) * 0.06, 0.4));
      }
      setProgress(p);
      if (p >= 100) {
        setPhase('done');
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      root.style.overflow = prevOverflow;
    };
  }, [skip]);

  useEffect(() => {
    if (phase === 'done') {
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* private mode: show again next time, harmless */
      }
      const t = setTimeout(() => setPhase('leaving'), 350);
      return () => clearTimeout(t);
    }
    if (phase === 'leaving') {
      // crossfade: the loader dissolves while the page rises in behind it
      const root = document.documentElement;
      delete root.dataset.loading;
      root.dataset.revealing = '';
      const r = setTimeout(() => delete root.dataset.revealing, 1600);
      const t = setTimeout(() => {
        setPhase('gone');
        document.documentElement.style.overflow = '';
      }, 900);
      return () => {
        clearTimeout(t);
        clearTimeout(r);
      };
    }
    return undefined;
  }, [phase]);

  if (skip || phase === 'gone') return null;

  const pct = Math.floor(progress);
  const message = finishing ? LAST : MESSAGES[Math.min(MESSAGES.length - 1, Math.floor(elapsed / STEP_MS))];

  return (
    <div className={`loader${phase === 'leaving' ? ' is-leaving' : ''}${phase !== 'loading' ? ' is-done' : ''}`} role="status" aria-live="polite" aria-label={`Loading, ${pct} percent`}>
      <div className="loader-center">
        <div className="loader-avatar">
          <img src="/assets/img/avatar.webp" alt="" width="132" height="132" />
          <span className="live-dot loader-dot" aria-hidden="true"><i /></span>
        </div>
        <p key={message} className="d loader-msg" aria-hidden="true">{message}</p>
      </div>
      <div className="loader-bottom" aria-hidden="true">
        <div className="loader-row">
          <span>Minh Nguyen · Product Designer</span>
          <span className="loader-pct">{String(pct).padStart(3, '0')}%</span>
        </div>
        <div className="loader-bar"><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
      </div>
    </div>
  );
}
