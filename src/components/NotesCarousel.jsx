import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import posts from '../content/blog.json';
import { track } from '../lib/analytics.js';

const INTERVAL = 5000;

// Autoplaying notes carousel. Autoplay stops when the person hovers, focuses, touches or scrolls the
// track, when it is off screen or the tab is hidden, and never runs with reduced motion.
// A visible pause button keeps it under control (WCAG 2.2.2).
export default function NotesCarousel() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false); // hover / focus / touch
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cards = () => Array.from(trackRef.current?.children ?? []);

  // Index of the first card that is fully past the left edge.
  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const list = cards();
    let i = 0;
    list.forEach((c, n) => { if (c.offsetLeft - el.offsetLeft <= el.scrollLeft + 4) i = n; });
    setActive(i);
  }, []);

  const goTo = useCallback((i) => {
    const el = trackRef.current;
    const c = cards()[i];
    if (!el || !c) return;
    el.scrollTo({ left: c.offsetLeft - el.offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
  }, [reduced]);

  const atEnd = () => {
    const el = trackRef.current;
    return el ? el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 : false;
  };

  const running = playing && !held && visible && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      goTo(atEnd() ? 0 : active + 1);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [running, active, goTo]);

  // Number of dots = number of distinct scroll stops.
  const [stops, setStops] = useState(posts.length);
  useEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      const list = cards();
      const max = el.scrollWidth - el.clientWidth;
      const n = list.filter((c) => c.offsetLeft - el.offsetLeft <= max + 4).length;
      setStops(Math.max(1, n));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  return (
    <section id="notes" className="container notes-wrap" aria-roledescription="carousel" aria-label="Notes">
      <div className="section-head">
        <div>
          <h2 className="d h-section">Notes</h2>
          <p className="intro">On design, careers and life. Things I learned, things I tried so far.</p>
        </div>
        <Link to="/blog" className="muted-link">All notes →</Link>
      </div>

      <div
        ref={trackRef}
        className="nc-track"
        onScroll={onScroll}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false); }}
        onTouchStart={() => setPlaying(false)}
        onWheel={(e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) setPlaying(false); }}
      >
        {posts.map((p, i) => (
          <article key={p.slug} className="nc-card" aria-roledescription="slide" aria-label={`${i + 1} of ${posts.length}`}>
            <Link to={`/blog/${p.slug}`} className="nc-link" onClick={() => track('note_click', { slug: p.slug, from: 'home_carousel' })}>
              <div className="nc-img"><img src={p.cover} alt="" loading="lazy" /></div>
              <p className="note-meta">
                {p.date} · {p.readTime}
                {p.pinned && <span className="d chip-pin">Pinned</span>}
              </p>
              <h3 className="d nc-title">{p.quoted ? `“${p.title}”` : p.title}</h3>
              <p className="nc-summary">{p.summary}</p>
            </Link>
          </article>
        ))}
      </div>

      <div className="nc-controls">
        {!reduced && (
          <button
            type="button"
            className="nc-play"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? 'Pause carousel' : 'Play carousel'}
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2.5" y="2" width="3" height="10" rx="1" fill="currentColor" /><rect x="8.5" y="2" width="3" height="10" rx="1" fill="currentColor" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2.5v9l8-4.5z" fill="currentColor" /></svg>
            )}
          </button>
        )}
        {stops > 1 && (
          <div className="nc-dots">
            {Array.from({ length: stops }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`nc-dot${i === Math.min(active, stops - 1) ? ' is-on' : ''}`}
                aria-label={`Go to note ${i + 1}`}
                aria-current={i === Math.min(active, stops - 1) ? 'true' : undefined}
                onClick={() => { setPlaying(false); goTo(i); }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
