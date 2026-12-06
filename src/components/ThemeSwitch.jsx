import { useEffect, useState } from 'react';
import { track } from '../lib/analytics.js';

const KEY = 'mn_theme';
const current = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

function apply(theme) {
  const root = document.documentElement;
  if (theme === 'dark') root.dataset.theme = 'dark';
  else delete root.dataset.theme;
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.content = theme === 'dark' ? '#111111' : '#ffffff';
  try {
    localStorage.setItem(KEY, theme);
  } catch (e) {
    /* private mode: the choice just isn't remembered */
  }
}

const Sun = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

/** Light / Dark switch pinned to the bottom centre. Hides while scrolling down, comes back on scroll-up (same rhythm as the nav). */
export default function ThemeSwitch() {
  const [theme, setTheme] = useState(current);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 120) setHidden(false);
      else if (Math.abs(y - last) > 6) setHidden(y > last);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const choose = (t) => {
    if (t === theme) return;
    apply(t);
    setTheme(t);
    track('theme_switch', { theme: t, page: window.location.pathname });
  };

  return (
    <div className={`theme-switch glass${hidden ? ' is-hidden' : ''}`} role="group" aria-label="Colour theme">
      <button type="button" aria-pressed={theme === 'light'} aria-label="Light theme" title="Light" onClick={() => choose('light')}>
        <Sun />
      </button>
      <button type="button" aria-pressed={theme === 'dark'} aria-label="Dark theme" title="Dark" onClick={() => choose('dark')}>
        <Moon />
      </button>
    </div>
  );
}
