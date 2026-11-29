import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// Full menu by default and while scrolling up; collapses into an "Open to work" pill
// while scrolling down. The pill jumps to the contact band.
export default function Nav() {
  const [collapsed, setCollapsed] = useState(false);
  const lastY = useRef(0);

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

  return (
    <div className={`nav-wrap${collapsed ? ' is-collapsed' : ''}`}>
      <nav className="nav glass" aria-label="Main" aria-hidden={collapsed || undefined}>
        <Link to="/" className="nav-avatar" aria-label="Minh Nguyen, home">
          <img src="/assets/img/avatar.webp" alt="" width="44" height="44" />
        </Link>
        <div className="nav-links">
          <Link to="/#work">Work</Link>
          <Link to="/#process">Process</Link>
          <Link to="/#about">About</Link>
          <Link to="/blog">Blog</Link>
        </div>
        <a className="btn btn-primary btn-sm" href="#contact">Contact</a>
      </nav>
      <a className="nav-pill glass" href="#contact" aria-label="Open to work. Go to contact" aria-hidden={!collapsed || undefined}>
        <img src="/assets/img/avatar.webp" alt="" width="36" height="36" />
        <span>Open to work</span>
        <span className="live-dot" aria-hidden="true"><i /></span>
      </a>
    </div>
  );
}
