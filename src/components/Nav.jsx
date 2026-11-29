import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { trackResume } from '../lib/analytics.js';

const LINKS = [
  { to: '/#work', label: 'Work' },
  { to: '/#process', label: 'Process' },
  { to: '/#about', label: 'About' },
  { to: '/blog', label: 'Blog' },
];

/**
 * One glass bar that morphs: the avatar stays put while the bar narrows into an
 * "Open to work" pill on scroll-down and widens back into the full menu on scroll-up.
 * Under 720px the links move into a hamburger sheet.
 */
export default function Nav() {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const [pillW, setPillW] = useState(208);
  const lastY = useRef(0);
  const pillRef = useRef(null);
  const btnRef = useRef(null);
  const sheetRef = useRef(null);
  const wasOpen = useRef(false);
  const { pathname, hash } = useLocation();

  // Width of the collapsed pill = its content, measured once fonts are in.
  useLayoutEffect(() => {
    const measure = () => pillRef.current && setPillW(Math.ceil(pillRef.current.scrollWidth));
    measure();
    document.fonts?.ready.then(measure);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 120) {
        setCollapsed(false);
        lastY.current = y;
        return;
      }
      if (y > lastY.current + 6) setCollapsed(true);
      else if (y < lastY.current - 6) setCollapsed(false);
      if (Math.abs(y - lastY.current) > 6) lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the sheet on navigation.
  useEffect(() => setOpen(false), [pathname, hash]);

  // Sheet: lock page scroll, Esc closes, focus moves into the sheet and back to the button.
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) btnRef.current?.focus();
      wasOpen.current = false;
      return undefined;
    }
    wasOpen.current = true;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    sheetRef.current?.querySelector('a')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isCollapsed = collapsed && !open;

  return (
    <div className="nav-wrap">
      <nav className={`nav glass${isCollapsed ? ' is-collapsed' : ''}`} aria-label="Main" style={{ '--pill-w': `${pillW}px` }}>
        <Link to="/" className="nav-avatar" aria-label="Minh Nguyen, home" tabIndex={isCollapsed ? -1 : 0}>
          <img src="/assets/img/avatar.webp" alt="" width="44" height="44" />
        </Link>

        <div className="nav-full" aria-hidden={isCollapsed || undefined}>
          <div className="nav-links">
            {LINKS.map((l) => (
              <Link key={l.to} to={l.to} tabIndex={isCollapsed ? -1 : 0}>{l.label}</Link>
            ))}
          </div>
          <a className="btn btn-primary btn-sm nav-contact" href="#contact" tabIndex={isCollapsed ? -1 : 0}>Contact</a>
          <button
            ref={btnRef}
            type="button"
            className="nav-burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            tabIndex={isCollapsed ? -1 : 0}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`burger${open ? ' is-open' : ''}`} aria-hidden="true"><i /><i /></span>
          </button>
        </div>

        <a
          ref={pillRef}
          className="nav-pill"
          href="#contact"
          aria-label="Open to work. Go to contact"
          aria-hidden={!isCollapsed || undefined}
          tabIndex={isCollapsed ? 0 : -1}
        >
          <span className="nav-pill-gap" aria-hidden="true" />
          <span>Open to work</span>
          <span className="live-dot" aria-hidden="true"><i /></span>
        </a>
      </nav>

      <div id="mobile-menu" ref={sheetRef} className="sheet glass-strong" hidden={!open}>
        <ul>
          {LINKS.map((l) => (
            <li key={l.to}><Link className="d" to={l.to}>{l.label}</Link></li>
          ))}
          <li><a className="d" href="#contact" onClick={() => setOpen(false)}>Contact</a></li>
        </ul>
        <div className="sheet-foot">
          <span className="sheet-status"><span className="live-dot" aria-hidden="true"><i /></span>Open to full-time roles</span>
          <a className="btn btn-accent" href="/resume.pdf" target="_blank" rel="noopener" onClick={() => trackResume('CV (menu)')}>CV ↓</a>
        </div>
      </div>
    </div>
  );
}
