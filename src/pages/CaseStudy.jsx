import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import cases from '../content/cases.json';
import { caseOrder, projects } from '../content/projects.js';
import { track } from '../lib/analytics.js';
import NotFound from './NotFound.jsx';

// Case bodies are the old portfolio's content, kept as HTML for now and restyled by .case-body CSS.
function Html({ html, className }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function CaseStudy() {
  const { slug } = useParams();
  const c = cases[slug];
  const [active, setActive] = useState(null);
  const endRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (c) document.title = `${c.title}, Minh Nguyen`;
  }, [c]);

  // Table of contents: highlight the section that crosses the upper third of the screen.
  useEffect(() => {
    if (!c) return;
    const els = c.sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    const onScroll = () => {
      const line = window.innerHeight * 0.33;
      let cur = null;
      for (const el of els) if (el.getBoundingClientRect().top <= line) cur = el.id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [c]);

  // Same GA4 event as the old site: fires once when the end of the case is reached.
  useEffect(() => {
    if (!c || !endRef.current) return;
    let sent = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !sent) {
        sent = true;
        track('case_study_complete', { case_study: slug });
      }
    });
    io.observe(endRef.current);
    return () => io.disconnect();
  }, [c, slug]);

  // Videos inside the old HTML: keep them muted, pause for reduced motion.
  useEffect(() => {
    if (!bodyRef.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    bodyRef.current.querySelectorAll('video').forEach((v) => {
      v.muted = true;
      if (reduce) {
        v.removeAttribute('autoplay');
        v.pause();
      } else v.play().catch(() => {});
    });
  }, [slug]);

  if (!c) return <NotFound />;

  const i = caseOrder.indexOf(slug);
  const next = projects[(i + 1) % projects.length];

  return (
    <div className="case">
      <nav className="toc" aria-label="Sections of this case study">
        <p className="toc-label">On this page</p>
        <ol>
          {c.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={active === s.id ? 'on' : undefined} aria-current={active === s.id ? 'location' : undefined}>
                <span className="toc-dot" aria-hidden="true" />
                {s.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <article className="case-main" ref={bodyRef}>
        <header className="case-hero">
          <p className="case-kicker">{c.kicker.replace(/\s+\/\s+/g, ' · ')}</p>
          <h1 className="d case-title">{c.h1}</h1>
          <p className="lead case-lede">{c.lede}</p>
          {c.heroExtra && <Html html={c.heroExtra} className="case-hero-extra" />}
          <dl className="case-meta">
            {c.meta.map((m) => (
              <div key={m.k}>
                <dt>{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>
          {c.cover && (
            <div className="case-cover">
              <img src={c.cover.src} alt={c.cover.alt} />
            </div>
          )}
        </header>

        {c.sections.map((s) => (
          <section key={s.id} id={s.id} className="case-sec">
            <p className="sec-num">
              <span className="sec-n">{s.num}</span> {s.label}
            </p>
            {s.heading && <h2 className="d sec-h">{s.heading}</h2>}
            <Html html={s.html} className="case-body" />
          </section>
        ))}

        <footer className="case-end" ref={endRef}>
          <div>
            <p className="d case-end-title">Thanks for reading</p>
            <Link to="/#work" className="muted-link">← All work</Link>
          </div>
          <Link to={`/${next.slug}`} className="btn btn-primary">
            Next: {next.title} →
          </Link>
        </footer>
      </article>
    </div>
  );
}
